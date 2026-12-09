# THIẾT KẾ CƠ SỞ DỮ LIỆU ZEROCHAPTER

## Quy ước khóa

-   **PK (Primary Key):** Khóa chính, định danh duy nhất mỗi bản ghi.
-   **FK (Foreign Key):** Khóa ngoại, dùng để liên kết giữa các bảng.
-   **PK, FK:** Thuộc tính vừa tham gia khóa chính vừa là khóa ngoại.
-   **UNIQUE:** Ràng buộc duy nhất, không cho phép trùng giá trị hoặc tổ
    hợp giá trị.

------------------------------------------------------------------------

# I. TẬP THỰC THỂ, THUỘC TÍNH VÀ Ý NGHĨA

## 1. TRUYEN

  -----------------------------------------------------------------------
  Thuộc tính                          Ý nghĩa
  ----------------------------------- -----------------------------------
  MaTruyen                            Mã định danh duy nhất của truyện

  TenTruyen                           Tên truyện

  MoTa                                Nội dung giới thiệu, tóm tắt truyện

  AnhBia                              Đường dẫn hình ảnh bìa truyện

  TrangThai                           Trạng thái phát hành: Đang ra, Hoàn
                                      thành, Tạm ngưng

  QuocGia                             Quốc gia xuất xứ của truyện

  NgayDang                            Thời điểm truyện được đăng tải

  NgayCapNhat                         Thời điểm truyện được cập nhật gần
                                      nhất

  LuotXem                             Tổng số lượt xem của truyện

  TrangThaiHienThi                    Xác định truyện có được hiển thị
                                      trên hệ thống hay không
  -----------------------------------------------------------------------

## 2. CHUONG

  Thuộc tính    Ý nghĩa
  ------------- ----------------------------------------------
  MaChuong      Mã định danh duy nhất của chương
  MaTruyen      Mã truyện chứa chương tương ứng
  SoChuong      Số thứ tự của chương
  KieuNoiDung   Loại nội dung: TEXT, IMAGE hoặc MIXED
  NoiDungChu    Nội dung văn bản của chương
  NgayDang      Thời điểm chương được đăng tải
  NgayCapNhat   Thời điểm chương được cập nhật gần nhất
  TrangThai     Trạng thái: Bản nháp, Đã xuất bản hoặc Đã ẩn

## 3. ANH_CHUONG

  Thuộc tính    Ý nghĩa
  ------------- -------------------------------------------
  MaAnh         Mã định danh duy nhất của hình ảnh
  MaChuong      Mã chương chứa hình ảnh
  SoTrang       Thứ tự hiển thị của hình ảnh trong chương
  DuongDanAnh   Đường dẫn lưu trữ hình ảnh
  MoTa          Mô tả hình ảnh (nếu có)

*Lưu ý: SoTrang chỉ dùng để sắp xếp thứ tự ảnh trong một chương truyện
tranh trên web, không phải số trang sách.*

## 4. THELOAI

  Thuộc tính   Ý nghĩa
  ------------ -------------------------------------------
  MaTheLoai    Mã định danh duy nhất của thể loại
  TenTheLoai   Tên thể loại truyện
  MoTa         Mô tả nội dung hoặc đặc điểm của thể loại

## 5. TRUYEN_THELOAI

  Thuộc tính   Ý nghĩa
  ------------ ---------------------------------
  MaTruyen     Mã truyện được phân loại
  MaTheLoai    Mã thể loại được gán cho truyện

Đây là bảng kết hợp biểu diễn mối quan hệ nhiều - nhiều giữa truyện và
thể loại.

## 6. TACGIA

  Thuộc tính   Ý nghĩa
  ------------ ------------------------------------------------
  MaTacGia     Mã định danh duy nhất của tác giả
  ButDanh      Bút danh dùng để nhận diện và tìm kiếm tác giả

## 7. TRUYEN_TACGIA

  -----------------------------------------------------------------------
  Thuộc tính                          Ý nghĩa
  ----------------------------------- -----------------------------------
  MaTruyen                            Mã truyện có sự tham gia của tác
                                      giả

  MaTacGia                            Mã định danh tác giả

  VaiTro                              Vai trò của tác giả đối với truyện:
                                      sáng tác, minh họa, chuyển thể,
                                      dịch thuật,...
  -----------------------------------------------------------------------

Đây là bảng kết hợp biểu diễn mối quan hệ nhiều - nhiều giữa truyện và
tác giả.

## 8. NGUOIDUNG

  Thuộc tính    Ý nghĩa
  ------------- -----------------------------------------------
  MaNguoiDung   Mã định danh duy nhất của người dùng
  TenDangNhap   Tên đăng nhập tài khoản
  MatKhau       Mật khẩu được lưu dưới dạng mã băm an toàn
  Email         Địa chỉ email của người dùng
  HoTen         Họ và tên người dùng
  VaiTro        Vai trò tài khoản: Độc giả hoặc Quản trị viên
  TrangThai     Trạng thái hoạt động của tài khoản

## 9. TRUYEN_YEU_THICH

  Thuộc tính    Ý nghĩa
  ------------- ----------------------------------------------------------
  MaNguoiDung   Mã người dùng đã lưu truyện yêu thích
  MaTruyen      Mã truyện được thêm vào danh sách yêu thích
  NgayThem      Thời điểm người dùng thêm truyện vào danh sách yêu thích

Đây là bảng kết hợp lưu mối quan hệ giữa người dùng và những truyện họ
yêu thích.

## 10. LICHSUDOC

  Thuộc tính    Ý nghĩa
  ------------- -----------------------------------------------
  MaLichSu      Mã định danh duy nhất của bản ghi lịch sử đọc
  MaNguoiDung   Mã người dùng đang đọc truyện
  MaTruyen      Mã truyện đang được đọc
  MaChuong      Mã chương cuối cùng người dùng đã đọc
  ThoiGianDoc   Thời điểm cập nhật lịch sử đọc gần nhất

------------------------------------------------------------------------

# II. CÁC LƯỢC ĐỒ QUAN HỆ

Thuộc tính gạch chân là thành phần khóa chính (PK). Khóa ngoại (FK) được
ghi chú bên dưới từng lược đồ.

## 1. TRUYEN

**TRUYEN**(`<u>`{=html}MaTruyen`</u>`{=html}, TenTruyen, MoTa, AnhBia,
TrangThai, QuocGia, NgayDang, NgayCapNhat, LuotXem, TrangThaiHienThi)

-   PK: `MaTruyen`.
-   Không có FK.

## 2. CHUONG

**CHUONG**(`<u>`{=html}MaChuong`</u>`{=html}, MaTruyen, SoChuong,
KieuNoiDung, NoiDungChu, NgayDang, NgayCapNhat, TrangThai)

-   PK: `MaChuong`.
-   FK: `MaTruyen` tham chiếu `TRUYEN(MaTruyen)`.
-   UNIQUE: `(MaTruyen, SoChuong)` --- một truyện không có hai chương
    trùng số.
-   UNIQUE: `(MaChuong, MaTruyen)` --- dùng làm đích tham chiếu cho khóa
    ngoại kết hợp ở LICHSUDOC.

## 3. ANH_CHUONG

**ANH_CHUONG**(`<u>`{=html}MaAnh`</u>`{=html}, MaChuong, SoTrang,
DuongDanAnh, MoTa)

-   PK: `MaAnh`.
-   FK: `MaChuong` tham chiếu `CHUONG(MaChuong)`.
-   UNIQUE: `(MaChuong, SoTrang)` --- không trùng thứ tự ảnh trong cùng
    một chương.

## 4. THELOAI

**THELOAI**(`<u>`{=html}MaTheLoai`</u>`{=html}, TenTheLoai, MoTa)

-   PK: `MaTheLoai`.
-   UNIQUE: `TenTheLoai`.
-   Không có FK.

## 5. TRUYEN_THELOAI

**TRUYEN_THELOAI**(`<u>`{=html}MaTruyen`</u>`{=html},
`<u>`{=html}MaTheLoai`</u>`{=html})

-   PK kết hợp: `(MaTruyen, MaTheLoai)`.
-   FK: `MaTruyen` tham chiếu `TRUYEN(MaTruyen)`.
-   FK: `MaTheLoai` tham chiếu `THELOAI(MaTheLoai)`.

## 6. TACGIA

**TACGIA**(`<u>`{=html}MaTacGia`</u>`{=html}, ButDanh)

-   PK: `MaTacGia`.
-   UNIQUE: `ButDanh`.
-   Không có FK.

## 7. TRUYEN_TACGIA

**TRUYEN_TACGIA**(`<u>`{=html}MaTruyen`</u>`{=html},
`<u>`{=html}MaTacGia`</u>`{=html}, `<u>`{=html}VaiTro`</u>`{=html})

-   PK kết hợp: `(MaTruyen, MaTacGia, VaiTro)`.
-   FK: `MaTruyen` tham chiếu `TRUYEN(MaTruyen)`.
-   FK: `MaTacGia` tham chiếu `TACGIA(MaTacGia)`.

## 8. NGUOIDUNG

**NGUOIDUNG**(`<u>`{=html}MaNguoiDung`</u>`{=html}, TenDangNhap,
MatKhau, Email, HoTen, VaiTro, TrangThai)

-   PK: `MaNguoiDung`.
-   UNIQUE: `TenDangNhap`.
-   UNIQUE: `Email`.
-   Không có FK.

## 9. TRUYEN_YEU_THICH

**TRUYEN_YEU_THICH**(`<u>`{=html}MaNguoiDung`</u>`{=html},
`<u>`{=html}MaTruyen`</u>`{=html}, NgayThem)

-   PK kết hợp: `(MaNguoiDung, MaTruyen)`.
-   FK: `MaNguoiDung` tham chiếu `NGUOIDUNG(MaNguoiDung)`.
-   FK: `MaTruyen` tham chiếu `TRUYEN(MaTruyen)`.

## 10. LICHSUDOC

**LICHSUDOC**(`<u>`{=html}MaLichSu`</u>`{=html}, MaNguoiDung, MaTruyen,
MaChuong, ThoiGianDoc)

-   PK: `MaLichSu`.
-   FK: `MaNguoiDung` tham chiếu `NGUOIDUNG(MaNguoiDung)`.
-   FK kết hợp: `(MaChuong, MaTruyen)` tham chiếu
    `CHUONG(MaChuong, MaTruyen)`.
-   UNIQUE: `(MaNguoiDung, MaTruyen)` --- mỗi người dùng chỉ có một bản
    ghi tiến độ cho mỗi truyện.

------------------------------------------------------------------------

# III. TỔNG HỢP CÁC LOẠI KHÓA

  ------------------------------------------------------------------------
  Bảng               Khóa chính (PK)   Khóa ngoại (FK)   Ràng buộc UNIQUE
  ------------------ ----------------- ----------------- -----------------
  TRUYEN             MaTruyen          Không có          Không có

  CHUONG             MaChuong          MaTruyen          (MaTruyen,
                                                         SoChuong);
                                                         (MaChuong,
                                                         MaTruyen)

  ANH_CHUONG         MaAnh             MaChuong          (MaChuong,
                                                         SoTrang)

  THELOAI            MaTheLoai         Không có          TenTheLoai

  TRUYEN_THELOAI     (MaTruyen,        MaTruyen,         Không có
                     MaTheLoai)        MaTheLoai         

  TACGIA             MaTacGia          Không có          ButDanh

  TRUYEN_TACGIA      (MaTruyen,        MaTruyen,         Không có
                     MaTacGia, VaiTro) MaTacGia          

  NGUOIDUNG          MaNguoiDung       Không có          TenDangNhap,
                                                         Email

  TRUYEN_YEU_THICH   (MaNguoiDung,     MaNguoiDung,      Không có
                     MaTruyen)         MaTruyen          

  LICHSUDOC          MaLichSu          MaNguoiDung,      (MaNguoiDung,
                                       (MaChuong,        MaTruyen)
                                       MaTruyen)         
  ------------------------------------------------------------------------

## IV. GHI CHÚ THIẾT KẾ

1.  `SoTrang` trong `ANH_CHUONG` là số thứ tự hiển thị ảnh trong chương,
    không phải số trang truyện.
2.  Tên chương được hiển thị tự động bằng cách ghép chữ "Chương" với
    `SoChuong`, ví dụ: Chương 1, Chương 15.
3.  `LICHSUDOC` lưu một bản ghi tiến độ cho mỗi cặp người dùng - truyện.
    Khi người dùng đọc tiếp, hệ thống cập nhật `MaChuong` và
    `ThoiGianDoc`.
4.  Khóa ngoại kết hợp `(MaChuong, MaTruyen)` trong `LICHSUDOC` bảo đảm
    chương được ghi nhận thuộc đúng truyện.
5.  `MatKhau` phải được lưu dưới dạng mã băm an toàn, không lưu mật khẩu
    gốc.
