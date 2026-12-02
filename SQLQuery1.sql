
-- =====================================
-- 1. TAO DATABASE
-- =====================================

CREATE DATABASE ZeroChapter;
GO

USE ZeroChapter;
GO

-- =====================================
-- 2. TAO BANG TRUYEN
-- =====================================

CREATE TABLE TRUYEN (
    MaTruyen INT IDENTITY(1,1) PRIMARY KEY,
    TenTruyen NVARCHAR(255) NOT NULL,
    TacGia NVARCHAR(150),
    MoTa NVARCHAR(MAX),
    AnhBia NVARCHAR(500),
    NgayDang DATETIME DEFAULT GETDATE(),
    TrangThai NVARCHAR(30) DEFAULT N'Đang ra',
    LuotXem INT DEFAULT 0
);
GO

-- =====================================
-- 3. TAO BANG THELOAI
-- =====================================

CREATE TABLE THELOAI (
    MaTheLoai INT IDENTITY(1,1) PRIMARY KEY,
    TenTheLoai NVARCHAR(100) NOT NULL UNIQUE,
    MoTa NVARCHAR(MAX)
);
GO

-- =====================================
-- 4. TAO BANG TRUYEN_THELOAI
-- =====================================

CREATE TABLE TRUYEN_THELOAI (
    MaTruyen INT NOT NULL,
    MaTheLoai INT NOT NULL,

    PRIMARY KEY (MaTruyen, MaTheLoai),

    FOREIGN KEY (MaTruyen)
        REFERENCES TRUYEN(MaTruyen)
        ON DELETE CASCADE,

    FOREIGN KEY (MaTheLoai)
        REFERENCES THELOAI(MaTheLoai)
        ON DELETE CASCADE
);
GO
