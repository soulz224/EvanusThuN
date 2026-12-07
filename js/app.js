/* ==========================================================================
   Visit Vietnam — Interactive Application & Client-Side Router
   ========================================================================== */

(function () {
  const DATA = window.VN_DATA;

  // Fallback SVG data URI if an external image is unreachable offline
  const FALLBACK_IMG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#066bbb"/>
            <stop offset="100%" stop-color="#033b69"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#g)"/>
        <circle cx="640" cy="120" r="64" fill="#f5c946" opacity="0.85"/>
        <path d="M0,380 Q180,290 360,360 T800,340 L800,500 L0,500 Z" fill="#0c2338" opacity="0.55"/>
        <text x="50%" y="52%" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="34" font-weight="bold">EVANUS Tourism Solution</text>
      </svg>`
    );

  window.handleImgError = function (img) {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = '1';
    img.src = FALLBACK_IMG;
  };

  // Persistent State
  const STORAGE_KEY = 'evanus_tourism_state_v2';
  const THEME_STORAGE_KEY = 'evanus_theme';
  const defaultState = {
    city: 'Hồ Chí Minh',
    lang: 'VI',
    theme: 'light',
    savedIds: ['nha-trang', 'phu-quoc'],
    aiDestinations: ['buon-ma-thuot', 'da-lat', 'nha-trang'],
    bookings: [],
    user: null,
    activeRegion: 'nam-trung-bo-tay-nguyen',
    eventFilter: 'ALL',
    itineraryTab: 'coastal-highland',
    heroIndex: 0
  };

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
      const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (storedTheme === 'dark' || storedTheme === 'light') {
        parsed.theme = storedTheme;
      } else if (parsed.theme !== 'dark') {
        parsed.theme = 'light';
      }
      if (!DATA.regions.some((r) => r.id === parsed.activeRegion)) {
        parsed.activeRegion = defaultState.activeRegion;
      }
      if (!DATA.itineraries.some((i) => i.id === parsed.itineraryTab)) {
        parsed.itineraryTab = defaultState.itineraryTab;
      }
      return parsed;
    } catch {
      return { ...defaultState };
    }
  }
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(THEME_STORAGE_KEY, state.theme);
    } catch {}
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    const root = document.documentElement;
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    const desktopBtn = document.getElementById('btn-theme-toggle');
    const desktopLabel = document.getElementById('theme-toggle-label');
    if (desktopBtn) {
      desktopBtn.setAttribute('aria-pressed', String(isDark));
      desktopBtn.setAttribute('aria-label', isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối');
    }
    if (desktopLabel) {
      desktopLabel.textContent = isDark ? 'Sáng' : 'Tối';
    }

    const mobileBtn = document.getElementById('btn-mobile-theme-toggle');
    const mobileLabel = document.getElementById('mobile-theme-toggle-label');
    if (mobileBtn) {
      mobileBtn.setAttribute('aria-pressed', String(isDark));
      mobileBtn.setAttribute('aria-label', isDark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối');
    }
    if (mobileLabel) {
      mobileLabel.textContent = isDark ? 'Chế độ sáng' : 'Chế độ tối';
    }
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    saveState();
    showToast(state.theme === 'dark' ? 'Đã bật Chế độ Tối' : 'Đã bật Chế độ Sáng');
  }
  window.toggleTheme = toggleTheme;

  // Toast helper
  function showToast(msg) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = msg;
    stack.appendChild(item);
    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transition = 'opacity 0.25s ease';
      setTimeout(() => item.remove(), 260);
    }, 2800);
  }
  window.showToast = showToast;

  // Toggle Bookmark
  function toggleSave(id, title) {
    const idx = state.savedIds.indexOf(id);
    if (idx >= 0) {
      state.savedIds.splice(idx, 1);
      showToast(`Đã xóa "${title || id}" khỏi mục Yêu thích`);
    } else {
      state.savedIds.push(id);
      showToast(`Đã lưu "${title || id}" vào chuyến đi Yêu thích`);
    }
    saveState();
    updateHeaderBadges();
    document.querySelectorAll(`[data-bookmark-id="${id}"]`).forEach((btn) => {
      btn.classList.toggle('is-saved', state.savedIds.includes(id));
    });
  }
  window.toggleSave = toggleSave;

  function addToAiPlanner(slug, name) {
    if (!state.aiDestinations.includes(slug)) {
      state.aiDestinations.push(slug);
      saveState();
      showToast(`Đã thêm "${name}" vào AI Itinerary Planner!`);
    } else {
      showToast(`"${name}" đã có trong AI Itinerary Planner.`);
    }
  }
  window.addToAiPlanner = addToAiPlanner;

  // ========================================================================
  // HEADER INTERACTIONS
  // ========================================================================
  function updateHeaderBadges() {
    const favBadge = document.getElementById('fav-count-badge');
    if (favBadge) {
      favBadge.textContent = state.savedIds.length;
      favBadge.setAttribute('data-count', String(state.savedIds.length));
    }
    const cityObj = DATA.citiesWeather.find((c) => c.name === state.city) || DATA.citiesWeather[0];
    const cityLabel = document.getElementById('hdr-city-name');
    const weatherText = document.getElementById('hdr-weather-text');
    if (cityLabel) cityLabel.textContent = cityObj.name;
    if (weatherText) weatherText.textContent = `${cityObj.name.toUpperCase()} ${cityObj.temp}`;

    const authBox = document.getElementById('hdr-auth-box');
    const mobileAuthBox = document.getElementById('mobile-auth-box');
    if (authBox) {
      if (state.user) {
        authBox.innerHTML = `
          <button class="btn-pill-outline" id="btn-user-profile" type="button">
            <span>👤 ${escapeHtml(state.user.name)}</span>
          </button>
          <button class="btn-pill-red" id="btn-logout" type="button">Đăng xuất</button>
        `;
        document.getElementById('btn-logout')?.addEventListener('click', () => {
          window.EVANUS_BACKEND?.signOut();
          state.user = null;
          saveState();
          updateHeaderBadges();
          showToast('Đã đăng xuất tài khoản.');
        });
        document.getElementById('btn-user-profile')?.addEventListener('click', () => {
          location.hash = '#/yeu-thich';
        });
      } else {
        authBox.innerHTML = `
          <button class="btn-pill-red" type="button" onclick="window.openAuthModal('register')">Đăng ký</button>
          <button class="btn-pill-outline" type="button" onclick="window.openAuthModal('login')">Đăng nhập</button>
        `;
      }
    }
    if (mobileAuthBox) {
      if (state.user) {
        mobileAuthBox.innerHTML = `
          <button class="btn-pill-outline" id="btn-mobile-user-profile" type="button">
            <span>👤 ${escapeHtml(state.user.name)}</span>
          </button>
          <button class="btn-pill-red" id="btn-mobile-logout" type="button">Đăng xuất</button>
        `;
        document.getElementById('btn-mobile-logout')?.addEventListener('click', () => {
          window.EVANUS_BACKEND?.signOut();
          state.user = null;
          saveState();
          updateHeaderBadges();
          showToast('Đã đăng xuất tài khoản.');
        });
        document.getElementById('btn-mobile-user-profile')?.addEventListener('click', () => {
          document.getElementById('mobile-drawer')?.classList.remove('is-open');
          document.body.classList.remove('is-modal-open');
          location.hash = '#/yeu-thich';
        });
      } else {
        mobileAuthBox.innerHTML = `
          <button class="btn-pill-red" type="button" data-mobile-auth="register">Đăng ký</button>
          <button class="btn-pill-outline" type="button" data-mobile-auth="login">Đăng nhập</button>
        `;
        mobileAuthBox.querySelectorAll('[data-mobile-auth]').forEach((btn) => {
          btn.addEventListener('click', () => {
            document.getElementById('mobile-drawer')?.classList.remove('is-open');
            document.body.classList.remove('is-modal-open');
            window.openAuthModal(btn.dataset.mobileAuth);
          });
        });
      }
    }
  }

  function initHeader() {
    applyTheme(state.theme);
    updateHeaderBadges();

    document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);
    document.getElementById('btn-mobile-theme-toggle')?.addEventListener('click', toggleTheme);

    // City / Weather dropdown
    const locBtn = document.getElementById('btn-location-toggle');
    const weatherBtn = document.getElementById('btn-weather-toggle');
    const locPopover = document.getElementById('location-popover');
    if (locPopover) {
      locPopover.innerHTML = `
        <div class="hdr-popover-title">Chọn thành phố tại Việt Nam</div>
        ${DATA.citiesWeather
          .map(
            (c) => `
          <button class="hdr-popover-item ${c.name === state.city ? 'is-active' : ''}" data-city="${c.name}" type="button">
            <span>${c.name}</span>
            <span>${c.temp}</span>
          </button>`
          )
          .join('')}
      `;
      locPopover.querySelectorAll('[data-city]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.city = btn.dataset.city;
          saveState();
          updateHeaderBadges();
          locPopover.querySelectorAll('[data-city]').forEach((b) => b.classList.toggle('is-active', b.dataset.city === state.city));
          locPopover.classList.remove('is-open');
          showToast(`Đã cập nhật vị trí & thời tiết: ${state.city}`);
        });
      });
    }
    [locBtn, weatherBtn].forEach((b) => {
      b?.addEventListener('click', (e) => {
        e.stopPropagation();
        closeAllPopovers(locPopover);
        locPopover?.classList.toggle('is-open');
      });
    });

    // Search autocomplete & submit
    const searchForm = document.getElementById('hdr-search-form');
    const searchInput = document.getElementById('hdr-search-input');
    const suggBox = document.getElementById('hdr-search-suggestions');

    searchInput?.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q || !suggBox) {
        suggBox?.classList.remove('is-open');
        return;
      }
      const results = runGlobalSearch(q).slice(0, 6);
      if (!results.length) {
        suggBox.innerHTML = `<div style="padding:12px;font-size:13px;color:var(--hv-muted);">Không tìm thấy kết quả phù hợp cho "${escapeHtml(searchInput.value)}"</div>`;
      } else {
        suggBox.innerHTML = results
          .map(
            (r) => `
          <a href="${r.route}" class="search-sugg-item">
            <img class="search-sugg-thumb" src="${r.image}" alt="${escapeHtml(r.title)}" onerror="handleImgError(this)">
            <div class="search-sugg-meta">
              <div class="search-sugg-title">${escapeHtml(r.title)}</div>
              <div class="search-sugg-type">${r.typeLabel}</div>
            </div>
          </a>`
          )
          .join('');
      }
      suggBox.classList.add('is-open');
    });

    searchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (searchInput?.value || '').trim();
      suggBox?.classList.remove('is-open');
      location.hash = `#/tim-kiem?s=${encodeURIComponent(q)}`;
    });

    // Mega-Menu Hover/Click
    const navItems = document.querySelectorAll('.hdr-nav-item[data-mega]');
    const megaContainer = document.getElementById('mega-menu-container');
    let megaCloseTimer = null;

    function openMega(key) {
      clearTimeout(megaCloseTimer);
      navItems.forEach((i) => i.classList.toggle('is-open', i.dataset.mega === key));
      if (!megaContainer) return;
      megaContainer.innerHTML = renderMegaMenuContent(key);
      megaContainer.classList.add('is-open');
      megaContainer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => closeMega());
      });
    }

    function closeMega() {
      navItems.forEach((i) => i.classList.remove('is-open'));
      megaContainer?.classList.remove('is-open');
    }

    navItems.forEach((item) => {
      item.addEventListener('mouseenter', () => openMega(item.dataset.mega));
      item.addEventListener('mouseleave', () => {
        megaCloseTimer = setTimeout(closeMega, 180);
      });
      const trigger = item.querySelector('.hdr-nav-link');
      trigger?.addEventListener('click', (e) => {
        if (window.innerWidth > 1120 && !item.classList.contains('is-open')) {
          // Allow direct navigation when clicking text or toggle on click
        }
        closeMega();
      });
    });

    megaContainer?.addEventListener('mouseenter', () => clearTimeout(megaCloseTimer));
    megaContainer?.addEventListener('mouseleave', () => {
      megaCloseTimer = setTimeout(closeMega, 180);
    });

    // Mobile drawer
    const mobileToggle = document.getElementById('btn-mobile-menu');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileClose = document.getElementById('btn-mobile-close');
    const mobileSearchForm = document.getElementById('mobile-search-form');
    const mobileSearchInput = document.getElementById('mobile-search-input');

    function setMobileDrawerOpen(open) {
      mobileDrawer?.classList.toggle('is-open', open);
      document.body.classList.toggle('is-modal-open', open);
    }

    mobileToggle?.addEventListener('click', () => setMobileDrawerOpen(true));
    mobileClose?.addEventListener('click', () => setMobileDrawerOpen(false));
    mobileDrawer?.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) setMobileDrawerOpen(false);
    });
    mobileDrawer?.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMobileDrawerOpen(false));
    });
    mobileSearchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (mobileSearchInput?.value || '').trim();
      setMobileDrawerOpen(false);
      location.hash = `#/tim-kiem?s=${encodeURIComponent(q)}`;
    });

    // Click outside closes popovers
    document.addEventListener('click', (e) => {
      closeAllPopovers();
      if (suggBox && !searchForm?.contains(e.target) && !suggBox.contains(e.target)) {
        suggBox.classList.remove('is-open');
      }
    });
  }

  function closeAllPopovers(except) {
    document.querySelectorAll('.hdr-popover').forEach((p) => {
      if (p !== except) p.classList.remove('is-open');
    });
  }

  function renderMegaMenuContent(key) {
    if (key === 'destinations') {
      return `
        <div class="container mega-menu-grid">
          <div class="mega-intro">
            <h4>Điểm đến Chuyên tuyến</h4>
            <p>Khám phá 3 vùng du lịch trọng điểm từ Nam Trung Bộ, Tây Nguyên đến TP.HCM, Vũng Tàu, Phú Quốc &amp; Đồng bằng sông Cửu Long.</p>
            <a href="#/diem-den" class="btn-pill-red">Khám phá tất cả điểm đến →</a>
          </div>
          <div class="mega-links-grid">
            ${DATA.regions
              .map(
                (r) => `
              <a href="#/diem-den?region=${r.id}" class="mega-link-card">
                <span class="mega-link-icon">📍</span>
                <span class="mega-link-text">
                  <strong>${r.name}</strong>
                  <span>${r.provinces.slice(0, 3).map((p) => p.name).join(', ')}...</span>
                </span>
              </a>`
              )
              .join('')}
          </div>
        </div>
      `;
    }
    if (key === 'experiences') {
      return `
        <div class="container mega-menu-grid">
          <div class="mega-intro">
            <h4>Trải nghiệm thú vị</h4>
            <p>Ẩm thực tinh hoa, văn hóa di sản UNESCO, phiêu lưu kỳ thú và nghỉ dưỡng đẳng cấp.</p>
            <a href="#/trai-nghiem" class="btn-pill-red">Tất cả trải nghiệm →</a>
          </div>
          <div class="mega-links-grid">
            ${DATA.experienceCategories
              .map(
                (c) => `
              <a href="#/trai-nghiem?topic=${c.topic}" class="mega-link-card">
                <span class="mega-link-icon">✨</span>
                <span class="mega-link-text">
                  <strong>${c.title}</strong>
                  <span>Khám phá chuyên đề</span>
                </span>
              </a>`
              )
              .join('')}
          </div>
        </div>
      `;
    }
    if (key === 'plan') {
      return `
        <div class="container mega-menu-grid">
          <div class="mega-intro">
            <h4>Lên kế hoạch chuyến đi</h4>
            <p>Thông tin thiết yếu về thị thực, thời tiết, tiền tệ và công cụ lập lịch trình thông minh.</p>
            <a href="#/ai-planner" class="btn-pill-red">Mở Trợ lý AI Lập hành trình →</a>
          </div>
          <div class="mega-links-grid">
            <a href="#/ke-hoach" class="mega-link-card"><span class="mega-link-icon">🧭</span><span class="mega-link-text"><strong>Công cụ lập kế hoạch</strong><span>Thị thực, Thời tiết & Tiền tệ</span></span></a>
            <a href="#/lich-trinh" class="mega-link-card"><span class="mega-link-icon">🗺️</span><span class="mega-link-text"><strong>Lịch trình gợi ý</strong><span>6 hành trình đặc sắc theo chủ đề</span></span></a>
            <a href="#/ai-planner" class="mega-link-card"><span class="mega-link-icon">🤖</span><span class="mega-link-text"><strong>AI Trip Planner thông minh</strong><span>Tạo lịch trình cá nhân hóa</span></span></a>
            <a href="#/ke-hoach#visa" class="mega-link-card"><span class="mega-link-icon">🛂</span><span class="mega-link-text"><strong>Thị thực & Nhập cảnh</strong><span>Tra cứu e-Visa 90 ngày</span></span></a>
            <a href="#/ke-hoach#currency" class="mega-link-card"><span class="mega-link-icon">💱</span><span class="mega-link-text"><strong>Tiền tệ & Thanh toán</strong><span>Quy đổi VND trực tiếp</span></span></a>
            <a href="#/ke-hoach#faq" class="mega-link-card"><span class="mega-link-icon">❓</span><span class="mega-link-text"><strong>Câu hỏi thường gặp</strong><span>Thông tin du lịch thiết yếu</span></span></a>
          </div>
        </div>
      `;
    }
    if (key === 'offers') {
      return `
        <div class="container mega-menu-grid">
          <div class="mega-intro">
            <h4>Ưu đãi du lịch</h4>
            <p>Săn mã giảm giá khách sạn, tour du thuyền, ẩm thực và vé máy bay hấp dẫn.</p>
            <a href="#/uu-dai" class="btn-pill-red">Xem tất cả ưu đãi →</a>
          </div>
          <div class="mega-links-grid">
            <a href="#/uu-dai?c=tour-deals" class="mega-link-card"><span class="mega-link-icon">⛵</span><span class="mega-link-text"><strong>Tour du lịch</strong><span>Du thuyền & tour trọn gói</span></span></a>
            <a href="#/uu-dai?c=local-specials" class="mega-link-card"><span class="mega-link-icon">🍜</span><span class="mega-link-text"><strong>Ẩm thực</strong><span>Nhà hàng & đặc sản địa phương</span></span></a>
            <a href="#/uu-dai?c=car-rental" class="mega-link-card"><span class="mega-link-icon">🚆</span><span class="mega-link-text"><strong>Phương tiện di chuyển</strong><span>Tàu hỏa & limousine</span></span></a>
            <a href="#/uu-dai?c=hotel-offers" class="mega-link-card"><span class="mega-link-icon">🏨</span><span class="mega-link-text"><strong>Nơi lưu trú</strong><span>Resort & khách sạn 5 sao</span></span></a>
            <a href="#/uu-dai?c=flight-deals" class="mega-link-card"><span class="mega-link-icon">✈️</span><span class="mega-link-text"><strong>Chuyến bay</strong><span>Vé nội địa & quốc tế</span></span></a>
          </div>
        </div>
      `;
    }
    if (key === 'booking') {
      return `
        <div class="container mega-menu-grid">
          <div class="mega-intro">
            <h4>Đặt chuyến đi của bạn</h4>
            <p>Đặt vé máy bay, phòng nghỉ, tour trải nghiệm và vé tham quan nhanh chóng cùng EVANUS.</p>
            <a href="#/dat-chuyen-di" class="btn-pill-red">Trung tâm đặt dịch vụ →</a>
          </div>
          <div class="mega-links-grid">
            ${DATA.bookingCategories
              .map(
                (b) => `
              <a href="#/dat-chuyen-di?tab=${b.id}" class="mega-link-card">
                <span class="mega-link-icon">🎫</span>
                <span class="mega-link-text">
                  <strong>${b.label}</strong>
                  <span>${b.cta}</span>
                </span>
              </a>`
              )
              .join('')}
          </div>
        </div>
      `;
    }
    return '';
  }

  // ========================================================================
  // SEARCH ENGINE
  // ========================================================================
  function runGlobalSearch(q) {
    const query = (q || '').trim().toLowerCase();
    const items = [];
    DATA.destinations.forEach((d) => {
      items.push({
        type: 'destinations',
        typeLabel: `Điểm đến · ${d.regionName}`,
        title: d.name,
        desc: d.tagline,
        image: d.image,
        route: `#/diem-den/${d.slug}`
      });
    });
    DATA.experienceArticles.forEach((a) => {
      items.push({
        type: 'experiences',
        typeLabel: `Trải nghiệm · ${a.location}`,
        title: a.title,
        desc: a.excerpt,
        image: a.image,
        route: `#/trai-nghiem?topic=${a.topic}&article=${a.id}`
      });
    });
    DATA.itineraries.forEach((it) => {
      items.push({
        type: 'planning',
        typeLabel: `Lịch trình gợi ý · ${it.duration}`,
        title: it.title,
        desc: `${it.stops} — ${it.desc}`,
        image: it.image,
        route: `#/lich-trinh?id=${it.id}`
      });
    });
    if (!query) return items;
    return items.filter(
      (x) =>
        x.title.toLowerCase().includes(query) ||
        x.desc.toLowerCase().includes(query) ||
        x.typeLabel.toLowerCase().includes(query)
    );
  }

  // ========================================================================
  // HOMEPAGE RENDERER (All 8 Sections Faithful to vietnam.travel/vi/)
  // ========================================================================
  let heroTimer = null;

  function renderHome() {
    const app = document.getElementById('app');
    clearInterval(heroTimer);
    if (state.heroIndex >= DATA.heroSlides.length) state.heroIndex = 0;

    app.innerHTML = `
      <!-- SECTION 1: HERO CAROUSEL -->
      <section class="hero-section" aria-label="Điểm nổi bật của Việt Nam">
        <div class="hero-carousel">
          <div class="hero-slides" id="hero-slides">
            ${DATA.heroSlides
              .map(
                (s, i) => `
              <div class="hero-slide ${i === state.heroIndex ? 'is-active' : ''}" data-slide="${i}">
                ${
                  s.type === 'video'
                    ? `<video class="hero-bg" autoplay muted loop playsinline poster="${s.poster}">
                         <source src="${s.video}" type="video/mp4">
                       </video>`
                    : `<img class="hero-bg" src="${s.image}" alt="${escapeHtml(s.titleWhite)}" onerror="handleImgError(this)">`
                }
                <div class="hero-overlay"></div>
                <div class="container">
                  <div class="hero-content">
                    <span class="hero-kicker">${s.kicker}</span>
                    <h1 class="hero-title">
                      <span class="gold">${s.titleGold}</span>
                      <span>${s.titleWhite}</span>
                    </h1>
                    <p class="hero-subtitle">${s.subtitle}</p>
                    <a href="${s.ctaRoute}" class="hero-cta">${s.ctaLabel} →</a>
                  </div>
                </div>
              </div>`
              )
              .join('')}
          </div>

          <div class="hero-controls">
            <div class="container hero-controls-inner">
              <div class="hero-dots" id="hero-dots">
                ${DATA.heroSlides
                  .map(
                    (_, i) => `
                  <button class="hero-dot ${i === state.heroIndex ? 'is-active' : ''}" data-hero-dot="${i}" aria-label="Slide ${i + 1}"></button>`
                  )
                  .join('')}
              </div>
              <div class="hero-arrows">
                <button class="circle-arrow-btn" id="hero-prev" aria-label="Slide trước">←</button>
                <button class="circle-arrow-btn" id="hero-next" aria-label="Slide tiếp theo">→</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 2: OVERLAPPING TRIP PLANNER BAR -->
      <div class="container trip-planner-wrap">
        <form class="trip-planner-card" id="home-planner-form" aria-label="Lên kế hoạch hành trình Vietnam">
          <div class="planner-field">
            <label for="planner-region">📍 Bạn muốn đi đâu?</label>
            <select id="planner-region" class="planner-select">
              <option value="">Chọn vùng...</option>
              ${DATA.regions.map((r) => `<option value="${r.id}">${r.name}</option>`).join('')}
            </select>
          </div>
          <div class="planner-field">
            <label for="planner-month">📅 Bạn muốn đi khi nào?</label>
            <select id="planner-month" class="planner-select">
              <option value="">Chọn tháng...</option>
              ${Array.from({ length: 12 }, (_, i) => `<option value="Tháng ${i + 1}">Tháng ${i + 1}</option>`).join('')}
            </select>
          </div>
          <div class="planner-field">
            <label for="planner-topic">✨ Bạn muốn trải nghiệm gì?</label>
            <select id="planner-topic" class="planner-select">
              <option value="">Chọn trải nghiệm...</option>
              <option value="adventure">Mạo hiểm</option>
              <option value="beaches">Bãi biển</option>
              <option value="cities">Du lịch Thành phố</option>
              <option value="culture">Văn hóa</option>
              <option value="family">Gia đình</option>
              <option value="luxury">Sang trọng</option>
              <option value="wellness">Chăm sóc sức khỏe</option>
            </select>
          </div>
          <button type="submit" class="planner-submit-btn">KHÁM PHÁ</button>
        </form>
      </div>

      <!-- SECTION 3: INTERACTIVE REGION EXPLORER -->
      <section class="hv-section">
        <div class="container">
          <div class="hv-section-header hv-section-header--center">
            <h2 class="hv-h2">Khám phá Tuyến Tour theo Vùng miền</h2>
            <p class="hv-section-subtitle">Chọn vùng Nam Trung Bộ &amp; Tây Nguyên, Đông Nam Bộ hoặc Đồng bằng sông Cửu Long trên bản đồ để khám phá các điểm đến chuyên tuyến của EVANUS.</p>
          </div>

          <div class="region-explorer-grid">
            <div class="region-left">
              <div class="compass-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                <span>Khám phá tương tác</span>
              </div>
              <div class="vietnam-map-box" id="vietnam-svg-container"></div>
              <div class="region-pills-grid" id="region-pills-grid">
                ${DATA.regions
                  .map(
                    (r) => `
                  <button
                    type="button"
                    class="region-pill-btn"
                    data-region-btn="${r.id}"
                    aria-pressed="${r.id === state.activeRegion ? 'true' : 'false'}"
                  >${r.shortName}</button>`
                  )
                  .join('')}
              </div>
            </div>
            <div class="region-right" id="region-detail-panel"></div>
          </div>
        </div>
      </section>

      <!-- SECTION 4: TOP DESTINATIONS -->
      <section class="hv-section">
        <div class="container">
          <div class="hv-section-header">
            <h2 class="hv-h2">Điểm đến hàng đầu</h2>
            <a href="#/diem-den" class="hv-more-link">Khám phá →</a>
          </div>
          <p class="hv-section-subtitle">Khám phá biển đảo nhiệt đới, núi rừng hùng vĩ, đô thị sôi động và những miền di sản giàu bản sắc, lựa chọn điểm đến phù hợp nhất với hành trình của bạn.</p>

          <div class="destinations-grid">
            ${DATA.destinations
              .filter((d) => d.isTop)
              .map((d) => renderDestCard(d))
              .join('')}
          </div>
        </div>
      </section>

      <!-- SECTION 5: EXPERIENCES CAROUSEL -->
      <section class="hv-section">
        <div class="container">
          <div class="hv-section-header">
            <h2 class="hv-h2">Trải nghiệm thú vị tại Việt Nam</h2>
            <a href="#/trai-nghiem" class="hv-more-link">Khám phá →</a>
          </div>
          <p class="hv-section-subtitle">Khám phá biển đảo nhiệt đới, núi rừng hùng vĩ, đô thị sôi động và những miền di sản giàu bản sắc, lựa chọn trải nghiệm phù hợp nhất với hành trình của bạn.</p>

          <div class="carousel-shell">
            <div class="carousel-track" id="exp-carousel-track">
              ${DATA.experienceCategories
                .map(
                  (c) => `
                <article class="exp-card">
                  <a href="#/trai-nghiem?topic=${c.topic}" class="exp-card-media">
                    <img src="${c.image}" alt="${escapeHtml(c.title)}" loading="lazy" onerror="handleImgError(this)">
                  </a>
                  <div class="exp-card-body">
                    <h3 class="exp-card-title">${c.title}</h3>
                    <p class="exp-card-desc">${c.desc}</p>
                    <div class="exp-card-highlight">Điểm nổi bật: ${c.highlight}</div>
                    <a href="#/trai-nghiem?topic=${c.topic}" class="exp-card-link">Khám phá →</a>
                  </div>
                </article>`
                )
                .join('')}
            </div>
            <div class="carousel-footer">
              <div class="carousel-dots" id="exp-carousel-dots">
                <button class="carousel-dot is-active" data-carousel-page="0" aria-label="Trang 1"></button>
                <button class="carousel-dot" data-carousel-page="1" aria-label="Trang 2"></button>
                <button class="carousel-dot" data-carousel-page="2" aria-label="Trang 3"></button>
              </div>
              <div class="carousel-nav-group">
                <button class="circle-arrow-btn" id="exp-prev" aria-label="Trước">←</button>
                <button class="circle-arrow-btn" id="exp-next" aria-label="Tiếp theo">→</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 7: SUGGESTED ITINERARIES -->
      <section class="hv-section">
        <div class="container">
          <div class="hv-section-header hv-section-header--center">
            <h2 class="hv-h2">Gợi ý Lịch trình Du lịch Việt Nam</h2>
            <p class="hv-section-subtitle">Lựa chọn hành trình thiết kế sẵn theo sở thích để tối ưu trải nghiệm khám phá từng vùng đất.</p>
          </div>

          <div class="filter-pills-row" style="justify-content:center;" id="itinerary-tabs">
            ${DATA.itineraries
              .map(
                (it) => `
              <button class="filter-pill ${it.id === state.itineraryTab ? 'is-active' : ''}" data-it-tab="${it.id}">${it.tabLabel}</button>`
              )
              .join('')}
          </div>

          <div class="itinerary-split" id="itinerary-split-container"></div>
        </div>
      </section>

      <!-- SECTION 8: BOOKING CAROUSEL -->
      <section class="hv-section">
        <div class="container">
          <div class="hv-section-header">
            <h2 class="hv-h2">Đặt hành trình khám phá Việt Nam</h2>
            <a href="#/dat-chuyen-di" class="hv-more-link">Đặt ngay →</a>
          </div>
          <p class="hv-section-subtitle">Dễ dàng đặt vé máy bay, khách sạn, tour trải nghiệm và vé tham quan chính thức cùng EVANUS.</p>

          <div class="carousel-shell">
            <div class="carousel-track" id="booking-carousel-track">
              ${DATA.bookingCategories
                .map(
                  (b) => `
                <a href="#/dat-chuyen-di?tab=${b.id}" class="booking-poster-card">
                  <img src="${b.image}" alt="${escapeHtml(b.label)}" loading="lazy" onerror="handleImgError(this)">
                  <div class="booking-poster-overlay"></div>
                  <div class="booking-poster-content">
                    <h3>${b.label}</h3>
                    <span>Khám phá →</span>
                  </div>
                </a>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>
    `;

    // Wire Hero Carousel
    function goToSlide(idx) {
      const total = DATA.heroSlides.length;
      state.heroIndex = ((idx % total) + total) % total;
      document.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('is-active', i === state.heroIndex));
      document.querySelectorAll('.hero-dot').forEach((d, i) => d.classList.toggle('is-active', i === state.heroIndex));
    }
    document.getElementById('hero-prev')?.addEventListener('click', () => goToSlide(state.heroIndex - 1));
    document.getElementById('hero-next')?.addEventListener('click', () => goToSlide(state.heroIndex + 1));
    document.querySelectorAll('[data-hero-dot]').forEach((d) => {
      d.addEventListener('click', () => goToSlide(Number(d.dataset.heroDot)));
    });
    const heroCarouselEl = document.querySelector('.hero-carousel');
    let touchStartX = 0;
    let touchStartY = 0;
    heroCarouselEl?.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    heroCarouselEl?.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        goToSlide(dx < 0 ? state.heroIndex + 1 : state.heroIndex - 1);
        clearInterval(heroTimer);
        heroTimer = setInterval(() => goToSlide(state.heroIndex + 1), 6500);
      }
    }, { passive: true });
    heroTimer = setInterval(() => goToSlide(state.heroIndex + 1), 6500);

    // Wire Home Trip Planner Bar
    document.getElementById('home-planner-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const region = document.getElementById('planner-region')?.value || '';
      const month = document.getElementById('planner-month')?.value || '';
      const topic = document.getElementById('planner-topic')?.value || '';
      const params = new URLSearchParams();
      if (topic) params.set('topic', topic);
      if (region) params.set('region', region);
      if (month) params.set('month', month);
      location.hash = `#/trai-nghiem${params.toString() ? '?' + params.toString() : ''}`;
    });

    // Wire Region Explorer
    renderRegionExplorer();

    // Wire Carousels
    wireCarousel('exp-carousel-track', 'exp-prev', 'exp-next', 'exp-carousel-dots', '[data-carousel-page]');

    // Wire Itineraries Tabs
    renderHomeItineraries();
    document.querySelectorAll('[data-it-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.itineraryTab = btn.dataset.itTab;
        document.querySelectorAll('[data-it-tab]').forEach((b) => b.classList.toggle('is-active', b.dataset.itTab === state.itineraryTab));
        renderHomeItineraries();
      });
    });
  }

  function renderRegionExplorer() {
    const region = DATA.regions.find((r) => r.id === state.activeRegion) || DATA.regions[0];
    const mapBox = document.getElementById('vietnam-svg-container');
    window.renderVietnamSvgMap(mapBox, region.id, (newRegionId) => {
      state.activeRegion = newRegionId;
      saveState();
      updateRegionSelectionUI();
    });

    document.querySelectorAll('[data-region-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeRegion = btn.dataset.regionBtn;
        saveState();
        updateRegionSelectionUI();
      });
    });

    updateRegionPanel(region);
  }

  function updateRegionSelectionUI() {
    const region = DATA.regions.find((r) => r.id === state.activeRegion) || DATA.regions[0];
    document.querySelectorAll('[data-region-btn]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.regionBtn === region.id ? 'true' : 'false');
    });
    const mapBox = document.getElementById('vietnam-svg-container');
    window.renderVietnamSvgMap(mapBox, region.id, (newRegionId) => {
      state.activeRegion = newRegionId;
      saveState();
      updateRegionSelectionUI();
    });
    updateRegionPanel(region);
  }

  function updateRegionPanel(region) {
    const panel = document.getElementById('region-detail-panel');
    if (!panel) return;
    panel.innerHTML = `
      <div class="region-mosaic">
        ${region.gallery
          .map(
            (img, idx) => `
          <div class="mosaic-item ${idx === 0 ? 'mosaic-item--lead' : ''}">
            <img src="${img}" alt="${escapeHtml(region.name)}" onerror="handleImgError(this)">
          </div>`
          )
          .join('')}
      </div>
      <div>
        <h3 class="region-info-title">${region.name}</h3>
        <p class="region-info-desc">${region.desc}</p>
        <div class="province-pills-wrap">
          ${region.provinces
            .map((p) => {
              const hasDetail = DATA.destinations.some((d) => d.slug === p.slug);
              return `<a href="${hasDetail ? `#/diem-den/${p.slug}` : `#/diem-den?region=${region.id}&province=${encodeURIComponent(p.name)}`}" class="province-pill">${p.name}</a>`;
            })
            .join('')}
        </div>
        <a href="#/diem-den?region=${region.id}" class="btn-pill-red">Xem hướng dẫn →</a>
      </div>
    `;
  }

  function renderDestCard(d) {
    const saved = state.savedIds.includes(d.slug);
    return `
      <article class="dest-card" onclick="location.hash='#/diem-den/${d.slug}'">
        <img src="${d.image}" alt="${escapeHtml(d.name)}" loading="lazy" onerror="handleImgError(this)">
        <div class="dest-card-gradient"></div>
        <button
          type="button"
          class="bookmark-btn ${saved ? 'is-saved' : ''}"
          data-bookmark-id="${d.slug}"
          aria-label="Lưu ${escapeHtml(d.name)}"
          onclick="event.stopPropagation(); window.toggleSave('${d.slug}', '${escapeHtml(d.name)}')"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
        </button>
        <div class="dest-card-body">
          <div class="dest-card-region">${d.regionName}</div>
          <h3 class="dest-card-title">${d.name}</h3>
        </div>
      </article>
    `;
  }

  function renderHomeItineraries() {
    const container = document.getElementById('itinerary-split-container');
    if (!container) return;
    const active = DATA.itineraries.find((x) => x.id === state.itineraryTab) || DATA.itineraries[0];
    const others = DATA.itineraries.filter((x) => x.id !== active.id).slice(0, 3);

    container.innerHTML = `
      <div class="itinerary-featured">
        <img src="${active.image}" alt="${escapeHtml(active.title)}" onerror="handleImgError(this)">
        <div class="itinerary-featured-gradient"></div>
        <div class="itinerary-featured-content">
          <span class="itinerary-tag">${active.duration} · ${active.tabLabel}</span>
          <h3>${active.title}</h3>
          <div class="itinerary-stops">${active.stops}</div>
          <p>${active.desc} <strong>Điểm nhấn:</strong> ${active.highlight}</p>
          <div class="itinerary-actions">
            <button type="button" class="btn-pill-red" onclick="window.openItineraryModal('${active.id}')">Khám phá chi tiết →</button>
            <button type="button" class="btn-pill-outline" onclick="window.downloadItineraryGuide('${active.id}')">⬇ Tải lịch trình (${active.pdfName})</button>
          </div>
        </div>
      </div>
      <div class="itinerary-side-list">
        ${others
          .map(
            (o) => `
          <div class="itinerary-mini-card" onclick="window.selectItineraryTab('${o.id}')">
            <img src="${o.image}" alt="${escapeHtml(o.title)}" onerror="handleImgError(this)">
            <div class="itinerary-mini-body">
              <h4>${o.title}</h4>
              <div class="itinerary-mini-stops">${o.stops}</div>
              <div class="itinerary-mini-meta">${o.duration} · ${o.tabLabel}</div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  window.selectItineraryTab = function (id) {
    state.itineraryTab = id;
    document.querySelectorAll('[data-it-tab]').forEach((b) => b.classList.toggle('is-active', b.dataset.itTab === id));
    renderHomeItineraries();
  };

  function wireCarousel(trackId, prevId, nextId, dotsId, dotSelector) {
    const track = document.getElementById(trackId);
    const prev = document.getElementById(prevId);
    const next = document.getElementById(nextId);
    const dotsWrap = document.getElementById(dotsId);
    if (!track) return;

    const step = () => Math.max(track.clientWidth * 0.72, 320);
    prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll(dotSelector)) : [];
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        const maxScroll = track.scrollWidth - track.clientWidth;
        const target = dots.length > 1 ? (maxScroll * idx) / (dots.length - 1) : 0;
        track.scrollTo({ left: target, behavior: 'smooth' });
      });
    });

    track.addEventListener('scroll', () => {
      if (!dots.length) return;
      const maxScroll = Math.max(track.scrollWidth - track.clientWidth, 1);
      const ratio = track.scrollLeft / maxScroll;
      const activeIdx = Math.min(dots.length - 1, Math.round(ratio * (dots.length - 1)));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === activeIdx));
    });
  }

  // ========================================================================
  // DESTINATIONS HUB & DETAIL PAGES
  // ========================================================================
  function renderDestinationsHub(params) {
    const regionFilter = params.get('region') || '';
    const provinceParam = params.get('province') || '';
    const app = document.getElementById('app');
    const filteredDests = regionFilter
      ? DATA.destinations.filter((d) => d.regionId === regionFilter)
      : DATA.destinations;

    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">🏠 Trang chủ</a> / <span class="current">Điểm đến</span>
        </nav>
        <div class="hv-section" style="padding-top:16px;">
          <h1 class="hv-h1" style="margin-bottom:10px;">Điểm đến tại Việt Nam</h1>
          <p class="hv-section-subtitle">
            ${provinceParam ? `Đang hiển thị điểm đến tại vùng chứa <strong>${escapeHtml(provinceParam)}</strong>. ` : ''}
            Lựa chọn vùng miền để khám phá các thành phố di sản, vịnh biển kỳ quan và cao nguyên lộng gió.
          </p>

          <div class="filter-pills-row">
            <a href="#/diem-den" class="filter-pill ${!regionFilter ? 'is-active' : ''}">Tất cả vùng miền</a>
            ${DATA.regions
              .map(
                (r) => `
              <a href="#/diem-den?region=${r.id}" class="filter-pill ${regionFilter === r.id ? 'is-active' : ''}">${r.name}</a>`
              )
              .join('')}
          </div>

          <div class="destinations-grid">
            ${filteredDests.map((d) => renderDestCard(d)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderDestinationDetail(slug) {
    const dest = DATA.destinations.find((d) => d.slug === slug) || DATA.destinations[0];
    const saved = state.savedIds.includes(dest.slug);
    const nearbyDests = DATA.destinations.filter((d) => dest.nearby.includes(d.slug));
    const app = document.getElementById('app');

    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">🏠 Trang chủ</a> / <a href="#/diem-den">Điểm đến</a> / <a href="#/diem-den?region=${dest.regionId}">${dest.regionName}</a> / <span class="current">${dest.name}</span>
        </nav>
      </div>

      <section class="dest-hero">
        <img src="${dest.image}" alt="${escapeHtml(dest.name)}" onerror="handleImgError(this)">
        <div class="hero-overlay"></div>
        <div class="container">
          <div class="dest-hero-content">
            <h1>${dest.name}</h1>
            <p>${dest.tagline}</p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <button type="button" class="btn-pill-red" onclick="window.openConsultModal('${escapeHtml(dest.name)}')">
                📩 Đặt tour / Tư vấn ngay
              </button>
              <button type="button" class="btn-pill-outline" onclick="window.addToAiPlanner('${dest.slug}', '${escapeHtml(dest.name)}'); location.hash='#/ai-planner';">
                ✨ Thêm vào AI Itinerary Planner
              </button>
              <button type="button" class="btn-pill-outline" data-bookmark-id="${dest.slug}" onclick="window.toggleSave('${dest.slug}', '${escapeHtml(dest.name)}')">
                ${saved ? '♥ Đã lưu vào chuyến đi' : '♡ Lưu vào chuyến đi'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <div class="container">
        <div class="dest-summary-card">
          <div class="dest-summary-item">
            <div class="dest-summary-icon">📅</div>
            <div>
              <h4>THỜI ĐIỂM TỐT NHẤT</h4>
              <p>${dest.bestTime}</p>
            </div>
          </div>
          <div class="dest-summary-item">
            <div class="dest-summary-icon">☀️</div>
            <div>
              <h4>KHÍ HẬU & THỜI TIẾT</h4>
              <p>${dest.weather}</p>
            </div>
          </div>
          <div class="dest-summary-item">
            <div class="dest-summary-icon">🚆</div>
            <div>
              <h4>CÁCH DI CHUYỂN</h4>
              <p>${dest.transport}</p>
            </div>
          </div>
        </div>

        <section class="hv-section">
          <h2 class="hv-h2" style="margin-bottom:12px;">Giới thiệu về ${dest.name}</h2>
          <p style="font-family:var(--font-serif);font-size:17px;max-width:900px;color:var(--hv-ink);">${dest.about}</p>
        </section>

        ${
          Array.isArray(dest.gallery) && dest.gallery.length
            ? `
        <section class="hv-section" style="padding-top:0;">
          <div class="hv-section-header">
            <h2 class="hv-h2">Hình ảnh nổi bật tại ${dest.name}</h2>
            <span style="font-size:13px;color:var(--hv-muted);font-weight:600;">Nhấp vào ảnh để xem kích thước lớn</span>
          </div>
          <div class="dest-gallery-grid">
            ${dest.gallery
              .map(
                (item) => `
              <button type="button" class="dest-gallery-card" onclick="window.openPhotoModal('${escapeHtml(item.src)}', '${escapeHtml(item.caption)}')">
                <div class="dest-gallery-media">
                  <img src="${item.src}" alt="${escapeHtml(item.caption)}" loading="lazy" onerror="handleImgError(this)">
                </div>
                <div class="dest-gallery-caption">${escapeHtml(item.caption)}</div>
              </button>`
              )
              .join('')}
          </div>
        </section>`
            : ''
        }

        <section class="hv-section" style="padding-top:0;">
          <div class="three-col-grid">
            <div class="info-card">
              <h3 style="margin-top:0;font-family:var(--font-display);color:var(--hv-red);">Các điểm tham quan hàng đầu</h3>
              <ul style="padding-left:18px;margin:0;display:flex;flex-direction:column;gap:8px;">
                ${dest.sights.map((s) => `<li>${s}</li>`).join('')}
              </ul>
            </div>
            <div class="info-card">
              <h3 style="margin-top:0;font-family:var(--font-display);color:var(--hv-red);">Những trải nghiệm hàng đầu</h3>
              <ul style="padding-left:18px;margin:0;display:flex;flex-direction:column;gap:8px;">
                ${dest.experiences.map((ex) => `<li>${ex}</li>`).join('')}
              </ul>
            </div>
            <div class="info-card">
              <h3 style="margin-top:0;font-family:var(--font-display);color:var(--hv-red);">Hương vị phải thử</h3>
              <ul style="padding-left:18px;margin:0;display:flex;flex-direction:column;gap:8px;">
                ${dest.flavors.map((f) => `<li>${f}</li>`).join('')}
              </ul>
            </div>
          </div>
        </section>

        <section class="hv-section" style="padding-top:0;">
          <h2 class="hv-h2" style="margin-bottom:16px;">Mẹo du lịch tại ${dest.name}</h2>
          <div class="three-col-grid">
            ${dest.tips
              .map(
                (t) => `
              <div class="info-card" style="background:var(--hv-sand);">
                <h4 style="margin:0 0 8px;font-family:var(--font-display);font-size:18px;">💡 ${t.title}</h4>
                <p style="margin:0;font-size:14px;color:var(--hv-muted);">${t.desc}</p>
              </div>`
              )
              .join('')}
          </div>
        </section>

        <section class="hv-section" style="padding-top:0;">
          <div class="hv-section-header">
            <h2 class="hv-h2">Địa điểm lân cận</h2>
            <a href="#/diem-den" class="hv-more-link">Tất cả địa điểm →</a>
          </div>
          <div class="destinations-grid">
            ${nearbyDests.map((d) => renderDestCard(d)).join('')}
          </div>
        </section>
      </div>
    `;
  }

  // ========================================================================
  // EXPERIENCES ARCHIVE PAGE (Matches final_step_57.png!)
  // ========================================================================
  function renderExperiencesArchive(params) {
    const initialTopic = params.get('topic') || '';
    const initialRegion = params.get('region') || '';
    const initialArticle = params.get('article') || '';
    const app = document.getElementById('app');

    const selectedTopics = new Set(initialTopic ? [initialTopic] : []);
    let keyword = '';

    const highlightCheckboxes = [
      { id: 'food', label: 'Ẩm thực & Thức uống' },
      { id: 'nature', label: 'Thiên nhiên & Ngoài trời' },
      { id: 'culture', label: 'Văn hóa & Di sản' },
      { id: 'cities', label: 'Thành phố & Mua sắm' },
      { id: 'beaches', label: 'Bãi biển & Đảo' }
    ];
    const vacationCheckboxes = [
      { id: 'adventure', label: 'Phiêu lưu & Thể thao' },
      { id: 'wellness', label: 'Chăm sóc sức khỏe & Spa' },
      { id: 'family', label: 'Gia đình & Trẻ em' },
      { id: 'luxury', label: 'Sang trọng & Khu nghỉ dưỡng' },
      { id: 'golf', label: 'Golf & Nghỉ dưỡng' }
    ];

    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">🏠 Trang chủ</a> / <span class="current">HOẠT ĐỘNG TRẢI NGHIỆM</span>
        </nav>

        <h1 class="hv-h2" style="font-size:clamp(32px,4vw,48px);margin:6px 0 22px;">Hoạt động trải nghiệm tại Việt Nam</h1>

        <div class="archive-layout">
          <aside class="filter-sidebar">
            <div class="sidebar-search">
              <span>🔍</span>
              <input type="search" id="exp-archive-search" placeholder="Tìm trải nghiệm, ẩm thực...">
            </div>

            <div class="filter-group">
              <h4 class="filter-group-title">ĐIỂM NỔI BẬT</h4>
              ${highlightCheckboxes
                .map(
                  (c) => `
                <label class="filter-check-row">
                  <input type="checkbox" class="exp-topic-cb" value="${c.id}" ${selectedTopics.has(c.id) ? 'checked' : ''}>
                  <span>${c.label}</span>
                </label>`
                )
                .join('')}
            </div>

            <div class="filter-group">
              <h4 class="filter-group-title">KỲ NGHỈ</h4>
              ${vacationCheckboxes
                .map(
                  (c) => `
                <label class="filter-check-row">
                  <input type="checkbox" class="exp-topic-cb" value="${c.id}" ${selectedTopics.has(c.id) ? 'checked' : ''}>
                  <span>${c.label}</span>
                </label>`
                )
                .join('')}
            </div>

            <button type="button" class="btn-pill-outline" id="exp-clear-filters" style="width:100%;">Đặt lại bộ lọc</button>
          </aside>

          <div>
            <div id="exp-archive-meta" style="margin-bottom:14px;font-size:13.5px;color:var(--hv-muted);"></div>
            <div class="archive-cards-grid" id="exp-archive-grid"></div>
          </div>
        </div>
      </div>
    `;

    function updateGrid() {
      const grid = document.getElementById('exp-archive-grid');
      const meta = document.getElementById('exp-archive-meta');
      if (!grid) return;

      const filtered = DATA.experienceArticles.filter((a) => {
        const matchTopic = selectedTopics.size === 0 || selectedTopics.has(a.topic);
        const matchRegion = !initialRegion || a.region === initialRegion;
        const matchKw =
          !keyword ||
          a.title.toLowerCase().includes(keyword) ||
          a.excerpt.toLowerCase().includes(keyword) ||
          a.location.toLowerCase().includes(keyword);
        return matchTopic && matchRegion && matchKw;
      });

      if (meta) {
        meta.innerHTML = `Hiển thị <strong>${filtered.length}</strong> trải nghiệm phù hợp ${initialRegion ? `(Vùng đã chọn)` : ''}`;
      }

      if (!filtered.length) {
        grid.innerHTML = `<div class="info-card" style="grid-column:1/-1;text-align:center;">Không có bài viết phù hợp bộ lọc hiện tại. Hãy nhấn "Đặt lại bộ lọc".</div>`;
        return;
      }

      grid.innerHTML = filtered
        .map((a) => {
          const saved = state.savedIds.includes(a.id);
          return `
            <article class="archive-card">
              <div class="archive-card-media">
                <img src="${a.image}" alt="${escapeHtml(a.title)}" loading="lazy" onerror="handleImgError(this)">
                <button
                  type="button"
                  class="bookmark-btn ${saved ? 'is-saved' : ''}"
                  data-bookmark-id="${a.id}"
                  aria-label="Lưu bài viết"
                  onclick="window.toggleSave('${a.id}', '${escapeHtml(a.title)}')"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                </button>
              </div>
              <div class="archive-card-body">
                <div style="font-size:11.5px;color:var(--hv-muted);margin-bottom:4px;">📍 ${a.location}</div>
                <h3 class="archive-card-title">${a.title}</h3>
                <p class="archive-card-desc">${a.excerpt}</p>
                <button type="button" class="archive-card-cta" style="background:none;border:none;padding:0;text-align:left;" onclick="window.openArticleModal('${a.id}')">KHÁM PHÁ ĐỊA ĐIỂM ›</button>
              </div>
            </article>
          `;
        })
        .join('');
    }

    document.querySelectorAll('.exp-topic-cb').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) selectedTopics.add(cb.value);
        else selectedTopics.delete(cb.value);
        updateGrid();
      });
    });

    document.getElementById('exp-archive-search')?.addEventListener('input', (e) => {
      keyword = e.target.value.trim().toLowerCase();
      updateGrid();
    });

    document.getElementById('exp-clear-filters')?.addEventListener('click', () => {
      selectedTopics.clear();
      keyword = '';
      document.querySelectorAll('.exp-topic-cb').forEach((cb) => (cb.checked = false));
      const inp = document.getElementById('exp-archive-search');
      if (inp) inp.value = '';
      location.hash = '#/trai-nghiem';
    });

    updateGrid();
    if (initialArticle) window.openArticleModal(initialArticle);
  }

  // ========================================================================
  // SEARCH RESULTS PAGE (Matches vietnam.travel/vi/search/)
  // ========================================================================
  function renderSearchPage(params) {
    const query = params.get('s') || '';
    const app = document.getElementById('app');
    let activeTab = 'all';

    const allResults = runGlobalSearch(query);

    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb"><a href="#/">🏠 Trang chủ</a> / <span class="current">Tìm kiếm</span></nav>
        <h1 class="hv-h1" style="margin:8px 0 6px;">Kết quả tìm kiếm</h1>
        <p style="color:var(--hv-muted);margin-bottom:24px;">
          <strong>${allResults.length}</strong> kết quả tìm kiếm ${query ? `cho "<strong>${escapeHtml(query)}</strong>"` : 'trên toàn trang'}
        </p>

        <div class="archive-layout">
          <aside class="filter-sidebar">
            <div style="display:flex;flex-direction:column;gap:8px;" id="search-facet-tabs">
              <button class="filter-pill is-active" data-stab="all">Tất cả (${allResults.length})</button>
              <button class="filter-pill" data-stab="destinations">Điểm đến (${allResults.filter((r) => r.type === 'destinations').length})</button>
              <button class="filter-pill" data-stab="experiences">Trải nghiệm (${allResults.filter((r) => r.type === 'experiences').length})</button>
              <button class="filter-pill" data-stab="planning">Lập kế hoạch du lịch (${allResults.filter((r) => r.type === 'planning').length})</button>
            </div>
          </aside>

          <div id="search-results-list"></div>
        </div>
      </div>
    `;

    function renderList() {
      const box = document.getElementById('search-results-list');
      if (!box) return;
      const list = activeTab === 'all' ? allResults : allResults.filter((r) => r.type === activeTab);
      if (!list.length) {
        box.innerHTML = `<div class="info-card">Không tìm thấy kết quả trong mục này.</div>`;
        return;
      }
      box.innerHTML = list
        .map(
          (r) => `
        <a href="${r.route}" class="itinerary-mini-card search-result-card">
          <img src="${r.image}" alt="${escapeHtml(r.title)}" onerror="handleImgError(this)">
          <div>
            <div style="font-size:11.5px;font-weight:700;color:var(--hv-red);text-transform:uppercase;margin-bottom:4px;">${r.typeLabel}</div>
            <h3 style="margin:0 0 6px;font-family:var(--font-display);font-size:20px;">${r.title}</h3>
            <p style="margin:0;font-size:13.5px;color:var(--hv-muted);">${r.desc}</p>
          </div>
        </a>`
        )
        .join('');
    }

    document.querySelectorAll('[data-stab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.stab;
        document.querySelectorAll('[data-stab]').forEach((b) => b.classList.toggle('is-active', b.dataset.stab === activeTab));
        renderList();
      });
    });

    renderList();
  }

  // ========================================================================
  // PLAN YOUR TRIP HUB + VISA CHECKER + CURRENCY CONVERTER + FAQs
  // ========================================================================
  function renderPlanYourTrip() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb"><a href="#/">🏠 Trang chủ</a> / <span class="current">Lên kế hoạch cho chuyến đi</span></nav>
        <div class="hv-section" style="padding-top:14px;">
          <h1 class="hv-h1">Lên kế hoạch cho chuyến đi Việt Nam</h1>
          <p class="hv-section-subtitle">Mọi thông tin thiết yếu giúp hành trình khám phá Việt Nam của bạn thuận lợi, an toàn và trọn vẹn nhất.</p>

          <div class="two-col-grid" style="margin-bottom:28px;">
            <!-- Visa Checker -->
            <div class="booking-panel" id="visa">
              <h3 style="margin-top:0;font-family:var(--font-display);color:var(--hv-red);">🛂 Kiểm tra Yêu cầu Visa Việt Nam</h3>
              <p style="font-size:14px;color:var(--hv-muted);">Chọn quốc tịch của bạn để kiểm tra nhanh diện miễn thị thực hoặc e-Visa 90 ngày.</p>
              <div class="visa-check-row">
                <select id="visa-country-select" class="form-control">
                  <option value="VN">Việt Nam (Công dân nội địa)</option>
                  <option value="JP">Nhật Bản / Hàn Quốc / Anh / Pháp / Đức / Ý / Tây Ban Nha</option>
                  <option value="ASEAN">Thái Lan / Singapore / Malaysia / Indonesia / Lào / Campuchia</option>
                  <option value="OTHER">Hoa Kỳ / Úc / Canada / Ấn Độ / Quốc gia khác</option>
                </select>
                <button type="button" class="btn-pill-red" id="btn-check-visa">Kiểm tra</button>
              </div>
              <div id="visa-result-box" class="info-card" style="background:var(--hv-bg);font-size:14px;">
                Chọn quốc tịch và nhấn Kiểm tra để xem chính sách thị thực hiện hành.
              </div>
            </div>

            <!-- Currency Converter -->
            <div class="booking-panel" id="currency">
              <h3 style="margin-top:0;font-family:var(--font-display);color:var(--hv-red);">💱 Công cụ Quy đổi Tiền tệ (VND)</h3>
              <p style="font-size:14px;color:var(--hv-muted);">Ước tính nhanh chi tiêu du lịch bằng Đồng Việt Nam (tỷ giá tham khảo).</p>
              <div class="form-grid" style="grid-template-columns:1fr 130px;">
                <input type="number" id="curr-amount" class="form-control" value="100" min="1">
                <select id="curr-code" class="form-control">
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="JPY">JPY (¥)</option>
                  <option value="KRW">KRW (₩)</option>
                </select>
              </div>
              <div id="curr-result" style="margin-top:14px;font-family:var(--font-display);font-size:26px;color:var(--hv-red);font-weight:700;">
                ≈ 2.540.000 VND
              </div>
            </div>
          </div>

          <!-- AI Planner Banner -->
          <div class="booking-panel" style="background:linear-gradient(120deg, #066bbb 0%, #033b69 100%);color:#ffffff;margin-bottom:28px;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
              <div>
                <h2 style="margin:0 0 6px;font-family:var(--font-display);color:var(--hv-yellow);">🤖 Trợ lý AI Lập hành trình Thông minh</h2>
                <p style="margin:0;opacity:0.92;">Tạo lịch trình du lịch Việt Nam chi tiết từng ngày theo số ngày, ngân sách và phong cách của bạn.</p>
              </div>
              <a href="#/ai-planner" class="hero-cta" style="background:#ffffff;color:#066bbb;border-color:#ffffff;">Tạo lịch trình ngay →</a>
            </div>
          </div>

          <!-- FAQs -->
          <div class="booking-panel" id="faq">
            <h2 class="hv-h2" style="font-size:30px;margin-bottom:18px;">Câu hỏi thường gặp (FAQs)</h2>
            <div style="display:flex;flex-direction:column;gap:12px;">
              ${DATA.faqs
                .map(
                  (f, i) => `
                <details class="info-card" ${i === 0 ? 'open' : ''}>
                  <summary style="font-weight:700;cursor:pointer;font-size:15.5px;color:var(--hv-ink);">${f.q}</summary>
                  <p style="margin:10px 0 0;font-size:14px;color:var(--hv-muted);">${f.a}</p>
                </details>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    // Wire Visa Checker
    document.getElementById('btn-check-visa')?.addEventListener('click', () => {
      const val = document.getElementById('visa-country-select')?.value;
      const box = document.getElementById('visa-result-box');
      if (!box) return;
      const msgs = {
        VN: '✅ Công dân Việt Nam chỉ cần CCCD/Hộ chiếu còn hạn khi đi du lịch nội địa.',
        JP: '✅ Được <strong>miễn thị thực đơn phương lên tới 45 ngày</strong> kể từ ngày nhập cảnh, không phân biệt loại hộ chiếu và mục đích nhập cảnh.',
        ASEAN: '✅ Được <strong>miễn thị thực song phương từ 14 đến 30 ngày</strong> tùy quốc gia thành viên ASEAN.',
        OTHER: '🌐 Đủ điều kiện xin <strong>Thị thực điện tử (e-Visa) thời hạn tới 90 ngày</strong> (nhập cảnh một lần hoặc nhiều lần) qua cổng thông tin điện tử chính thức.'
      };
      box.innerHTML = msgs[val] || msgs.OTHER;
    });

    // Wire Currency Converter
    const rates = { USD: 25400, EUR: 27100, JPY: 168, KRW: 18.2 };
    function calcCurrency() {
      const amt = Number(document.getElementById('curr-amount')?.value || 0);
      const code = document.getElementById('curr-code')?.value || 'USD';
      const vnd = Math.round(amt * (rates[code] || 25400));
      const el = document.getElementById('curr-result');
      if (el) el.textContent = `≈ ${vnd.toLocaleString('vi-VN')} VND`;
    }
    document.getElementById('curr-amount')?.addEventListener('input', calcCurrency);
    document.getElementById('curr-code')?.addEventListener('change', calcCurrency);
  }

  // ========================================================================
  // INTERACTIVE AI TRIP PLANNER
  // ========================================================================
  function renderAiPlanner() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb"><a href="#/">🏠 Trang chủ</a> / <a href="#/ke-hoach">Lên kế hoạch</a> / <span class="current">AI Trip Planner</span></nav>
        <div class="hv-section" style="padding-top:12px;">
          <h1 class="hv-h1">Công cụ lập kế hoạch chuyến đi AI thông minh</h1>
          <p class="hv-section-subtitle">Chọn điểm đến yêu thích, thời lượng và phong cách để tạo ngay lịch trình du lịch Việt Nam hoàn chỉnh.</p>

          <div class="booking-panel" style="margin-bottom:24px;">
            <div class="form-grid">
              <div>
                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;">Số ngày dự kiến</label>
                <select id="ai-days" class="form-control">
                  <option value="3">3 ngày 2 đêm</option>
                  <option value="5" selected>5 ngày 4 đêm</option>
                  <option value="7">7 ngày 6 đêm</option>
                </select>
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;">Phong cách du lịch</label>
                <select id="ai-style" class="form-control">
                  <option value="Văn hóa & Ẩm thực">Văn hóa & Ẩm thực</option>
                  <option value="Nghỉ dưỡng Biển đảo">Nghỉ dưỡng Biển đảo</option>
                  <option value="Phiêu lưu & Thiên nhiên">Phiêu lưu & Thiên nhiên</option>
                  <option value="Gia đình & Thư giãn">Gia đình & Thư giãn</option>
                </select>
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;">Ngân sách dự kiến</label>
                <select id="ai-budget" class="form-control">
                  <option value="Tiết kiệm">Tiết kiệm (1.5tr – 2.5tr/ngày)</option>
                  <option value="Tiêu chuẩn" selected>Tiêu chuẩn (3tr – 5tr/ngày)</option>
                  <option value="Cao cấp 5★">Cao cấp 5★ (8tr+/ngày)</option>
                </select>
              </div>
              <button type="button" class="planner-submit-btn" id="btn-generate-ai">✨ Tạo lịch trình</button>
            </div>

            <div style="margin-top:18px;">
              <div style="font-size:12px;font-weight:700;color:var(--hv-muted);margin-bottom:8px;">ĐIỂM ĐẾN TRONG HÀNH TRÌNH (nhấn để bật/tắt):</div>
              <div class="province-pills-wrap" id="ai-dest-pills">
                ${DATA.destinations
                  .map(
                    (d) => `
                  <button type="button" class="filter-pill ${state.aiDestinations.includes(d.slug) ? 'is-active' : ''}" data-ai-slug="${d.slug}">${d.name}</button>`
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div id="ai-generated-output"></div>
        </div>
      </div>
    `;

    document.querySelectorAll('[data-ai-slug]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slug = btn.dataset.aiSlug;
        const idx = state.aiDestinations.indexOf(slug);
        if (idx >= 0 && state.aiDestinations.length > 1) state.aiDestinations.splice(idx, 1);
        else if (idx < 0) state.aiDestinations.push(slug);
        saveState();
        btn.classList.toggle('is-active', state.aiDestinations.includes(slug));
        generatePlan();
      });
    });

    function generatePlan() {
      const days = Number(document.getElementById('ai-days')?.value || 5);
      const style = document.getElementById('ai-style')?.value || 'Văn hóa & Ẩm thực';
      const budget = document.getElementById('ai-budget')?.value || 'Tiêu chuẩn';
      const chosen = DATA.destinations.filter((d) => state.aiDestinations.includes(d.slug));
      const list = chosen.length ? chosen : [DATA.destinations[0]];

      const planRows = Array.from({ length: days }, (_, i) => {
        const dest = list[i % list.length];
        const sight = dest.sights[i % dest.sights.length];
        const exp = dest.experiences[i % dest.experiences.length];
        const flavor = dest.flavors[i % dest.flavors.length];
        return `
          <div class="info-card" style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="color:var(--hv-red);font-size:15px;">Ngày ${i + 1}: Khám phá ${dest.name}</strong>
              <span style="font-size:12px;color:var(--hv-muted);">${style} · ${budget}</span>
            </div>
            <p style="margin:0;font-size:14px;color:var(--hv-ink);">
              • <strong>Sáng:</strong> Tham quan ${sight}.<br>
              • <strong>Chiều:</strong> Trải nghiệm ${exp}.<br>
              • <strong>Tối:</strong> Thưởng thức đặc sản <em>${flavor}</em>.
            </p>
          </div>
        `;
      }).join('');

      const out = document.getElementById('ai-generated-output');
      if (out) {
        out.innerHTML = `
          <div class="booking-panel">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
              <h2 class="hv-h2" style="font-size:26px;">Lịch trình ${days} ngày đề xuất cho bạn</h2>
              <button type="button" class="btn-pill-outline" onclick="window.print()">🖨️ In / Lưu PDF</button>
            </div>
            ${planRows}
          </div>
        `;
      }
    }

    document.getElementById('btn-generate-ai')?.addEventListener('click', () => {
      generatePlan();
      showToast('Đã cập nhật lịch trình AI theo lựa chọn mới!');
    });
    generatePlan();
  }

  // ========================================================================
  // OFFERS & BOOKING HUB & ITINERARIES & FAVORITES
  // ========================================================================
  function renderOffersPage(params) {
    const cat = params.get('c') || 'all';
    const app = document.getElementById('app');
    const items = cat === 'all' ? DATA.offers : DATA.offers.filter((o) => o.category === cat);

    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb"><a href="#/">🏠 Trang chủ</a> / <span class="current">Ưu đãi du lịch</span></nav>
        <div class="hv-section" style="padding-top:12px;">
          <h1 class="hv-h2" style="font-size:42px;">Ưu đãi du lịch Việt Nam</h1>
          <p class="hv-section-subtitle">Sao chép mã ưu đãi chính thức để áp dụng khi đặt phòng, tour du thuyền, chuyến bay và ẩm thực.</p>

          <div class="filter-pills-row">
            <a href="#/uu-dai" class="filter-pill ${cat === 'all' ? 'is-active' : ''}">Tất cả ưu đãi</a>
            <a href="#/uu-dai?c=tour-deals" class="filter-pill ${cat === 'tour-deals' ? 'is-active' : ''}">Tour du lịch</a>
            <a href="#/uu-dai?c=local-specials" class="filter-pill ${cat === 'local-specials' ? 'is-active' : ''}">Ẩm thực</a>
            <a href="#/uu-dai?c=hotel-offers" class="filter-pill ${cat === 'hotel-offers' ? 'is-active' : ''}">Nơi lưu trú</a>
            <a href="#/uu-dai?c=flight-deals" class="filter-pill ${cat === 'flight-deals' ? 'is-active' : ''}">Chuyến bay</a>
            <a href="#/uu-dai?c=car-rental" class="filter-pill ${cat === 'car-rental' ? 'is-active' : ''}">Phương tiện di chuyển</a>
          </div>

          <div class="three-col-grid">
            ${items
              .map(
                (o) => `
              <article class="archive-card">
                <div class="archive-card-media">
                  <img src="${o.image}" alt="${escapeHtml(o.title)}" onerror="handleImgError(this)">
                </div>
                <div class="archive-card-body">
                  <div style="font-size:11.5px;font-weight:700;color:var(--hv-red);text-transform:uppercase;margin-bottom:4px;">${o.categoryLabel} · ${o.valid}</div>
                  <h3 class="archive-card-title">${o.title}</h3>
                  <p class="archive-card-desc">${o.desc}</p>
                  <div style="margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:10px;border-top:1px dashed var(--hv-line);">
                    <code style="background:var(--hv-sand);padding:5px 10px;border-radius:8px;font-weight:700;color:var(--hv-red);">${o.code}</code>
                    <button type="button" class="btn-pill-red" style="padding:6px 14px;font-size:12.5px;" onclick="navigator.clipboard?.writeText('${o.code}'); window.showToast('Đã sao chép mã ${o.code}!')">Sao chép mã</button>
                  </div>
                </div>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderBookingHub(params) {
    let activeTab = params.get('tab') || 'flights';
    const app = document.getElementById('app');

    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb"><a href="#/">🏠 Trang chủ</a> / <span class="current">Đặt chuyến đi của bạn</span></nav>
        <div class="hv-section" style="padding-top:12px;">
          <h1 class="hv-h2" style="font-size:42px;">Đặt hành trình khám phá Việt Nam</h1>
          <p class="hv-section-subtitle">Chọn dịch vụ để tìm kiếm, so sánh giá và đặt chỗ trực tuyến tức thì cùng EVANUS.</p>

          <div class="booking-panel">
            <div class="tabs-bar" id="booking-tabs-bar">
              ${DATA.bookingCategories
                .map(
                  (b) => `
                <button type="button" class="tab-btn ${b.id === activeTab ? 'is-active' : ''}" data-btab="${b.id}">${b.label}</button>`
                )
                .join('')}
            </div>

            <div class="form-grid" style="margin-bottom:18px;">
              <div>
                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;">Điểm đến</label>
                <select id="book-dest-filter" class="form-control">
                  <option value="">Tất cả điểm đến EVANUS</option>
                  ${DATA.destinations.map((d) => `<option value="${d.name}">${d.name}</option>`).join('')}
                </select>
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;">Ngày khởi hành / Nhận phòng</label>
                <input type="date" id="book-date" class="form-control" value="2026-12-10">
              </div>
              <div>
                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:6px;">Số lượng khách</label>
                <select id="book-guests" class="form-control">
                  <option value="1">1 khách</option>
                  <option value="2" selected>2 khách</option>
                  <option value="4">4 khách</option>
                </select>
              </div>
              <button type="button" class="planner-submit-btn" id="btn-book-search">Tìm kiếm</button>
            </div>

            <div id="booking-results-wrap"></div>
          </div>

          ${
            state.bookings.length
              ? `
            <div class="booking-panel" style="margin-top:24px;">
              <h3 style="margin-top:0;font-family:var(--font-display);color:var(--hv-red);">🎟️ Đặt chỗ gần đây của bạn (${state.bookings.length})</h3>
              ${state.bookings
                .map(
                  (bk) => `
                <div class="result-item-card">
                  <div>
                    <strong>${escapeHtml(bk.itemName)}</strong>
                    <div style="font-size:13px;color:var(--hv-muted);">
                      Mã: <strong>${escapeHtml(bk.code)}</strong> · Ngày: ${escapeHtml(bk.date)} · ${escapeHtml(bk.guests)} khách
                      ${bk.customerPhone ? ` · SĐT: ${escapeHtml(bk.customerPhone)}` : ''}
                      ${bk.paymentMethod ? ` · ${escapeHtml(bk.paymentMethod)}` : ''}
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${renderStatusBadge(bk.status || 'pending')}
                    <span class="price-tag" style="font-size:17px;">${escapeHtml(bk.price)}</span>
                  </div>
                </div>`
                )
                .join('')}
            </div>`
              : ''
          }
        </div>
      </div>
    `;

    function renderTabItems() {
      const cat = DATA.bookingCategories.find((b) => b.id === activeTab) || DATA.bookingCategories[0];
      const wrap = document.getElementById('booking-results-wrap');
      if (!wrap) return;
      wrap.innerHTML = cat.items
        .map(
          (item, idx) => `
        <div class="result-item-card">
          <div>
            <div style="font-size:11.5px;font-weight:700;color:var(--hv-red);text-transform:uppercase;">${cat.label}</div>
            <h4 style="margin:4px 0;font-family:var(--font-display);font-size:19px;">${item.name}</h4>
            <div style="font-size:13.5px;color:var(--hv-muted);">${item.detail}</div>
          </div>
          <div style="display:flex;align-items:center;gap:16px;">
            <span class="price-tag">${item.price}</span>
            <button type="button" class="btn-pill-red" onclick="window.openBookingConfirm('${cat.id}', ${idx})">${cat.cta}</button>
          </div>
        </div>`
        )
        .join('');
    }

    document.querySelectorAll('[data-btab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.btab;
        document.querySelectorAll('[data-btab]').forEach((b) => b.classList.toggle('is-active', b.dataset.btab === activeTab));
        renderTabItems();
      });
    });
    document.getElementById('btn-book-search')?.addEventListener('click', () => {
      renderTabItems();
      showToast('Đã cập nhật kết quả theo ngày & số khách!');
    });
    renderTabItems();
  }

  function renderItinerariesPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb"><a href="#/">🏠 Trang chủ</a> / <span class="current">Lịch trình du lịch</span></nav>
        <div class="hv-section" style="padding-top:12px;">
          <h1 class="hv-h2" style="font-size:42px;">Gợi ý Lịch trình Du lịch Việt Nam</h1>
          <p class="hv-section-subtitle">Khám phá các lịch trình thiết kế chuẩn bởi chuyên gia du lịch bản địa.</p>
          <div class="three-col-grid">
            ${DATA.itineraries
              .map(
                (it) => `
              <article class="archive-card">
                <div class="archive-card-media">
                  <img src="${it.image}" alt="${escapeHtml(it.title)}" onerror="handleImgError(this)">
                </div>
                <div class="archive-card-body">
                  <div style="font-size:11.5px;font-weight:700;color:var(--hv-red);text-transform:uppercase;">${it.duration} · ${it.tabLabel}</div>
                  <h3 class="archive-card-title">${it.title}</h3>
                  <div style="font-size:12.5px;color:var(--hv-ochre);font-weight:600;margin-bottom:6px;">${it.stops}</div>
                  <p class="archive-card-desc">${it.desc}</p>
                  <button type="button" class="btn-pill-red" style="margin-top:auto;" onclick="window.openItineraryModal('${it.id}')">Xem chi tiết từng ngày →</button>
                </div>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderFavoritesPage() {
    const app = document.getElementById('app');
    const savedDests = DATA.destinations.filter((d) => state.savedIds.includes(d.slug));
    const savedArts = DATA.experienceArticles.filter((a) => state.savedIds.includes(a.id));

    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb"><a href="#/">🏠 Trang chủ</a> / <span class="current">Chuyến đi đã lưu</span></nav>
        <div class="hv-section" style="padding-top:12px;">
          <h1 class="hv-h2" style="font-size:40px;">Danh sách Yêu thích của bạn</h1>
          <p class="hv-section-subtitle">Các điểm đến và trải nghiệm bạn đã đánh dấu để chuẩn bị cho hành trình sắp tới.</p>

          ${
            !savedDests.length && !savedArts.length
              ? `<div class="booking-panel" style="text-align:center;">
                   <p>Bạn chưa lưu điểm đến hoặc trải nghiệm nào.</p>
                   <a href="#/diem-den" class="btn-pill-red">Khám phá điểm đến ngay →</a>
                 </div>`
              : `
                ${
                  savedDests.length
                    ? `<h3 style="font-family:var(--font-display);font-size:24px;margin-bottom:14px;">Điểm đến đã lưu (${savedDests.length})</h3>
                       <div class="destinations-grid" style="margin-bottom:32px;">${savedDests.map((d) => renderDestCard(d)).join('')}</div>`
                    : ''
                }
                ${
                  savedArts.length
                    ? `<h3 style="font-family:var(--font-display);font-size:24px;margin-bottom:14px;">Trải nghiệm đã lưu (${savedArts.length})</h3>
                       <div class="archive-cards-grid">${savedArts
                         .map(
                           (a) => `
                         <article class="archive-card">
                           <div class="archive-card-media"><img src="${a.image}" alt="${escapeHtml(a.title)}" onerror="handleImgError(this)"></div>
                           <div class="archive-card-body">
                             <h3 class="archive-card-title">${a.title}</h3>
                             <p class="archive-card-desc">${a.excerpt}</p>
                             <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
                               <button type="button" class="archive-card-cta" style="background:none;border:none;padding:0;" onclick="window.openArticleModal('${a.id}')">Đọc chi tiết ›</button>
                               <button type="button" class="filter-pill" onclick="window.toggleSave('${a.id}', '${escapeHtml(a.title)}'); window.route();">Bỏ lưu</button>
                             </div>
                           </div>
                         </article>`
                         )
                         .join('')}</div>`
                    : ''
                }`
          }
        </div>
      </div>
    `;
  }

  function renderInfoPage(title) {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb"><a href="#/">🏠 Trang chủ</a> / <span class="current">${title}</span></nav>
        <div class="hv-section" style="padding-top:12px;">
          <div class="booking-panel">
            <h1 class="hv-h2" style="font-size:36px;margin-bottom:14px;">${title}</h1>
            <p>Công ty TNHH Giải Pháp Du Lịch EVANUS (EVANUS Tourism Solution Co., Ltd) cam kết mang đến dịch vụ du lịch minh bạch, chất lượng cao và bảo vệ quyền riêng tư của khách hàng.</p>
            <p>Liên hệ hỗ trợ: Hotline <a href="tel:0924108708" style="color:var(--hv-red);font-weight:700;">0924 108 708</a> · Email: <strong>evanustourismsolution@gmail.com</strong>.</p>
            <a href="#/" class="btn-pill-red">← Quay về trang chủ</a>
          </div>
        </div>
      </div>
    `;
  }

  // ========================================================================
  // MODALS & BACK-TO-TOP
  // ========================================================================
  const modalBackdrop = document.getElementById('global-modal');
  const modalBody = document.getElementById('global-modal-body');

  function openModal(html, wide = false) {
    if (!modalBackdrop || !modalBody) return;
    const card = modalBackdrop.querySelector('.modal-card');
    card?.classList.toggle('modal-card--wide', wide);
    modalBody.innerHTML = html;
    modalBackdrop.classList.add('is-open');
    document.body.classList.add('is-modal-open');
  }
  function closeModal() {
    modalBackdrop?.classList.remove('is-open');
    if (!document.getElementById('mobile-drawer')?.classList.contains('is-open')) {
      document.body.classList.remove('is-modal-open');
    }
  }
  document.getElementById('global-modal-close')?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      document.getElementById('mobile-drawer')?.classList.remove('is-open');
      document.body.classList.remove('is-modal-open');
      closeAllPopovers();
    }
  });

  window.openPhotoModal = function (src, caption) {
    openModal(
      `
      <img src="${src}" alt="${escapeHtml(caption)}" style="width:100%;max-height:70vh;object-fit:contain;border-radius:14px;background:var(--hv-bg);" onerror="handleImgError(this)">
      <p style="margin:14px 0 0;font-size:15px;font-weight:600;color:var(--hv-ink);text-align:center;">${escapeHtml(caption)}</p>
    `,
      true
    );
  };

  const STATUS_LABELS = {
    pending: { text: 'Chờ xác nhận', cls: 'status-badge--pending' },
    contacted: { text: 'Đã liên hệ', cls: 'status-badge--contacted' },
    confirmed: { text: 'Đã xác nhận', cls: 'status-badge--confirmed' },
    completed: { text: 'Hoàn tất', cls: 'status-badge--completed' },
    cancelled: { text: 'Đã hủy', cls: 'status-badge--cancelled' }
  };

  function renderStatusBadge(status) {
    const info = STATUS_LABELS[status] || STATUS_LABELS.pending;
    return `<span class="status-badge ${info.cls}">${info.text}</span>`;
  }

  function isValidVnPhone(raw) {
    const cleaned = String(raw || '').replace(/[\s.-]/g, '');
    return /^(\+?84|0)[35789]\d{8}$/.test(cleaned) || /^\d{9,12}$/.test(cleaned);
  }

  window.openAuthModal = function (mode) {
    const isReg = mode === 'register';
    const backend = window.EVANUS_BACKEND;
    const isCloud = backend?.getStatusSummary()?.mode === 'supabase';
    openModal(`
      <h2 class="hv-h2" style="font-size:28px;margin-bottom:6px;">${isReg ? 'Đăng ký tài khoản' : 'Đăng nhập'}</h2>
      <p style="color:var(--hv-muted);font-size:14px;margin-bottom:18px;">
        Lưu điểm đến yêu thích, đồng bộ lịch trình AI và quản lý đặt chỗ du lịch Việt Nam.
        ${isCloud ? '<br><strong style="color:var(--hv-green);">✓ Đang kết nối Supabase Auth</strong>' : ''}
      </p>
      <form id="auth-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        ${isReg ? `<div><label style="font-size:12.5px;font-weight:700;">Họ và tên</label><input required id="auth-name" class="form-control" placeholder="Nguyễn Văn A"></div>` : ''}
        <div><label style="font-size:12.5px;font-weight:700;">Email</label><input required type="email" id="auth-email" class="form-control" placeholder="ban@example.com"></div>
        <div><label style="font-size:12.5px;font-weight:700;">Mật khẩu</label><input required minlength="6" type="password" id="auth-pass" class="form-control" placeholder="••••••••"></div>
        <div id="auth-error-msg" style="display:none;color:#dc2626;font-size:13px;font-weight:600;"></div>
        <button type="submit" id="auth-submit-btn" class="btn-pill-red" style="height:44px;">${isReg ? 'Tạo tài khoản' : 'Đăng nhập'}</button>
      </form>
      <p style="font-size:13px;margin-top:14px;text-align:center;">
        ${isReg ? `Đã có tài khoản? <a href="javascript:void(0)" style="color:var(--hv-red);font-weight:700;" onclick="window.openAuthModal('login')">Đăng nhập</a>` : `Chưa có tài khoản? <a href="javascript:void(0)" style="color:var(--hv-red);font-weight:700;" onclick="window.openAuthModal('register')">Đăng ký ngay</a>`}
      </p>
    `);
    document.getElementById('auth-modal-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = (document.getElementById('auth-email')?.value || '').trim();
      const pass = document.getElementById('auth-pass')?.value || '';
      const name = (document.getElementById('auth-name')?.value || email.split('@')[0] || 'Du khách').trim();
      const btn = document.getElementById('auth-submit-btn');
      const errBox = document.getElementById('auth-error-msg');
      if (errBox) errBox.style.display = 'none';
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Đang xử lý...';
      }
      try {
        const res = isReg
          ? await backend.signUp(name, email, pass)
          : await backend.signIn(email, pass);
        state.user = res.user;
        saveState();
        updateHeaderBadges();
        closeModal();
        showToast(
          res.needsEmailConfirm
            ? `Đã đăng ký ${res.user.email}! Vui lòng kiểm tra email xác nhận.`
            : `Chào mừng ${res.user.name} đến với EVANUS Tourism!`
        );
      } catch (err) {
        if (errBox) {
          errBox.textContent = err.message || 'Không thể đăng nhập. Vui lòng thử lại.';
          errBox.style.display = 'block';
        }
        if (btn) {
          btn.disabled = false;
          btn.textContent = isReg ? 'Tạo tài khoản' : 'Đăng nhập';
        }
      }
    });
  };

  window.openItineraryModal = function (id) {
    const it = DATA.itineraries.find((x) => x.id === id);
    if (!it) return;
    openModal(
      `
      <img src="${it.image}" alt="${escapeHtml(it.title)}" style="width:100%;height:230px;object-fit:cover;border-radius:14px;margin-bottom:16px;" onerror="handleImgError(this)">
      <span class="filter-pill is-active" style="font-size:12px;">${it.duration} · ${it.tabLabel}</span>
      <h2 class="hv-h2" style="font-size:28px;margin:10px 0 6px;">${it.title}</h2>
      <div style="font-size:13.5px;font-weight:700;color:var(--hv-ochre);margin-bottom:12px;">${it.stops}</div>
      <p style="font-size:14.5px;color:var(--hv-muted);margin-bottom:16px;">${it.desc}</p>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:18px;">
        ${it.days.map((d) => `<div class="info-card" style="padding:12px 14px;background:var(--hv-bg);font-size:14px;">${d}</div>`).join('')}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" class="btn-pill-red" onclick="window.openConsultModal('${escapeHtml(it.title)}')">📩 Đặt tour / Giữ chỗ ngay</button>
        <button type="button" class="btn-pill-outline" onclick="window.downloadItineraryGuide('${it.id}')">⬇ Tải cẩm nang lịch trình</button>
        <a href="tel:0924108708" class="btn-pill-outline">📞 Hotline: 0924 108 708</a>
      </div>
    `,
      true
    );
  };

  window.downloadItineraryGuide = function (id) {
    const it = DATA.itineraries.find((x) => x.id === id);
    if (!it) return;
    const text = `EVANUS TOURISM SOLUTION - ${it.title.toUpperCase()}\nThời gian: ${it.duration}\nTuyến điểm: ${it.stops}\n\n${it.desc}\n\nCHI TIẾT TỪNG NGÀY:\n${it.days.join('\n')}\n\nLiên hệ đặt tour: Hotline/Zalo 0924 108 708 · Email: evanustourismsolution@gmail.com`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = it.pdfName.replace('.pdf', '.txt');
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Đã tải xuống lịch trình "${it.title}"!`);
  };

  window.openArticleModal = function (id) {
    const art = DATA.experienceArticles.find((a) => a.id === id);
    if (!art) return;
    openModal(
      `
      <img src="${art.image}" alt="${escapeHtml(art.title)}" style="width:100%;height:240px;object-fit:cover;border-radius:14px;margin-bottom:16px;" onerror="handleImgError(this)">
      <div style="font-size:12px;font-weight:700;color:var(--hv-red);margin-bottom:6px;">📍 ${art.location}</div>
      <h2 class="hv-h2" style="font-size:26px;margin-bottom:12px;">${art.title}</h2>
      <p style="font-family:var(--font-serif);font-size:16px;color:var(--hv-ink);margin-bottom:12px;">${art.excerpt}</p>
      <p style="font-size:15px;color:var(--hv-muted);">${art.content}</p>
    `,
      true
    );
  };

  function showBookingReceiptModal(summary) {
    const bank = window.EVANUS_CONFIG?.bankTransfer || {};
    const zaloPhone = (DATA.contact?.zalo || '0924108708').replace(/\s+/g, '');
    const copyText = [
      `[EVANUS] Xác nhận ${summary.isLead ? 'yêu cầu tư vấn' : 'đặt dịch vụ'} ${summary.code}`,
      `Dịch vụ / Điểm đến: ${summary.title}`,
      summary.price ? `Giá tham khảo: ${summary.price}` : '',
      `Ngày dự kiến: ${summary.date || 'Chưa chốt'} · Số khách: ${summary.guests}`,
      `Khách hàng: ${summary.name} · SĐT: ${summary.phone}`,
      summary.paymentMethod ? `Thanh toán: ${summary.paymentMethod}` : '',
      summary.notes ? `Ghi chú: ${summary.notes}` : ''
    ].filter(Boolean).join('\n');

    window._lastOrderSummaryText = copyText;

    openModal(`
      <div style="text-align:center;margin-bottom:14px;">
        <div style="width:52px;height:52px;border-radius:50%;background:rgba(16,185,129,0.14);color:#047857;display:inline-flex;align-items:center;justify-content:center;font-size:24px;margin-bottom:8px;">✓</div>
        <h2 class="hv-h2" style="font-size:24px;margin-bottom:4px;">${summary.isLead ? 'Đã gửi yêu cầu tư vấn!' : 'Đặt giữ chỗ thành công!'}</h2>
        <div style="font-size:13px;color:var(--hv-muted);">Mã xác nhận: <strong style="color:var(--hv-red);font-size:15px;">${escapeHtml(summary.code)}</strong></div>
      </div>

      <div class="receipt-box">
        <div class="receipt-row"><span>Dịch vụ / Tuyến</span><strong>${escapeHtml(summary.title)}</strong></div>
        ${summary.price ? `<div class="receipt-row"><span>Chi phí dự kiến</span><strong style="color:var(--hv-red);">${escapeHtml(summary.price)}</strong></div>` : ''}
        <div class="receipt-row"><span>Khách hàng</span><strong>${escapeHtml(summary.name)}</strong></div>
        <div class="receipt-row"><span>Số điện thoại</span><strong>${escapeHtml(summary.phone)}</strong></div>
        ${summary.email ? `<div class="receipt-row"><span>Email</span><strong>${escapeHtml(summary.email)}</strong></div>` : ''}
        <div class="receipt-row"><span>Ngày đi · Số khách</span><strong>${escapeHtml(summary.date || 'Chưa chốt')} · ${escapeHtml(summary.guests)} khách</strong></div>
        ${summary.paymentMethod ? `<div class="receipt-row"><span>Thanh toán</span><strong>${escapeHtml(summary.paymentMethod)}</strong></div>` : ''}
        <div class="receipt-row">
          <span>Trạng thái lưu</span>
          <strong>${summary.syncedCloud ? `✓ Đã đồng bộ (${escapeHtml(summary.channels.join(', '))})` : 'Đã lưu tạm trên máy · Gửi Zalo để chốt ngay'}</strong>
        </div>
      </div>

      ${
        summary.paymentMethod === 'Chuyển khoản ngân hàng' && bank.accountNo
          ? `<div class="info-card" style="background:var(--hv-sand);padding:12px 14px;margin-bottom:14px;font-size:13px;">
               <strong>Thông tin chuyển khoản:</strong><br>
               Ngân hàng: ${escapeHtml(bank.bankName)} · STK: <strong>${escapeHtml(bank.accountNo)}</strong><br>
               Chủ TK: ${escapeHtml(bank.accountName)} · Nội dung: <strong>${escapeHtml(summary.code)}</strong>
             </div>`
          : `<p style="font-size:13px;color:var(--hv-muted);margin:0 0 14px;">Nhân viên EVANUS sẽ liên hệ qua SĐT <strong>${escapeHtml(summary.phone)}</strong> hoặc Zalo <strong>0924 108 708</strong> để xác nhận lịch trình &amp; gửi hướng dẫn thanh toán.</p>`
      }

      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <a href="https://zalo.me/${zaloPhone}" target="_blank" rel="noopener noreferrer" class="btn-pill-red" style="flex:1;" onclick="navigator.clipboard?.writeText(window._lastOrderSummaryText || '')">💬 Gửi nhanh qua Zalo (đã chép mã)</a>
        <button type="button" class="btn-pill-outline" onclick="navigator.clipboard?.writeText(window._lastOrderSummaryText || ''); window.showToast('Đã sao chép thông tin đơn!');">📋 Chép thông tin</button>
      </div>
    `);
  }

  window.openConsultModal = function (destName) {
    const label = destName || 'Tour thiết kế riêng EVANUS';
    openModal(`
      <h2 class="hv-h2" style="font-size:25px;margin-bottom:6px;">Đặt tour / Tư vấn lịch trình</h2>
      <p style="color:var(--hv-muted);font-size:14px;margin-bottom:16px;">Tuyến quan tâm: <strong>${escapeHtml(label)}</strong></p>
      <form id="consult-lead-form" style="display:flex;flex-direction:column;gap:12px;">
        <div><label style="font-size:12.5px;font-weight:700;">Họ và tên *</label><input required class="form-control" id="lead-name" value="${state.user ? escapeHtml(state.user.name) : ''}" placeholder="Nguyễn Minh Anh"></div>
        <div><label style="font-size:12.5px;font-weight:700;">Số điện thoại (Zalo) *</label><input required type="tel" class="form-control" id="lead-phone" placeholder="09xx xxx xxx"></div>
        <div class="two-col-grid" style="gap:10px;">
          <div><label style="font-size:12.5px;font-weight:700;">Ngày khởi hành dự kiến</label><input type="date" class="form-control" id="lead-date" value="2026-12-15"></div>
          <div><label style="font-size:12.5px;font-weight:700;">Số lượng khách</label><input type="number" min="1" class="form-control" id="lead-guests" value="2"></div>
        </div>
        <div><label style="font-size:12.5px;font-weight:700;">Email</label><input type="email" class="form-control" id="lead-email" value="${state.user ? escapeHtml(state.user.email) : ''}" placeholder="email@example.com"></div>
        <div><label style="font-size:12.5px;font-weight:700;">Yêu cầu riêng</label><textarea class="form-control" id="lead-notes" rows="2" style="height:auto;padding:10px 14px;" placeholder="Khách sạn, điểm đón, trẻ em đi cùng..."></textarea></div>
        <div id="lead-err" style="display:none;color:#dc2626;font-size:13px;font-weight:600;"></div>
        <button type="submit" id="lead-submit-btn" class="btn-pill-red" style="height:44px;">Gửi yêu cầu tư vấn</button>
      </form>
    `);

    document.getElementById('consult-lead-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (document.getElementById('lead-name')?.value || '').trim();
      const phone = (document.getElementById('lead-phone')?.value || '').trim();
      const email = (document.getElementById('lead-email')?.value || '').trim();
      const date = document.getElementById('lead-date')?.value || '';
      const guests = document.getElementById('lead-guests')?.value || '2';
      const notes = (document.getElementById('lead-notes')?.value || '').trim();
      const errEl = document.getElementById('lead-err');

      if (!isValidVnPhone(phone)) {
        if (errEl) {
          errEl.textContent = 'Vui lòng nhập số điện thoại hợp lệ (9–12 chữ số).';
          errEl.style.display = 'block';
        }
        return;
      }
      if (errEl) errEl.style.display = 'none';

      const btn = document.getElementById('lead-submit-btn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Đang gửi yêu cầu...';
      }

      const res = await window.EVANUS_BACKEND.createLead({
        destination: label,
        customerName: name,
        customerPhone: phone,
        customerEmail: email,
        date,
        guests,
        notes
      });

      showToast(`Đã gửi yêu cầu tư vấn ${res.code}!`);
      showBookingReceiptModal({
        isLead: true,
        code: res.code,
        title: label,
        name,
        phone,
        email,
        date,
        guests,
        notes,
        syncedCloud: res.syncedCloud,
        channels: res.channels
      });
    });
  };

  window.openBookingConfirm = function (catId, idx) {
    const cat = DATA.bookingCategories.find((b) => b.id === catId);
    const item = cat?.items[idx];
    if (!item) return;
    const dateVal = document.getElementById('book-date')?.value || '2026-12-10';
    const guestsVal = document.getElementById('book-guests')?.value || '2';

    openModal(`
      <h2 class="hv-h2" style="font-size:26px;margin-bottom:6px;">Xác nhận đặt dịch vụ</h2>
      <p style="color:var(--hv-muted);font-size:14px;margin-bottom:16px;">${item.name} · <strong>${item.price}</strong></p>
      <form id="confirm-book-form" style="display:flex;flex-direction:column;gap:12px;">
        <div><label style="font-size:12.5px;font-weight:700;">Họ tên hành khách / khách lưu trú *</label><input required class="form-control" id="bk-name" value="${state.user ? escapeHtml(state.user.name) : ''}" placeholder="Nguyễn Minh Anh"></div>
        <div><label style="font-size:12.5px;font-weight:700;">Số điện thoại liên hệ (Zalo) *</label><input required type="tel" class="form-control" id="bk-phone" placeholder="09xx xxx xxx"></div>
        <div><label style="font-size:12.5px;font-weight:700;">Email nhận vé điện tử *</label><input required type="email" class="form-control" id="bk-email" value="${state.user ? escapeHtml(state.user.email) : ''}" placeholder="email@example.com"></div>
        <div>
          <label style="font-size:12.5px;font-weight:700;">Phương thức thanh toán</label>
          <select id="bk-payment" class="form-control">
            <option value="Chuyển khoản ngân hàng">Chuyển khoản ngân hàng (VietQR)</option>
            <option value="VNPAY">VNPAY</option>
            <option value="Thẻ VISA / MasterCard">Thẻ VISA / MasterCard</option>
            <option value="Thanh toán tại văn phòng EVANUS">Thanh toán tại văn phòng EVANUS</option>
          </select>
        </div>
        <div><label style="font-size:12.5px;font-weight:700;">Ghi chú thêm</label><input class="form-control" id="bk-notes" placeholder="Giờ bay mong muốn, yêu cầu phòng..."></div>
        <div style="font-size:13px;background:var(--hv-bg);padding:10px 12px;border-radius:10px;">
          Ngày: <strong>${dateVal}</strong> · Số khách: <strong>${guestsVal}</strong>
        </div>
        <div id="bk-err" style="display:none;color:#dc2626;font-size:13px;font-weight:600;"></div>
        <button type="submit" id="bk-submit-btn" class="btn-pill-red" style="height:44px;">Xác nhận đặt ngay</button>
      </form>
    `);

    document.getElementById('confirm-book-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (document.getElementById('bk-name')?.value || '').trim();
      const phone = (document.getElementById('bk-phone')?.value || '').trim();
      const email = (document.getElementById('bk-email')?.value || '').trim();
      const paymentMethod = document.getElementById('bk-payment')?.value || 'Chuyển khoản ngân hàng';
      const notes = (document.getElementById('bk-notes')?.value || '').trim();
      const errEl = document.getElementById('bk-err');

      if (!isValidVnPhone(phone)) {
        if (errEl) {
          errEl.textContent = 'Vui lòng nhập số điện thoại hợp lệ (9–12 chữ số).';
          errEl.style.display = 'block';
        }
        return;
      }
      if (errEl) errEl.style.display = 'none';

      const btn = document.getElementById('bk-submit-btn');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Đang lưu đơn hàng...';
      }

      const code = 'EV' + Math.floor(100000 + Math.random() * 900000);
      const delivery = await window.EVANUS_BACKEND.createBooking({
        code,
        category: catId,
        itemName: item.name,
        price: item.price,
        date: dateVal,
        guests: guestsVal,
        customerName: name,
        customerPhone: phone,
        customerEmail: email,
        paymentMethod,
        notes
      });

      state.bookings.unshift({
        code,
        itemName: item.name,
        price: item.price,
        date: dateVal,
        guests: guestsVal,
        customerPhone: phone,
        paymentMethod,
        status: 'pending'
      });
      saveState();
      showToast(`Đặt thành công! Mã xác nhận của bạn: ${code}`);
      renderBookingHub(new URLSearchParams(`tab=${catId}`));
      showBookingReceiptModal({
        isLead: false,
        code,
        title: item.name,
        price: item.price,
        name,
        phone,
        email,
        date: dateVal,
        guests: guestsVal,
        paymentMethod,
        notes,
        syncedCloud: delivery.syncedCloud,
        channels: delivery.channels
      });
    });
  };

  // Floating Contact Buttons & Back-to-top
  function initFloatingWidgets() {
    const c = DATA.contact || {};
    const phoneEl = document.getElementById('contact-phone-link');
    const phoneTip = document.getElementById('contact-phone-tooltip');
    const zaloEl = document.getElementById('contact-zalo-link');
    const fbEl = document.getElementById('contact-fb-link');
    const igEl = document.getElementById('contact-ig-link');

    if (phoneEl && c.phone) phoneEl.href = `tel:${c.phone.replace(/\s+/g, '')}`;
    if (phoneTip && c.phoneDisplay) phoneTip.textContent = `Gọi ngay: ${c.phoneDisplay}`;
    if (zaloEl && c.zalo) zaloEl.href = `https://zalo.me/${c.zalo.replace(/\s+/g, '')}`;
    if (fbEl && c.facebook) {
      fbEl.href = c.facebook;
      document.querySelectorAll('.social-circle[aria-label="Facebook"]').forEach((el) => {
        el.href = c.facebook;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      });
    }
    if (igEl && c.instagram) {
      igEl.href = c.instagram;
      document.querySelectorAll('.social-circle[aria-label="Instagram"]').forEach((el) => {
        el.href = c.instagram;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      });
    }

    const topBtn = document.getElementById('btn-back-to-top');

    window.addEventListener('scroll', () => {
      if (!topBtn) return;
      topBtn.classList.toggle('is-visible', window.scrollY > 360);
    }, { passive: true });
    topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ========================================================================
  // ADMIN ORDER & LEAD MANAGEMENT (#/quan-tri)
  // ========================================================================
  async function renderAdminPage() {
    const app = document.getElementById('app');
    const cfg = window.EVANUS_CONFIG || {};
    const expectedPin = String(cfg.adminPin || '2026');
    const isUnlocked = sessionStorage.getItem('evanus_admin_unlocked') === expectedPin;

    if (!isUnlocked) {
      app.innerHTML = `
        <div class="container">
          <nav class="breadcrumb"><a href="#/">🏠 Trang chủ</a> / <span class="current">Quản trị đơn hàng</span></nav>
          <div class="hv-section" style="padding-top:16px;max-width:480px;margin:0 auto;">
            <div class="booking-panel">
              <h1 class="hv-h1" style="font-size:28px;margin-bottom:8px;">🔐 Đăng nhập Quản trị</h1>
              <p style="font-size:14px;color:var(--hv-muted);margin-bottom:16px;">Nhập mã PIN quản trị (cấu hình trong <code>js/config.js</code>) để xem và xử lý đơn đặt tour.</p>
              <form id="admin-pin-form" style="display:flex;flex-direction:column;gap:12px;">
                <input type="password" inputmode="numeric" required id="admin-pin-input" class="form-control" placeholder="Nhập mã PIN...">
                <div id="admin-pin-err" style="display:none;color:#dc2626;font-size:13px;font-weight:600;">Mã PIN chưa đúng.</div>
                <button type="submit" class="btn-pill-red" style="height:44px;">Mở bảng quản trị</button>
              </form>
            </div>
          </div>
        </div>
      `;
      document.getElementById('admin-pin-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = (document.getElementById('admin-pin-input')?.value || '').trim();
        if (val === expectedPin) {
          sessionStorage.setItem('evanus_admin_unlocked', expectedPin);
          renderAdminPage();
        } else {
          const err = document.getElementById('admin-pin-err');
          if (err) err.style.display = 'block';
        }
      });
      return;
    }

    const backend = window.EVANUS_BACKEND;
    const statusSummary = backend.getStatusSummary();
    app.innerHTML = `
      <div class="container">
        <nav class="breadcrumb"><a href="#/">🏠 Trang chủ</a> / <span class="current">Quản trị đơn hàng</span></nav>
        <div class="hv-section" style="padding-top:12px;">
          <div class="admin-toolbar">
            <div>
              <h1 class="hv-h1" style="margin-bottom:4px;">Quản trị Đơn hàng &amp; Tư vấn</h1>
              <div style="font-size:13.5px;color:var(--hv-muted);">
                Trạng thái Database:
                <strong style="color:${statusSummary.isCloudConnected ? 'var(--hv-green)' : 'var(--hv-red)'};">
                  ${escapeHtml(statusSummary.labels.join(' + '))}
                </strong>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button type="button" class="btn-pill-red" id="admin-export-csv">📥 Xuất CSV (Excel)</button>
              <button type="button" class="btn-pill-outline" id="admin-lock-btn">🔒 Khóa lại</button>
            </div>
          </div>

          <div id="admin-stats-box" class="admin-stats-grid"></div>

          <div class="booking-panel">
            <div class="tabs-bar">
              <button type="button" class="tab-btn is-active" data-admin-tab="bookings">Đơn đặt dịch vụ (<span id="cnt-bookings">0</span>)</button>
              <button type="button" class="tab-btn" data-admin-tab="leads">Yêu cầu tư vấn (<span id="cnt-leads">0</span>)</button>
            </div>
            <div id="admin-list-wrap">Đang tải dữ liệu...</div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('admin-lock-btn')?.addEventListener('click', () => {
      sessionStorage.removeItem('evanus_admin_unlocked');
      renderAdminPage();
    });

    let activeTab = 'bookings';
    let bookings = await backend.fetchBookings();
    let leads = await backend.fetchLeads();

    function formatTime(iso) {
      if (!iso) return '';
      try {
        return new Date(iso).toLocaleString('vi-VN');
      } catch {
        return iso;
      }
    }

    function renderAdminContent() {
      const cntB = document.getElementById('cnt-bookings');
      const cntL = document.getElementById('cnt-leads');
      if (cntB) cntB.textContent = String(bookings.length);
      if (cntL) cntL.textContent = String(leads.length);

      const all = [...bookings, ...leads];
      const pendingCnt = all.filter((x) => (x.status || 'pending') === 'pending').length;
      const confirmedCnt = all.filter((x) => x.status === 'confirmed').length;
      const doneCnt = all.filter((x) => x.status === 'completed').length;

      const statsBox = document.getElementById('admin-stats-box');
      if (statsBox) {
        statsBox.innerHTML = `
          <div class="admin-stat-card"><div class="admin-stat-num">${all.length}</div><div class="admin-stat-label">Tổng yêu cầu</div></div>
          <div class="admin-stat-card"><div class="admin-stat-num">${pendingCnt}</div><div class="admin-stat-label">Chờ xác nhận</div></div>
          <div class="admin-stat-card"><div class="admin-stat-num">${confirmedCnt}</div><div class="admin-stat-label">Đã xác nhận</div></div>
          <div class="admin-stat-card"><div class="admin-stat-num">${doneCnt}</div><div class="admin-stat-label">Hoàn tất</div></div>
        `;
      }

      const listWrap = document.getElementById('admin-list-wrap');
      if (!listWrap) return;
      const rows = activeTab === 'bookings' ? bookings : leads;
      if (!rows.length) {
        listWrap.innerHTML = `<div style="text-align:center;padding:24px;color:var(--hv-muted);">Chưa có dữ liệu trong mục này.</div>`;
        return;
      }

      listWrap.innerHTML = rows
        .map((r) => {
          const title = activeTab === 'bookings' ? r.item_name : r.destination;
          return `
            <div class="admin-order-card">
              <div class="admin-order-meta">
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px;">
                  <strong style="color:var(--hv-red);">${escapeHtml(r.code)}</strong>
                  ${renderStatusBadge(r.status || 'pending')}
                  <span style="font-size:12px;color:var(--hv-muted);">${escapeHtml(formatTime(r.created_at))}</span>
                </div>
                <div style="font-weight:700;font-size:15.5px;margin-bottom:4px;">${escapeHtml(title)} ${r.price ? `· <span style="color:var(--hv-red);">${escapeHtml(r.price)}</span>` : ''}</div>
                <div style="font-size:13.5px;color:var(--hv-ink);">
                  Khách: <strong>${escapeHtml(r.customer_name)}</strong> · SĐT: <a href="tel:${escapeHtml(r.customer_phone)}" style="color:var(--hv-red);font-weight:700;">${escapeHtml(r.customer_phone)}</a>
                  ${r.customer_email ? ` · ${escapeHtml(r.customer_email)}` : ''}
                </div>
                <div style="font-size:13px;color:var(--hv-muted);margin-top:4px;">
                  Ngày đi: ${escapeHtml(r.travel_date || 'Chưa chốt')} · Số khách: ${escapeHtml(r.guests)}
                  ${r.payment_method ? ` · TT: ${escapeHtml(r.payment_method)}` : ''}
                  ${r.notes ? `<br>Ghi chú: ${escapeHtml(r.notes)}` : ''}
                </div>
              </div>
              <div class="admin-order-controls">
                <select class="admin-status-select" data-order-code="${escapeHtml(r.code)}">
                  ${Object.entries(STATUS_LABELS)
                    .map(([k, v]) => `<option value="${k}" ${(r.status || 'pending') === k ? 'selected' : ''}>${v.text}</option>`)
                    .join('')}
                </select>
              </div>
            </div>
          `;
        })
        .join('');

      listWrap.querySelectorAll('[data-order-code]').forEach((sel) => {
        sel.addEventListener('change', async () => {
          const code = sel.dataset.orderCode;
          const nextStatus = sel.value;
          if (activeTab === 'bookings') {
            bookings = await backend.updateBookingStatus(code, nextStatus);
          } else {
            leads = await backend.updateLeadStatus(code, nextStatus);
          }
          renderAdminContent();
          showToast(`Đã cập nhật trạng thái ${code}`);
        });
      });
    }

    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.adminTab;
        document.querySelectorAll('[data-admin-tab]').forEach((b) => b.classList.toggle('is-active', b.dataset.adminTab === activeTab));
        renderAdminContent();
      });
    });

    document.getElementById('admin-export-csv')?.addEventListener('click', () => {
      const rows = activeTab === 'bookings' ? bookings : leads;
      if (!rows.length) {
        showToast('Chưa có dữ liệu để xuất.');
        return;
      }
      const cols = activeTab === 'bookings'
        ? [
            { key: 'code', label: 'Mã đơn' },
            { key: 'item_name', label: 'Dịch vụ' },
            { key: 'price', label: 'Giá' },
            { key: 'customer_name', label: 'Khách hàng' },
            { key: 'customer_phone', label: 'Số điện thoại' },
            { key: 'customer_email', label: 'Email' },
            { key: 'travel_date', label: 'Ngày đi' },
            { key: 'guests', label: 'Số khách' },
            { key: 'payment_method', label: 'Thanh toán' },
            { key: 'notes', label: 'Ghi chú' },
            { key: 'status', label: 'Trạng thái' },
            { key: 'created_at', label: 'Thời gian tạo' }
          ]
        : [
            { key: 'code', label: 'Mã tư vấn' },
            { key: 'destination', label: 'Điểm đến / Tour' },
            { key: 'customer_name', label: 'Khách hàng' },
            { key: 'customer_phone', label: 'Số điện thoại' },
            { key: 'customer_email', label: 'Email' },
            { key: 'travel_date', label: 'Ngày đi' },
            { key: 'guests', label: 'Số khách' },
            { key: 'notes', label: 'Ghi chú' },
            { key: 'status', label: 'Trạng thái' },
            { key: 'created_at', label: 'Thời gian tạo' }
          ];
      backend.downloadCsv(`evanus-${activeTab}-${new Date().toISOString().slice(0, 10)}.csv`, rows, cols);
      showToast('Đã tải xuống file CSV!');
    });

    renderAdminContent();
  }

  // ========================================================================
  // CLIENT-SIDE HASH ROUTER
  // ========================================================================
  function route() {
    document.getElementById('mobile-drawer')?.classList.remove('is-open');
    closeModal();
    document.body.classList.remove('is-modal-open');

    const rawHash = location.hash || '#/';
    const clean = rawHash.replace(/^#/, '');
    const [pathPart, queryPart] = clean.split('?');
    const path = pathPart || '/';
    const params = new URLSearchParams(queryPart || '');

    window.scrollTo({ top: 0, behavior: 'instant' });

    if (path === '/' || path === '') {
      renderHome();
    } else if (path === '/diem-den') {
      renderDestinationsHub(params);
    } else if (path.startsWith('/diem-den/')) {
      const slug = path.replace('/diem-den/', '');
      renderDestinationDetail(slug);
    } else if (path === '/trai-nghiem') {
      renderExperiencesArchive(params);
    } else if (path === '/tim-kiem') {
      renderSearchPage(params);
    } else if (path === '/ke-hoach') {
      renderPlanYourTrip();
    } else if (path === '/ai-planner') {
      renderAiPlanner();
    } else if (path === '/lich-trinh') {
      renderItinerariesPage();
    } else if (path === '/uu-dai') {
      renderOffersPage(params);
    } else if (path === '/dat-chuyen-di') {
      renderBookingHub(params);
    } else if (path === '/yeu-thich') {
      renderFavoritesPage();
    } else if (path === '/quan-tri') {
      renderAdminPage();
    } else {
      renderInfoPage('Thông tin Chính thức · EVANUS Tourism');
    }
  }
  window.route = route;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Boot
  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initFloatingWidgets();
    route();
  });
})();
