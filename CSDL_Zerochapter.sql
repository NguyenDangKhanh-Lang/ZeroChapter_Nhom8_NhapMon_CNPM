
-- =============================================
-- 1. TAO CO SO DU LIEU
-- =============================================

IF DB_ID(N'ZeroChapter0') IS NULL
BEGIN
    CREATE DATABASE ZeroChapter0;
END;
GO

USE ZeroChapter0;
GO


-- =============================================
-- 2. BANG TRUYEN
-- =============================================

CREATE TABLE TRUYEN (
    MaTruyen INT IDENTITY(1,1) NOT NULL,
    TenTruyen NVARCHAR(255) NOT NULL,
    MoTa NVARCHAR(MAX),
    AnhBia NVARCHAR(500),
    TrangThai NVARCHAR(30),
    QuocGia NVARCHAR(100),
    NgayDang DATETIME2 DEFAULT SYSDATETIME(),
    NgayCapNhat DATETIME2,
    LuotXem BIGINT DEFAULT 0,
    TrangThaiHienThi BIT DEFAULT 1,

    CONSTRAINT PK_TRUYEN
        PRIMARY KEY (MaTruyen),

    CONSTRAINT CK_TRUYEN_TrangThai
        CHECK (
            TrangThai IS NULL OR
            TrangThai IN (N'Đang ra', N'Hoàn thành', N'Tạm ngưng')
        ),

    CONSTRAINT CK_TRUYEN_LuotXem
        CHECK (LuotXem >= 0)
);
GO


-- =============================================
-- 3. BANG CHUONG
-- =============================================

CREATE TABLE CHUONG (
    MaChuong INT IDENTITY(1,1) NOT NULL,
    MaTruyen INT NOT NULL,
    SoChuong DECIMAL(6,2) NOT NULL,
    KieuNoiDung NVARCHAR(20) NOT NULL,
    NoiDungChu NVARCHAR(MAX),
    NgayDang DATETIME2 DEFAULT SYSDATETIME(),
    NgayCapNhat DATETIME2,
    TrangThai NVARCHAR(30) DEFAULT N'Bản nháp',

    CONSTRAINT PK_CHUONG
        PRIMARY KEY (MaChuong),

    CONSTRAINT FK_CHUONG_TRUYEN
        FOREIGN KEY (MaTruyen)
        REFERENCES TRUYEN(MaTruyen),

    CONSTRAINT UQ_CHUONG_MaTruyen_SoChuong
        UNIQUE (MaTruyen, SoChuong),

    CONSTRAINT UQ_CHUONG_MaChuong_MaTruyen
        UNIQUE (MaChuong, MaTruyen),

    CONSTRAINT CK_CHUONG_KieuNoiDung
        CHECK (KieuNoiDung IN (N'TEXT', N'IMAGE', N'MIXED')),

    CONSTRAINT CK_CHUONG_TrangThai
        CHECK (TrangThai IN (N'Bản nháp', N'Đã xuất bản', N'Đã ẩn')),

    CONSTRAINT CK_CHUONG_SoChuong
        CHECK (SoChuong > 0)
);
GO


-- =============================================
-- 4. BANG ANH_CHUONG
-- =============================================

CREATE TABLE ANH_CHUONG (
    MaAnh INT IDENTITY(1,1) NOT NULL,
    MaChuong INT NOT NULL,
    SoTrang INT NOT NULL,
    DuongDanAnh NVARCHAR(500) NOT NULL,
    MoTa NVARCHAR(255),

    CONSTRAINT PK_ANH_CHUONG
        PRIMARY KEY (MaAnh),

    CONSTRAINT FK_ANH_CHUONG_CHUONG
        FOREIGN KEY (MaChuong)
        REFERENCES CHUONG(MaChuong),

    CONSTRAINT UQ_ANH_CHUONG
        UNIQUE (MaChuong, SoTrang),

    CONSTRAINT CK_ANH_CHUONG_SoTrang
        CHECK (SoTrang > 0)
);
GO


-- =============================================
-- 5. BANG THELOAI
-- =============================================

CREATE TABLE THELOAI (
    MaTheLoai INT IDENTITY(1,1) NOT NULL,
    TenTheLoai NVARCHAR(100) NOT NULL,
    MoTa NVARCHAR(MAX),

    CONSTRAINT PK_THELOAI
        PRIMARY KEY (MaTheLoai),

    CONSTRAINT UQ_THELOAI_TenTheLoai
        UNIQUE (TenTheLoai)
);
GO


-- =============================================
-- 6. BANG TRUYEN_THELOAI
-- =============================================

CREATE TABLE TRUYEN_THELOAI (
    MaTruyen INT NOT NULL,
    MaTheLoai INT NOT NULL,

    CONSTRAINT PK_TRUYEN_THELOAI
        PRIMARY KEY (MaTruyen, MaTheLoai),

    CONSTRAINT FK_TTL_TRUYEN
        FOREIGN KEY (MaTruyen)
        REFERENCES TRUYEN(MaTruyen),

    CONSTRAINT FK_TTL_THELOAI
        FOREIGN KEY (MaTheLoai)
        REFERENCES THELOAI(MaTheLoai)
);
GO


-- =============================================
-- 7. BANG TACGIA
-- =============================================

CREATE TABLE TACGIA (
    MaTacGia INT IDENTITY(1,1) NOT NULL,
    ButDanh NVARCHAR(150) NOT NULL,

    CONSTRAINT PK_TACGIA
        PRIMARY KEY (MaTacGia),

    CONSTRAINT UQ_TACGIA_ButDanh
        UNIQUE (ButDanh)
);
GO


-- =============================================
-- 8. BANG TRUYEN_TACGIA
-- =============================================

CREATE TABLE TRUYEN_TACGIA (
    MaTruyen INT NOT NULL,
    MaTacGia INT NOT NULL,
    VaiTro NVARCHAR(50) NOT NULL,

    CONSTRAINT PK_TRUYEN_TACGIA
        PRIMARY KEY (MaTruyen, MaTacGia, VaiTro),

    CONSTRAINT FK_TTG_TRUYEN
        FOREIGN KEY (MaTruyen)
        REFERENCES TRUYEN(MaTruyen),

    CONSTRAINT FK_TTG_TACGIA
        FOREIGN KEY (MaTacGia)
        REFERENCES TACGIA(MaTacGia)
);
GO


-- =============================================
-- 9. BANG NGUOIDUNG
-- =============================================

CREATE TABLE NGUOIDUNG (
    MaNguoiDung INT IDENTITY(1,1) NOT NULL,
    TenDangNhap VARCHAR(50) NOT NULL,
    MatKhau VARCHAR(255) NOT NULL,
    Email VARCHAR(150) NOT NULL,
    HoTen NVARCHAR(150),
    VaiTro NVARCHAR(20) DEFAULT N'Độc giả',
    TrangThai BIT DEFAULT 1,

    CONSTRAINT PK_NGUOIDUNG
        PRIMARY KEY (MaNguoiDung),

    CONSTRAINT UQ_NGUOIDUNG_TenDangNhap
        UNIQUE (TenDangNhap),

    CONSTRAINT UQ_NGUOIDUNG_Email
        UNIQUE (Email),

    CONSTRAINT CK_NGUOIDUNG_VaiTro
        CHECK (VaiTro IN (N'Độc giả', N'Quản trị viên'))
);
GO


-- =============================================
-- 10. BANG TRUYEN_YEU_THICH
-- =============================================

CREATE TABLE TRUYEN_YEU_THICH (
    MaNguoiDung INT NOT NULL,
    MaTruyen INT NOT NULL,
    NgayThem DATETIME2 DEFAULT SYSDATETIME(),

    CONSTRAINT PK_TRUYEN_YEU_THICH
        PRIMARY KEY (MaNguoiDung, MaTruyen),

    CONSTRAINT FK_TYT_NGUOIDUNG
        FOREIGN KEY (MaNguoiDung)
        REFERENCES NGUOIDUNG(MaNguoiDung),

    CONSTRAINT FK_TYT_TRUYEN
        FOREIGN KEY (MaTruyen)
        REFERENCES TRUYEN(MaTruyen)
);
GO


-- =============================================
-- 11. BANG LICHSUDOC
-- =============================================

CREATE TABLE LICHSUDOC (
    MaLichSu INT IDENTITY(1,1) NOT NULL,
    MaNguoiDung INT NOT NULL,
    MaTruyen INT NOT NULL,
    MaChuong INT NOT NULL,
    ThoiGianDoc DATETIME2 DEFAULT SYSDATETIME(),

    CONSTRAINT PK_LICHSUDOC
        PRIMARY KEY (MaLichSu),

    CONSTRAINT FK_LSD_NGUOIDUNG
        FOREIGN KEY (MaNguoiDung)
        REFERENCES NGUOIDUNG(MaNguoiDung),

    CONSTRAINT FK_LSD_TRUYEN
        FOREIGN KEY (MaTruyen)
        REFERENCES TRUYEN(MaTruyen),

    CONSTRAINT FK_LSD_CHUONG_TRUYEN
        FOREIGN KEY (MaChuong, MaTruyen)
        REFERENCES CHUONG(MaChuong, MaTruyen),

    CONSTRAINT UQ_LICHSUDOC_NGUOIDUNG_TRUYEN
        UNIQUE (MaNguoiDung, MaTruyen)
);
GO
