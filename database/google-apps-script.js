/**
 * ============================================================================
 * EVANUS Tourism Solution — Google Apps Script (Google Sheets Database + Email)
 * Cách dùng:
 * 1. Tạo 1 Google Sheet mới trên Google Drive.
 * 2. Vào menu Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa code mặc định, dán toàn bộ file này vào và Lưu.
 * 4. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment)
 *    - Loại: Ứng dụng web (Web app)
 *    - Thực thi dưới dạng: Tôi (Me)
 *    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
 * 5. Copy URL Web App dán vào js/config.js -> googleSheetWebhookUrl
 * ============================================================================
 */

var NOTIFY_EMAIL = 'evanustourismsolution@gmail.com';

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || '{}');
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var isLead = data.type === 'lead';
    var sheetName = isLead ? 'TuVan' : 'DonDat';
    var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);

    if (sheet.getLastRow() === 0) {
      if (isLead) {
        sheet.appendRow([
          'Thời gian', 'Mã yêu cầu', 'Điểm đến / Tour', 'Họ tên',
          'Số điện thoại', 'Email', 'Ngày dự kiến', 'Số khách', 'Ghi chú', 'Trạng thái'
        ]);
      } else {
        sheet.appendRow([
          'Thời gian', 'Mã đơn', 'Loại', 'Dịch vụ', 'Giá', 'Ngày đi',
          'Số khách', 'Họ tên', 'Số điện thoại', 'Email', 'Thanh toán', 'Ghi chú', 'Trạng thái'
        ]);
      }
    }

    var vnTime = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd HH:mm:ss');

    if (isLead) {
      sheet.appendRow([
        vnTime, data.code || '', data.destination || '', data.customer_name || '',
        data.customer_phone || '', data.customer_email || '', data.travel_date || '',
        data.guests || '', data.notes || '', 'Chờ xác nhận'
      ]);
    } else {
      sheet.appendRow([
        vnTime, data.code || '', data.category || '', data.item_name || '', data.price || '',
        data.travel_date || '', data.guests || '', data.customer_name || '',
        data.customer_phone || '', data.customer_email || '', data.payment_method || '',
        data.notes || '', 'Chờ xác nhận'
      ]);
    }

    // Gửi email thông báo ngay cho EVANUS
    if (NOTIFY_EMAIL) {
      var subject = isLead
        ? '[EVANUS] Yêu cầu tư vấn mới: ' + (data.code || '') + ' - ' + (data.customer_name || '')
        : '[EVANUS] Đơn đặt mới: ' + (data.code || '') + ' - ' + (data.customer_name || '');
      var body = [
        'Thời gian: ' + vnTime,
        'Mã: ' + (data.code || ''),
        isLead ? ('Điểm đến / Tour: ' + (data.destination || '')) : ('Dịch vụ: ' + (data.item_name || '') + ' (' + (data.price || '') + ')'),
        'Khách hàng: ' + (data.customer_name || ''),
        'Số điện thoại: ' + (data.customer_phone || ''),
        'Email: ' + (data.customer_email || ''),
        'Ngày đi: ' + (data.travel_date || 'Chưa chốt'),
        'Số khách: ' + (data.guests || ''),
        isLead ? '' : ('Thanh toán: ' + (data.payment_method || '')),
        'Ghi chú: ' + (data.notes || 'Không có')
      ].filter(Boolean).join('\n');

      MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, code: data.code }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
