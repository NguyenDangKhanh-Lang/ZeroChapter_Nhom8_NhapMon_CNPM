# TEST CASE – ZEROCHAPTER

## 1. Thông tin chung

- Dự án: ZeroChapter – Nền tảng đọc truyện trực tuyến
- Sprint: Sprint 0
- Người thực hiện: TV7 (Nhi)
- Nhiệm vụ: Chuẩn bị tài liệu kiểm thử

## 2. Mục đích

Xây dựng mẫu test case để sử dụng trong quá trình kiểm thử các chức năng của hệ thống ở Sprint 1.

## 3. Phạm vi kiểm thử dự kiến

- Đăng ký và đăng nhập.
- Xem danh sách truyện.
- Tìm kiếm truyện.
- Xem nội dung truyện và chương.
- Lưu truyện yêu thích.
- Theo dõi lịch sử đọc.
- Kiểm tra quyền truy cập của khách, thành viên và admin.

## 4. Bảng Test Case

| Mã TC | Chức năng | Các bước kiểm thử | Kết quả mong đợi | Kết quả thực tế | Trạng thái |
|---|---|---|---|---|---|
| TC01 | Đăng ký | Nhập thông tin đăng ký hợp lệ | Tạo tài khoản thành công | Chưa kiểm thử | Pending |
| TC02 | Đăng nhập | Nhập tài khoản và mật khẩu hợp lệ | Đăng nhập thành công | Chưa kiểm thử | Pending |
| TC03 | Xem danh sách truyện | Mở trang danh sách truyện | Hiển thị danh sách truyện | Chưa kiểm thử | Pending |
| TC04 | Tìm kiếm truyện | Nhập tên truyện vào ô tìm kiếm | Hiển thị truyện phù hợp | Chưa kiểm thử | Pending |
| TC05 | Đọc truyện | Chọn một truyện và mở chương | Hiển thị nội dung chương | Chưa kiểm thử | Pending |
| TC06 | Lưu yêu thích | Chọn chức năng yêu thích | Truyện được lưu | Chưa kiểm thử | Pending |
| TC07 | Phân quyền | Khách truy cập chức năng admin | Không được phép truy cập | Chưa kiểm thử | Pending |

## 5. Ghi chú

Các test case trên là kế hoạch kiểm thử ban đầu. Việc thực thi và ghi nhận kết quả sẽ được thực hiện khi các chức năng tương ứng được phát triển ở Sprint 1.



# SPRINT 1 – TEST CASE

## 1. Thông tin chung

- Dự án: ZEROCHAPTER
- Sprint: Sprint 1
- Người thực hiện: TV7 (Nhi)
- Nhiệm vụ: BDTT-7 – Kiểm thử và chịu tải

## 2. Danh sách trường hợp kiểm thử

### BDTT-2: Trang chủ và đọc truyện cơ bản

| Mã TC | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| TC01 | Truy cập trang chủ | Trang chủ hiển thị đúng |
| TC02 | Xem danh sách truyện | Hiển thị danh sách truyện |
| TC03 | Chọn một truyện | Hiển thị thông tin truyện |
| TC04 | Mở một chương truyện | Hiển thị nội dung chương |

### BDTT-3: Đăng ký, đăng nhập và đăng truyện

| Mã TC | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| TC05 | Đăng ký tài khoản hợp lệ | Tạo tài khoản thành công |
| TC06 | Đăng ký thiếu thông tin | Hiển thị thông báo phù hợp |
| TC07 | Đăng nhập hợp lệ | Đăng nhập thành công |
| TC08 | Đăng nhập sai thông tin | Hiển thị thông báo lỗi |
| TC09 | Thực hiện đăng truyện | Truyện được đăng theo yêu cầu |

### BDTT-5: Đồng bộ vị trí cuộn trang

| Mã TC | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| TC10 | Cuộn nội dung truyện | Nội dung hiển thị đúng |
| TC11 | Chuyển sang chương khác | Vị trí cuộn được xử lý theo yêu cầu |

### BDTT-6: Bình luận và đánh giá

| Mã TC | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| TC12 | Gửi bình luận hợp lệ | Bình luận được ghi nhận |
| TC13 | Gửi bình luận trống | Hệ thống xử lý phù hợp |
| TC14 | Đánh giá truyện | Đánh giá được ghi nhận |

## 3. Ghi chú

- Các trường hợp trên là dự kiến, cần đối chiếu với yêu cầu chi tiết trên Jira.
- Chỉ thực hiện kiểm thử khi chức năng đã có phiên bản chạy được.
- Ghi nhận kết quả thực tế vào test-result.md.