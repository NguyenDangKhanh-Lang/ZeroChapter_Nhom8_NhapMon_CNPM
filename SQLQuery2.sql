
-- =============================================
-- 1. TAO DATABASE
-- =============================================

IF DB_ID(N'ZeroChapter') IS NULL
BEGIN
    CREATE DATABASE ZeroChapter;
END
GO

USE ZeroChapter;
GO

-- =============================================
-- 2. TAO BANG THELOAI
-- =============================================

IF OBJECT_ID(N'dbo.THELOAI', N'U') IS NULL
BEGIN
    CREATE TABLE THELOAI (
        MaTheLoai INT PRIMARY KEY,
        TenTheLoai NVARCHAR(100) NOT NULL UNIQUE,
        MoTa NVARCHAR(MAX)
    );
END
GO

-- =============================================
-- 3. TAO BANG TRUYEN
-- =============================================

IF OBJECT_ID(N'dbo.TRUYEN', N'U') IS NULL
BEGIN
    CREATE TABLE TRUYEN (
        MaTruyen INT PRIMARY KEY,
        TenTruyen NVARCHAR(255) NOT NULL,
        TacGia NVARCHAR(150),
        MoTa NVARCHAR(MAX),
        AnhBia NVARCHAR(500),
        NgayDang DATETIME DEFAULT GETDATE(),
        TrangThai NVARCHAR(30) DEFAULT N'Đang ra',
        LuotXem INT DEFAULT 0
    );
END
GO

-- =============================================
-- 4. TAO BANG TRUYEN_THELOAI
-- =============================================

IF OBJECT_ID(N'dbo.TRUYEN_THELOAI', N'U') IS NULL
BEGIN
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
END
GO

-- =============================================
-- 5. THEM DU LIEU THE LOAI
-- =============================================

IF NOT EXISTS (SELECT 1 FROM THELOAI)
BEGIN
    INSERT INTO THELOAI (MaTheLoai, TenTheLoai, MoTa)
    VALUES
    (1, N'Phiêu lưu', N'Truyện về hành trình và khám phá'),
    (2, N'Kỳ ảo', N'Truyện có yếu tố phép thuật và thế giới giả tưởng'),
    (3, N'Tình cảm', N'Truyện về tình yêu và các mối quan hệ'),
    (4, N'Kinh dị', N'Truyện có yếu tố kinh dị và siêu nhiên'),
    (5, N'Trinh thám', N'Truyện về điều tra và phá án'),
    (6, N'Lịch sử', N'Truyện có bối cảnh lịch sử'),
    (7, N'Hài hước', N'Truyện mang tính giải trí và hài hước'),
    (8, N'Thiếu nhi', N'Truyện dành cho thiếu nhi');
END
GO

-- =============================================
-- 6. THEM 10 BO TRUYEN
-- =============================================

IF NOT EXISTS (SELECT 1 FROM TRUYEN)
BEGIN
    INSERT INTO TRUYEN
    (MaTruyen, TenTruyen, TacGia, MoTa,
     AnhBia, NgayDang, TrangThai, LuotXem)
    VALUES

    (1, N'Doraemon',
     N'Fujiko F. Fujio',
     N'Câu chuyện về chú mèo máy Doraemon đến từ tương lai và những cuộc phiêu lưu cùng Nobita.',
     N'/images/covers/truyen1.jpg',
     '20260110', N'Hoàn thành', 12500),

    (2, N'One Piece',
     N'Eiichiro Oda',
     N'Hành trình của Monkey D. Luffy và các thành viên băng Mũ Rơm trên biển cả để tìm kiếm kho báu One Piece.',
     N'/images/covers/truyen2.jpg',
     '20260115', N'Đang ra', 25600),

    (3, N'Thám tử lừng danh Conan',
     N'Gosho Aoyama',
     N'Câu chuyện về thám tử Shinichi Kudo bị biến thành trẻ nhỏ và tiếp tục phá giải những vụ án bí ẩn.',
     N'/images/covers/truyen3.jpg',
     '20260201', N'Đang ra', 19800),

    (4, N'Tây Du Ký',
     N'Ngô Thừa Ân',
     N'Hành trình thỉnh kinh của Đường Tăng cùng Tôn Ngộ Không, Trư Bát Giới và Sa Tăng.',
     N'/images/covers/truyen4.jpg',
     '20260212', N'Hoàn thành', 17500),

    (5, N'Tam Quốc Diễn Nghĩa',
     N'La Quán Trung',
     N'Tác phẩm khắc họa thời kỳ Tam Quốc với những cuộc chiến, mưu lược và tranh giành quyền lực.',
     N'/images/covers/truyen5.jpg',
     '20260220', N'Hoàn thành', 14300),

    (6, N'Harry Potter',
     N'J. K. Rowling',
     N'Câu chuyện về cậu bé phù thủy Harry Potter và hành trình trưởng thành tại trường Hogwarts.',
     N'/images/covers/truyen6.jpg',
     '20260305', N'Hoàn thành', 28900),

    (7, N'Sherlock Holmes',
     N'Arthur Conan Doyle',
     N'Những vụ án bí ẩn được giải quyết bởi thám tử Sherlock Holmes và người bạn đồng hành Watson.',
     N'/images/covers/truyen7.jpg',
     '20260315', N'Hoàn thành', 16200),

    (8, N'Hoàng tử bé',
     N'Antoine de Saint-Exupéry',
     N'Chuyến phiêu lưu của một hoàng tử nhỏ qua các hành tinh và những bài học về tình bạn, tình yêu.',
     N'/images/covers/truyen8.jpg',
     '20260401', N'Hoàn thành', 13200),

    (9, N'Alice ở xứ sở thần tiên',
     N'Lewis Carroll',
     N'Alice lạc vào một thế giới kỳ lạ với những nhân vật và sự kiện đầy bất ngờ.',
     N'/images/covers/truyen9.jpg',
     '20260410', N'Hoàn thành', 11800),

    (10, N'The Hobbit',
     N'J. R. R. Tolkien',
     N'Bilbo Baggins tham gia chuyến phiêu lưu cùng nhóm người lùn để tìm lại kho báu của rồng Smaug.',
     N'/images/covers/truyen10.jpg',
     '20260420', N'Hoàn thành', 15400);
END
GO

-- =============================================
-- 7. LIEN KET TRUYEN VA THE LOAI
-- =============================================

IF NOT EXISTS (SELECT 1 FROM TRUYEN_THELOAI)
BEGIN
    INSERT INTO TRUYEN_THELOAI (MaTruyen, MaTheLoai)
    VALUES
    (1, 7), (1, 8),
    (2, 1), (2, 2),
    (3, 5),
    (4, 1), (4, 2),
    (5, 6),
    (6, 2), (6, 1),
    (7, 5),
    (8, 1), (8, 8),
    (9, 2), (9, 1),
    (10, 2), (10, 1);
END
GO

-- =============================================
-- 8. KIEM TRA DU LIEU
-- =============================================

SELECT
    T.MaTruyen,
    T.TenTruyen,
    T.TacGia,
    T.TrangThai,
    T.LuotXem,
    STRING_AGG(TL.TenTheLoai, N', ') AS TheLoai
FROM TRUYEN T
LEFT JOIN TRUYEN_THELOAI TTL
    ON T.MaTruyen = TTL.MaTruyen
LEFT JOIN THELOAI TL
    ON TTL.MaTheLoai = TL.MaTheLoai
GROUP BY
    T.MaTruyen,
    T.TenTruyen,
    T.TacGia,
    T.TrangThai,
    T.LuotXem
ORDER BY T.MaTruyen;
GO
