
# DATABASE DESIGN - ZEROCHAPTER

## 1. CẤU TRÚC CÁC BẢNG DỮ LIỆU

Cơ sở dữ liệu ZeroChapter hiện tại gồm 3 bảng chính: `TRUYEN`, `THELOAI` và `TRUYEN_THELOAI`. Mỗi bảng đảm nhận một chức năng riêng, đồng thời liên kết với nhau thông qua khóa chính và khóa ngoại.

### 1.1. Bảng TRUYEN

**Chức năng:** Lưu trữ thông tin cơ bản của các bộ truyện được đăng tải trên hệ thống.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Ý nghĩa |
|---|---|---|---|
| MaTruyen | INT | PRIMARY KEY, IDENTITY | Mã truyện tự tăng |
| TenTruyen | NVARCHAR(255) | NOT NULL | Tên bộ truyện |
| TacGia | NVARCHAR(150) | | Tên tác giả |
| MoTa | NVARCHAR(MAX) | | Nội dung giới thiệu truyện |
| AnhBia | NVARCHAR(500) | | Đường dẫn ảnh bìa |
| NgayDang | DATETIME | DEFAULT GETDATE() | Ngày đăng truyện |
| TrangThai | NVARCHAR(30) | DEFAULT N'Đang ra' | Trạng thái truyện |
| LuotXem | INT | DEFAULT 0 | Số lượt xem |

**Vai trò trong hệ thống:**
- Lưu trữ thông tin của từng bộ truyện.
- Cung cấp dữ liệu để hiển thị danh sách và chi tiết truyện.
- Hỗ trợ tìm kiếm, sắp xếp và thống kê lượt xem.

### 1.2. Bảng THELOAI

**Chức năng:** Lưu trữ danh sách các thể loại truyện có trên hệ thống.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Ý nghĩa |
|---|---|---|---|
| MaTheLoai | INT | PRIMARY KEY, IDENTITY | Mã thể loại tự tăng |
| TenTheLoai | NVARCHAR(100) | NOT NULL, UNIQUE | Tên thể loại |
| MoTa | NVARCHAR(MAX) | | Mô tả thể loại |

**Vai trò trong hệ thống:**
- Quản lý danh sách thể loại truyện.
- Phân loại các bộ truyện theo nội dung.
- Hỗ trợ người dùng tìm kiếm và lọc truyện theo thể loại.

### 1.3. Bảng TRUYEN_THELOAI

**Chức năng:** Là bảng trung gian dùng để liên kết thông tin giữa bảng `TRUYEN` và bảng `THELOAI`.

| Thuộc tính | Kiểu dữ liệu | Ràng buộc | Ý nghĩa |
|---|---|---|---|
| MaTruyen | INT | PRIMARY KEY, FOREIGN KEY | Mã truyện |
| MaTheLoai | INT | PRIMARY KEY, FOREIGN KEY | Mã thể loại |

**Các khóa của bảng:**

- **Khóa chính (Primary Key):** Khóa ghép `(MaTruyen, MaTheLoai)`.
- **Khóa ngoại thứ nhất:** `MaTruyen` tham chiếu đến `TRUYEN(MaTruyen)`.
- **Khóa ngoại thứ hai:** `MaTheLoai` tham chiếu đến `THELOAI(MaTheLoai)`.

**Vai trò trong hệ thống:**
- Liên kết một bộ truyện với một hoặc nhiều thể loại.
- Cho phép một thể loại chứa nhiều bộ truyện.
- Hạn chế việc lưu trữ lặp lại thông tin thể loại trong bảng truyện.

---

## 2. CÁC MỐI QUAN HỆ GIỮA CÁC BẢNG

Cơ sở dữ liệu ZeroChapter có hai mối quan hệ trực tiếp được triển khai thông qua bảng trung gian `TRUYEN_THELOAI`.

### 2.1. Quan hệ giữa TRUYEN và TRUYEN_THELOAI

- Một bộ truyện có thể xuất hiện trong nhiều bản ghi của bảng `TRUYEN_THELOAI`.
- Mỗi bản ghi trong `TRUYEN_THELOAI` chỉ tham chiếu đến một bộ truyện.

**Kiểu quan hệ: 1 - N**

### 2.2. Quan hệ giữa THELOAI và TRUYEN_THELOAI

- Một thể loại có thể được liên kết với nhiều bản ghi trong bảng `TRUYEN_THELOAI`.
- Mỗi bản ghi trong `TRUYEN_THELOAI` chỉ tham chiếu đến một thể loại.

**Kiểu quan hệ: 1 - N**

### 2.3. Quan hệ tổng thể giữa TRUYEN và THELOAI

Từ hai mối quan hệ trên, có thể xác định:

- Một bộ truyện có thể thuộc nhiều thể loại.
- Một thể loại có thể chứa nhiều bộ truyện.

**Kiểu quan hệ tổng thể: N - N (Nhiều - Nhiều)**

Bảng `TRUYEN_THELOAI` đóng vai trò trung gian, giúp triển khai mối quan hệ nhiều - nhiều trong cơ sở dữ liệu quan hệ.

---

## 3. CÁC RÀNG BUỘC VÀ QUY TẮC DỮ LIỆU

Để đảm bảo tính chính xác và nhất quán của dữ liệu, cơ sở dữ liệu sử dụng các ràng buộc sau:

### 3.1. Khóa chính (PRIMARY KEY)

- Bảng `TRUYEN`: `MaTruyen`.
- Bảng `THELOAI`: `MaTheLoai`.
- Bảng `TRUYEN_THELOAI`: Khóa ghép `(MaTruyen, MaTheLoai)`.

Khóa chính giúp định danh duy nhất từng bản ghi trong bảng và ngăn chặn tình trạng trùng lặp dữ liệu.

### 3.2. Khóa ngoại (FOREIGN KEY)

Bảng `TRUYEN_THELOAI` sử dụng hai khóa ngoại:

- `MaTruyen` tham chiếu đến bảng `TRUYEN`.
- `MaTheLoai` tham chiếu đến bảng `THELOAI`.

Các khóa ngoại đảm bảo những liên kết giữa các bảng luôn hợp lệ.

### 3.3. Các ràng buộc khác

| Ràng buộc | Vị trí áp dụng | Ý nghĩa |
|---|---|---|
| IDENTITY(1,1) | MaTruyen, MaTheLoai | Tự động tăng mã định danh |
| NOT NULL | TenTruyen, TenTheLoai | Bắt buộc phải có dữ liệu |
| UNIQUE | TenTheLoai | Không cho phép trùng tên thể loại |
| DEFAULT GETDATE() | NgayDang | Tự động lấy ngày hiện tại |
| DEFAULT N'Đang ra' | TrangThai | Trạng thái mặc định của truyện |
| DEFAULT 0 | LuotXem | Lượt xem mặc định bằng 0 |
| ON DELETE CASCADE | Các khóa ngoại trong TRUYEN_THELOAI | Tự động xóa bản ghi liên kết khi bản ghi cha bị xóa |

### 3.4. Quy tắc quản lý dữ liệu

- Mỗi bộ truyện phải có mã định danh và tên truyện.
- Mỗi thể loại phải có mã định danh và tên thể loại riêng biệt.
- Một cặp `MaTruyen` và `MaTheLoai` không được xuất hiện trùng lặp trong bảng trung gian.
- Các bản ghi trong bảng `TRUYEN_THELOAI` phải tham chiếu đến truyện và thể loại đã tồn tại.
- Khi xóa một bộ truyện hoặc một thể loại, các liên kết tương ứng trong bảng trung gian sẽ được tự động xóa nhờ ràng buộc `ON DELETE CASCADE`.

---

## 4. SƠ ĐỒ QUAN HỆ CƠ SỞ DỮ LIỆU

Cấu trúc quan hệ giữa ba bảng được thể hiện như sau:

```text
       TRUYEN                         THELOAI
  +----------------+             +----------------+
  | PK MaTruyen    |             | PK MaTheLoai   |
  | TenTruyen      |             | TenTheLoai     |
  | TacGia         |             | MoTa           |
  | MoTa           |             +----------------+
  | AnhBia         |                      |
  | NgayDang       |                      |
  | TrangThai      |                      |
  | LuotXem        |                      |
  +----------------+                      |
          |                               |
          | 1                             | 1
          |                               |
          | N                             | N
          +----------+   +----------------+
                     |   |
              +-------------------+
              |   TRUYEN_THELOAI  |
              |-------------------|
              | PK, FK MaTruyen   |
              | PK, FK MaTheLoai  |
              +-------------------+
```

**Tổng kết các mối quan hệ:**

| Bảng thứ nhất | Bảng thứ hai | Kiểu quan hệ |
|---|---|---|
| TRUYEN | TRUYEN_THELOAI | 1 - N |
| THELOAI | TRUYEN_THELOAI | 1 - N |
| TRUYEN | THELOAI | N - N |
