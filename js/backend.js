/* ==========================================================================
   EVANUS Backend & Database Connector
   Hỗ trợ Supabase (PostgreSQL + Auth), Google Sheets Webhook, FormSubmit
   và lưu dự phòng LocalStorage khi chưa cấu hình Cloud DB.
   ========================================================================== */

(function () {
  const LOCAL_BOOKINGS_KEY = 'evanus_db_bookings_v1';
  const LOCAL_LEADS_KEY = 'evanus_db_leads_v1';
  const SUPABASE_SESSION_KEY = 'evanus_supabase_session_v1';

  function getCfg() {
    return window.EVANUS_CONFIG || {};
  }

  function hasSupabase() {
    const sb = getCfg().supabase;
    return Boolean(sb && sb.url && sb.url.trim() && sb.anonKey && sb.anonKey.trim());
  }

  function hasGoogleSheet() {
    const url = getCfg().googleSheetWebhookUrl;
    return Boolean(url && url.trim());
  }

  function hasFormSubmit() {
    const fs = getCfg().formSubmit;
    return Boolean(fs && fs.enabled && fs.email && fs.email.trim());
  }

  function getBackendMode() {
    if (hasSupabase()) return 'supabase';
    if (hasGoogleSheet()) return 'googlesheet';
    if (hasFormSubmit()) return 'formsubmit';
    return 'local';
  }

  function getStatusSummary() {
    const modes = [];
    if (hasSupabase()) modes.push('Supabase PostgreSQL');
    if (hasGoogleSheet()) modes.push('Google Sheets');
    if (hasFormSubmit()) modes.push('Email FormSubmit');
    return {
      mode: getBackendMode(),
      isCloudConnected: modes.length > 0,
      labels: modes.length ? modes : ['Lưu cục bộ trên trình duyệt (Chưa nối Cloud DB)']
    };
  }

  function readLocal(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeLocal(key, rows) {
    try {
      localStorage.setItem(key, JSON.stringify(rows));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getSupabaseHeaders(useUserToken) {
    const sb = getCfg().supabase;
    let token = sb.anonKey.trim();
    if (useUserToken) {
      const sess = getSupabaseSession();
      if (sess && sess.access_token) token = sess.access_token;
    }
    return {
      apikey: sb.anonKey.trim(),
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  }

  function getSupabaseSession() {
    try {
      const raw = localStorage.getItem(SUPABASE_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveSupabaseSession(session) {
    try {
      if (session) localStorage.setItem(SUPABASE_SESSION_KEY, JSON.stringify(session));
      else localStorage.removeItem(SUPABASE_SESSION_KEY);
    } catch {
      // Ignore
    }
  }

  // ------------------------------------------------------------------------
  // BOOKINGS CRUD
  // ------------------------------------------------------------------------
  async function createBooking(payload) {
    const record = {
      code: payload.code || ('EV' + Math.floor(100000 + Math.random() * 900000)),
      category: payload.category || 'tour',
      item_name: payload.itemName || '',
      price: payload.price || 'Liên hệ',
      travel_date: payload.date || '',
      guests: String(payload.guests || '2'),
      customer_name: payload.customerName || '',
      customer_phone: payload.customerPhone || '',
      customer_email: payload.customerEmail || '',
      payment_method: payload.paymentMethod || 'Chuyển khoản ngân hàng',
      notes: payload.notes || '',
      status: 'pending',
      created_at: new Date().toISOString()
    };

    // Luôn lưu bản sao cục bộ để khách xem lại ngay
    const localList = readLocal(LOCAL_BOOKINGS_KEY);
    localList.unshift(record);
    writeLocal(LOCAL_BOOKINGS_KEY, localList.slice(0, 100));

    const delivery = {
      code: record.code,
      record,
      syncedCloud: false,
      channels: []
    };

    // 1) Supabase REST API
    if (hasSupabase()) {
      try {
        const base = getCfg().supabase.url.trim().replace(/\/+$/, '');
        const res = await fetch(`${base}/rest/v1/bookings`, {
          method: 'POST',
          headers: {
            ...getSupabaseHeaders(true),
            Prefer: 'return=minimal'
          },
          body: JSON.stringify(record)
        });
        if (res.ok) {
          delivery.syncedCloud = true;
          delivery.channels.push('Supabase');
        }
      } catch (err) {
        console.warn('Supabase booking sync error:', err);
      }
    }

    // 2) Google Sheets Apps Script Webhook
    if (hasGoogleSheet()) {
      try {
        const res = await fetch(getCfg().googleSheetWebhookUrl.trim(), {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ type: 'booking', ...record })
        });
        if (res) {
          delivery.syncedCloud = true;
          delivery.channels.push('Google Sheets');
        }
      } catch (err) {
        console.warn('Google Sheet booking sync error:', err);
      }
    }

    // 3) FormSubmit Email Notification
    if (hasFormSubmit()) {
      try {
        const email = getCfg().formSubmit.email.trim();
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            _subject: `[EVANUS] Đơn đặt mới ${record.code} - ${record.customer_name}`,
            _template: 'table',
            'Mã đơn': record.code,
            'Dịch vụ': record.item_name,
            'Giá': record.price,
            'Ngày đi': record.travel_date,
            'Số khách': record.guests,
            'Khách hàng': record.customer_name,
            'Số điện thoại': record.customer_phone,
            'Email': record.customer_email,
            'Thanh toán': record.payment_method,
            'Ghi chú': record.notes || '(Không có)'
          })
        });
        if (res.ok) {
          delivery.syncedCloud = true;
          delivery.channels.push('Email');
        }
      } catch (err) {
        console.warn('FormSubmit booking error:', err);
      }
    }

    return delivery;
  }

  async function fetchBookings() {
    const localRows = readLocal(LOCAL_BOOKINGS_KEY);
    if (!hasSupabase()) return localRows;

    try {
      const base = getCfg().supabase.url.trim().replace(/\/+$/, '');
      const res = await fetch(`${base}/rest/v1/bookings?select=*&order=created_at.desc&limit=200`, {
        headers: getSupabaseHeaders(true)
      });
      if (!res.ok) return localRows;
      const remoteRows = await res.json();
      if (Array.isArray(remoteRows)) {
        writeLocal(LOCAL_BOOKINGS_KEY, remoteRows);
        return remoteRows;
      }
      return localRows;
    } catch {
      return localRows;
    }
  }

  async function updateBookingStatus(code, newStatus) {
    const rows = readLocal(LOCAL_BOOKINGS_KEY);
    const updated = rows.map((r) => (r.code === code ? { ...r, status: newStatus } : r));
    writeLocal(LOCAL_BOOKINGS_KEY, updated);

    if (hasSupabase()) {
      try {
        const base = getCfg().supabase.url.trim().replace(/\/+$/, '');
        await fetch(`${base}/rest/v1/bookings?code=eq.${encodeURIComponent(code)}`, {
          method: 'PATCH',
          headers: getSupabaseHeaders(true),
          body: JSON.stringify({ status: newStatus })
        });
      } catch (err) {
        console.warn('Supabase status update error:', err);
      }
    }
    return updated;
  }

  // ------------------------------------------------------------------------
  // CONSULTATION LEADS CRUD
  // ------------------------------------------------------------------------
  async function createLead(payload) {
    const record = {
      code: 'TV' + Math.floor(100000 + Math.random() * 900000),
      destination: payload.destination || 'Tư vấn chung',
      customer_name: payload.customerName || '',
      customer_phone: payload.customerPhone || '',
      customer_email: payload.customerEmail || '',
      travel_date: payload.date || '',
      guests: String(payload.guests || '2'),
      notes: payload.notes || '',
      status: 'pending',
      created_at: new Date().toISOString()
    };

    const localLeads = readLocal(LOCAL_LEADS_KEY);
    localLeads.unshift(record);
    writeLocal(LOCAL_LEADS_KEY, localLeads.slice(0, 100));

    const delivery = { code: record.code, record, syncedCloud: false, channels: [] };

    if (hasSupabase()) {
      try {
        const base = getCfg().supabase.url.trim().replace(/\/+$/, '');
        const res = await fetch(`${base}/rest/v1/consultation_leads`, {
          method: 'POST',
          headers: { ...getSupabaseHeaders(true), Prefer: 'return=minimal' },
          body: JSON.stringify(record)
        });
        if (res.ok) {
          delivery.syncedCloud = true;
          delivery.channels.push('Supabase');
        }
      } catch (err) {
        console.warn('Supabase lead error:', err);
      }
    }

    if (hasGoogleSheet()) {
      try {
        await fetch(getCfg().googleSheetWebhookUrl.trim(), {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ type: 'lead', ...record })
        });
        delivery.syncedCloud = true;
        delivery.channels.push('Google Sheets');
      } catch (err) {
        console.warn('Google Sheet lead error:', err);
      }
    }

    if (hasFormSubmit()) {
      try {
        const email = getCfg().formSubmit.email.trim();
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            _subject: `[EVANUS] Yêu cầu tư vấn ${record.code} - ${record.customer_name}`,
            _template: 'table',
            'Mã yêu cầu': record.code,
            'Điểm đến / Tour': record.destination,
            'Khách hàng': record.customer_name,
            'Số điện thoại': record.customer_phone,
            'Email': record.customer_email,
            'Ngày dự kiến': record.travel_date || 'Chưa chốt',
            'Số khách': record.guests,
            'Nhu cầu': record.notes || '(Không có)'
          })
        });
        if (res.ok) {
          delivery.syncedCloud = true;
          delivery.channels.push('Email');
        }
      } catch (err) {
        console.warn('FormSubmit lead error:', err);
      }
    }

    return delivery;
  }

  async function fetchLeads() {
    const localRows = readLocal(LOCAL_LEADS_KEY);
    if (!hasSupabase()) return localRows;

    try {
      const base = getCfg().supabase.url.trim().replace(/\/+$/, '');
      const res = await fetch(`${base}/rest/v1/consultation_leads?select=*&order=created_at.desc&limit=200`, {
        headers: getSupabaseHeaders(true)
      });
      if (!res.ok) return localRows;
      const remoteRows = await res.json();
      if (Array.isArray(remoteRows)) {
        writeLocal(LOCAL_LEADS_KEY, remoteRows);
        return remoteRows;
      }
      return localRows;
    } catch {
      return localRows;
    }
  }

  async function updateLeadStatus(code, newStatus) {
    const rows = readLocal(LOCAL_LEADS_KEY);
    const updated = rows.map((r) => (r.code === code ? { ...r, status: newStatus } : r));
    writeLocal(LOCAL_LEADS_KEY, updated);

    if (hasSupabase()) {
      try {
        const base = getCfg().supabase.url.trim().replace(/\/+$/, '');
        await fetch(`${base}/rest/v1/consultation_leads?code=eq.${encodeURIComponent(code)}`, {
          method: 'PATCH',
          headers: getSupabaseHeaders(true),
          body: JSON.stringify({ status: newStatus })
        });
      } catch (err) {
        console.warn('Supabase lead status error:', err);
      }
    }
    return updated;
  }

  // ------------------------------------------------------------------------
  // REAL AUTH (Supabase Auth when configured, graceful local fallback otherwise)
  // ------------------------------------------------------------------------
  async function signUp(name, email, password) {
    if (!hasSupabase()) {
      return { ok: true, mode: 'local', user: { name, email } };
    }
    const base = getCfg().supabase.url.trim().replace(/\/+$/, '');
    const res = await fetch(`${base}/auth/v1/signup`, {
      method: 'POST',
      headers: getSupabaseHeaders(false),
      body: JSON.stringify({
        email,
        password,
        data: { full_name: name }
      })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.msg || data.error_description || data.message || 'Đăng ký thất bại.');
    }
    if (data.access_token) {
      saveSupabaseSession({ access_token: data.access_token, refresh_token: data.refresh_token });
    }
    return {
      ok: true,
      mode: 'supabase',
      needsEmailConfirm: !data.access_token,
      user: {
        id: data.user?.id,
        name: data.user?.user_metadata?.full_name || name,
        email: data.user?.email || email
      }
    };
  }

  async function signIn(email, password) {
    if (!hasSupabase()) {
      const name = email.split('@')[0] || 'Du khách';
      return { ok: true, mode: 'local', user: { name, email } };
    }
    const base = getCfg().supabase.url.trim().replace(/\/+$/, '');
    const res = await fetch(`${base}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: getSupabaseHeaders(false),
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error_description || data.msg || 'Email hoặc mật khẩu không đúng.');
    }
    saveSupabaseSession({ access_token: data.access_token, refresh_token: data.refresh_token });
    return {
      ok: true,
      mode: 'supabase',
      user: {
        id: data.user?.id,
        name: data.user?.user_metadata?.full_name || email.split('@')[0],
        email: data.user?.email || email
      }
    };
  }

  async function signOut() {
    if (hasSupabase()) {
      const sess = getSupabaseSession();
      if (sess?.access_token) {
        try {
          const base = getCfg().supabase.url.trim().replace(/\/+$/, '');
          await fetch(`${base}/auth/v1/logout`, {
            method: 'POST',
            headers: getSupabaseHeaders(true)
          });
        } catch {
          // Ignore logout network error
        }
      }
      saveSupabaseSession(null);
    }
  }

  // Export CSV helper (Excel-compatible UTF-8 BOM)
  function downloadCsv(filename, rows, columns) {
    const esc = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const header = columns.map((c) => esc(c.label)).join(',');
    const body = rows.map((r) => columns.map((c) => esc(r[c.key])).join(',')).join('\r\n');
    const blob = new Blob(['\uFEFF' + header + '\r\n' + body], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  window.EVANUS_BACKEND = {
    getStatusSummary,
    createBooking,
    fetchBookings,
    updateBookingStatus,
    createLead,
    fetchLeads,
    updateLeadStatus,
    signUp,
    signIn,
    signOut,
    downloadCsv
  };
})();
