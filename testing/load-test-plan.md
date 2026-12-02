# LOAD TEST PLAN – ZEROCHAPTER

## 1. Thông tin chung

- Dự án: ZeroChapter – Nền tảng đọc truyện trực tuyến
- Sprint: Sprint 0
- Người thực hiện: TV7
- Nhiệm vụ: Chuẩn bị kế hoạch kiểm thử chịu tải.

## 2. Mục đích

Đánh giá khả năng hoạt động của hệ thống khi có nhiều người dùng truy cập cùng lúc, xác định các vấn đề về tốc độ phản hồi và tính ổn định.

## 3. Phạm vi kiểm thử

Dự kiến kiểm thử các chức năng:

- Truy cập trang chủ.
- Xem danh sách truyện.
- Tìm kiếm truyện.
- Xem nội dung chương truyện.
- Đăng nhập hệ thống.

## 4. Công cụ kiểm thử

- Apache JMeter: Công cụ dự kiến sử dụng để mô phỏng các yêu cầu truy cập.
- Trình duyệt web: Kiểm tra khả năng hoạt động của giao diện.

## 5. Các chỉ số cần theo dõi

- Response Time: Thời gian phản hồi.
- Throughput: Số lượng yêu cầu hệ thống xử lý trong một khoảng thời gian.
- Error Rate: Tỷ lệ yêu cầu xảy ra lỗi.
- Stability: Khả năng hoạt động ổn định của hệ thống.

## 6. Kịch bản kiểm thử dự kiến

| Mã | Kịch bản | Mục đích |
|---|---|---|
| LT01 | Nhiều người cùng truy cập trang chủ | Kiểm tra khả năng phản hồi |
| LT02 | Nhiều người cùng xem danh sách truyện | Kiểm tra khả năng xử lý yêu cầu |
| LT03 | Nhiều người cùng tìm kiếm truyện | Theo dõi thời gian phản hồi |
| LT04 | Nhiều người cùng mở chương truyện | Đánh giá tính ổn định |

## 7. Kế hoạch thực hiện

- Sprint 0: Xác định phạm vi, công cụ và kịch bản kiểm thử.
- Sprint 1: Thực hiện kiểm thử khi hệ thống có các chức năng cần thiết.
- Sau kiểm thử: Ghi nhận số liệu, phân tích kết quả và báo cáo vấn đề phát sinh.

## 8. Ghi chú

Hiện tại đây là kế hoạch kiểm thử chịu tải. Chưa có kết quả thực tế vì cần chờ hệ thống được triển khai và có môi trường kiểm thử phù hợp.

# SPRINT 1 – CẬP NHẬT KIỂM THỬ TẢI

- Trạng thái: Chưa thực hiện.
- Lý do: Theo kế hoạch Jira, kiểm thử chịu tải được thực hiện ở các Sprint sau hoặc cuối kỳ.
- Ghi chú: Tiếp tục sử dụng kế hoạch kiểm thử tải đã chuẩn bị từ Sprint 0.