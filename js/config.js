/* ==========================================================================
   EVANUS Backend & Database Configuration
   Cấu hình kết nối Database thật cho website tĩnh (GitHub Pages).
   Xem hướng dẫn chi tiết trong file: HUONG-DAN-DATABASE.md
   ========================================================================== */

window.EVANUS_CONFIG = {
  // CÁCH 1 (Khuyên dùng - CSDL PostgreSQL + Đăng nhập + Quản trị đa thiết bị):
  // Tạo project miễn phí tại https://supabase.com -> Settings -> API -> dán URL & anon key vào đây
  supabase: {
    url: '',     // Ví dụ: 'https://xyzcompany.supabase.co'
    anonKey: ''  // Ví dụ: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
  },

  // CÁCH 2 (Siêu nhanh 3 phút - Dùng Google Sheets làm Database + tự gửi Email):
  // Dán URL Web App sau khi triển khai file database/google-apps-script.js
  googleSheetWebhookUrl: '',

  // CÁCH 3 (Tùy chọn - Nhận thông báo trực tiếp qua Email miễn phí bằng FormSubmit):
  // Đặt enabled: true để gửi bản sao đơn đặt tour/tư vấn về email bên dưới
  // (Lần gửi đầu tiên FormSubmit sẽ gửi 1 email xác nhận vào hộp thư để kích hoạt)
  formSubmit: {
    enabled: false,
    email: 'evanustourismsolution@gmail.com'
  },

  // Thông tin chuyển khoản hiển thị khi khách chọn "Chuyển khoản ngân hàng"
  // Để trống accountNo nếu muốn nhân viên gửi QR trực tiếp qua Zalo/Email khi xác nhận
  bankTransfer: {
    bankName: '',
    accountNo: '',
    accountName: 'CONG TY TNHH GIAI PHAP DU LICH EVANUS'
  },

  // Mã PIN truy cập trang Quản trị đơn hàng (#/quan-tri)
  // Hãy đổi mã PIN này trước khi đưa website vào vận hành chính thức
  adminPin: '2026'
};
