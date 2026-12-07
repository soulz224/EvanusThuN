# Hướng dẫn Kết nối Database & Nhận Đơn Đặt Tour cho EVANUS

Website của bạn đang chạy dạng web tĩnh trên GitHub Pages (`soulz224.github.io`). Toàn bộ mã nguồn đã được tích hợp sẵn tầng kết nối trong `js/config.js` và `js/backend.js`. Bạn chỉ cần chọn **1 trong 2 cách miễn phí** bên dưới để lưu đơn hàng thật và nhận thông báo ngay khi khách đặt tour.

---

## Cách 1: Dùng Google Sheets làm Database + Tự gửi Email (Nhanh nhất — 3 phút)

Phù hợp nếu bạn muốn xem toàn bộ đơn đặt tour ngay trên file **Google Sheets (Excel online)** và nhận **Email thông báo** mỗi khi có khách đặt.

1. Tạo một file **Google Sheets** mới trên Google Drive của bạn (ví dụ đặt tên `EVANUS - Quan Ly Don Tour`).
2. Trên thanh menu của Google Sheets, chọn **Tiện ích mở rộng (Extensions)** → **Apps Script**.
3. Xóa hết code mẫu đang có, copy toàn bộ nội dung file `database/google-apps-script.js` dán vào và nhấn **Lưu (Ctrl + S)**.
4. Bấm **Triển khai (Deploy)** → **Tùy chọn triển khai mới (New deployment)**:
   - Chọn biểu tượng bánh răng → **Ứng dụng web (Web app)**.
   - **Thực thi dưới dạng (Execute as)**: `Tôi (Me)`.
   - **Ai có quyền truy cập (Who has access)**: `Bất kỳ ai (Anyone)`.
   - Bấm **Triển khai** và cấp quyền cho Google Sheet + MailApp.
5. Copy đường dẫn **URL ứng dụng web** (có dạng `https://script.google.com/macros/s/.../exec`).
6. Mở file `js/config.js`, dán URL vừa copy vào dòng:
   ```js
   googleSheetWebhookUrl: 'https://script.google.com/macros/s/.../exec',
   ```
7. Lưu lại và push lên GitHub. Từ lúc này mỗi đơn khách đặt sẽ tự động ghi vào 2 sheet `DonDat` / `TuVan` và gửi email về `evanustourismsolution@gmail.com`.

---

## Cách 2: Dùng Supabase PostgreSQL (Chuyên nghiệp — có Database, Đăng nhập thật & Quản trị đồng bộ)

Phù hợp nếu bạn muốn có cơ sở dữ liệu PostgreSQL thật, khách đăng ký/đăng nhập tài khoản thật và trang **Quản trị đơn hàng (`#/quan-tri`)** đồng bộ dữ liệu trên mọi thiết bị.

1. Tạo tài khoản miễn phí tại [https://supabase.com](https://supabase.com) và tạo một Project mới (chọn Region gần Việt Nam như `Singapore`).
2. Vào **SQL Editor** → **New Query**, copy toàn bộ nội dung file `database/supabase-schema.sql` và bấm **Run** để tạo bảng `bookings` và `consultation_leads`.
3. Để xem/duyệt đơn trong `#/quan-tri`, vào **Authentication** → **Users** → **Add user** để tạo tài khoản admin với email `evanustourismsolution@gmail.com` (sau đó đăng nhập tài khoản này trên web trước khi mở `#/quan-tri`).
4. Vào **Project Settings** → **API**, copy **Project URL** và **anon public key** dán vào `js/config.js`:
   ```js
   supabase: {
     url: 'https://xxxx.supabase.co',
     anonKey: 'eyJhbGciOi...'
   },
   ```
5. Nhớ đổi `adminPin` trong `js/config.js` trước khi công bố chính thức.

---

## Cách 3: Bật thêm thông báo nhanh qua Email (FormSubmit)

Nếu chưa kịp cài Cách 1 hoặc Cách 2, bạn có thể mở `js/config.js` và đổi:
```js
formSubmit: {
  enabled: true,
  email: 'evanustourismsolution@gmail.com'
}
```
Khi có đơn gửi thử đầu tiên, FormSubmit sẽ gửi một email vào `evanustourismsolution@gmail.com` để bạn bấm **Activate Form**, từ các đơn sau sẽ tự động gửi chi tiết đơn về hộp thư.

---

## Trang Quản trị đơn hàng nội bộ

- Truy cập đường dẫn `#/quan-tri` trên trình duyệt (hoặc bấm link **Quản trị đơn hàng** ở cuối chân trang).
- Mã PIN mặc định trong `js/config.js` là `2026` (hãy đổi lại theo ý bạn).
- Tại đây bạn có thể xem danh sách **Đơn đặt dịch vụ** & **Yêu cầu tư vấn**, đổi trạng thái xử lý (*Chờ xác nhận → Đã liên hệ → Đã xác nhận → Hoàn tất / Đã hủy*) và **Xuất file CSV (mở bằng Excel)**.
