# TOPIK mỗi ngày

[Học ngay](https://dotrongthuy833.github.io/topik-moi-ngay/) · [Cá nhân hóa](https://dotrongthuy833.github.io/topik-moi-ngay/#/settings) · [Sao lưu](https://dotrongthuy833.github.io/topik-moi-ngay/#/notebook/backup)

Trang tự học tiếng Hàn chạy trực tiếp trong trình duyệt. Bài học, đề và âm thanh nằm trong kho này. Điểm, ghi chú, bài viết và lịch ôn được lưu trong trình duyệt riêng của người học. **Không tải bản sao tiến độ JSON hoặc khóa API lên kho công khai.**

## Sử dụng

- Chọn mục tiêu và thời gian học trong **Cá nhân hóa**. Dùng **Học tiếp** để vào nhóm đang ưu tiên.
- Trong **Thi thử**, chọn Đọc, Nghe hoặc Viết. Bài luận có gợi ý theo quy tắc và thang tự chấm. Phần **Ôn cuối ngày** và **Sổ câu sai** dùng lịch sử học trên thiết bị này.
- Trên iPhone hoặc iPad, mở bằng Safari, chọn **Chia sẻ → Thêm vào Màn hình chính**. Mở ứng dụng qua biểu tượng, tải gói gọn hoặc toàn bộ trong **Cá nhân hóa**.
- Dùng **Sổ học → Sao lưu** để xuất dữ liệu trước khi đổi máy hoặc trình duyệt. Nhập bản mới nhất trên máy tiếp theo. Các tệp tiến độ khác nhau không tự động gộp.

## Quản lý

Các tệp tĩnh nằm ngay tại gốc nhánh `main`. Không cần máy chủ chạy mã hay khóa dịch vụ. Sau khi chỉnh sửa trang, hãy tạo lại `offline-list.js` và `local-pages.js` bằng `node scripts/build-offline.cjs` trong gói mã nguồn đầy đủ. Đưa nội dung thư mục `dist/` của gói đó lên gốc kho này và giữ `.nojekyll`. Xem mục **Tài liệu** trong ứng dụng và các tệp giấy phép ở `vendor/pdfjs/` để biết thông tin nguồn.
