# 📸 Lorem Picsum Photo Gallery

**Demo**: http://localhost:3000/photos _(hoặc triển khai lên Vercel để chia sẻ công khai)_

<p align="center">
  <img src="./public/picture.png" alt="Lorem Picsum Photo Gallery" width="90%" />
</p>

## ✨ Tính năng nổi bật

- 🖼️ **Grid ảnh responsive**: bố cục đẹp mắt từ mobile đến desktop
- ♾️ **Infinite scroll mượt mà**: tự động tải thêm ảnh khi cuộn
- 🔍 **Chi tiết ảnh**: xem ảnh full-size, tác giả, kích thước, mô tả placeholder
- ⛳ **Điều hướng rõ ràng**: `/photos` cho danh sách, `/photos/:id` cho chi tiết
- 🚦 **Loading & error states**: spinner khi tải, thông báo lỗi kèm nút thử lại
- 🧭 **404 tùy chỉnh**: hiển thị trang “không tìm thấy” thân thiện
- ⚙️ **Server-side proxy**: gọi Lorem Picsum qua API nội bộ, tránh CORS
- 🎨 **Tailwind CSS**: phong cách hiện đại, hỗ trợ dark mode

---

## 🚀 Hướng dẫn cài đặt

**Yêu cầu:** Node.js ≥ 18, pnpm / npm / yarn

```bash
# Clone dự án
git clone <repository-url>
cd ia05-photo-gallery

# Cài dependencies
pnpm install          # hoặc npm install / yarn install

# Chạy local
pnpm dev              # hoặc npm run dev / yarn dev
```

Mở trình duyệt truy cập `http://localhost:3000/photos`.

### Build production

```bash
pnpm build
pnpm start            # chạy app đã build
```

---

## ⚡ Cách dùng

- Vào `/photos`: cuộn xuống để tải thêm ảnh tự động.
- Nhấn vào bất kỳ ảnh nào để mở trang chi tiết `/photos/:id`.
- Tại trang chi tiết, sử dụng nút “Back to gallery” để quay lại.
- Nếu gặp lỗi tải ảnh, dùng nút “Retry”.
- Khi hết dữ liệu, thông báo “You’ve reached the end” sẽ xuất hiện.

### API nội bộ

- `GET /api/photos?page=1&limit=20`: proxy `https://picsum.photos/v2/list`.
- `GET /api/photos/:id`: proxy `https://picsum.photos/id/{id}/info`.

---

## 🏗️ Kiến trúc dự án

```
app/
├── api/
│   └── photos/
│       ├── route.ts           # /api/photos
│       └── [id]/route.ts      # /api/photos/:id
├── photos/
│   ├── page.tsx               # Gallery + infinite scroll (client component)
│   └── [id]/page.tsx          # Photo detail (server component)
├── not-found.tsx              # Trang 404 tùy chỉnh
├── layout.tsx                 # Metadata, fonts, app shell
└── page.tsx                   # Landing page dẫn người dùng vào gallery

src/
├── components/
│   ├── photos/
│   │   ├── PhotoCard.tsx      # Card từng ảnh
│   │   └── PhotoGrid.tsx      # Grid responsive
│   └── ui/
│       ├── Spinner.tsx
│       ├── ErrorMessage.tsx
│       └── EndOfList.tsx
├── lib/
│   └── picsum.ts              # Helpers fetch API nội bộ
└── types/
    └── picsum.ts              # Kiểu dữ liệu PicsumPhoto
```

---

## 🔑 Công nghệ chính

- **Next.js 14 (App Router)** + **React 19**
- **TypeScript 5**
- **Tailwind CSS 4**
- **Next Image Optimization**
- **ESLint 9**
- **Lorem Picsum API**

---

## 📐 Đặc tả logic / UX nổi bật

1. **Infinite Scroll**

   - `IntersectionObserver` quan sát sentinel cuối trang.
   - `PAGE_LIMIT = 20`; nếu ít hơn limit → `hasMore = false`.
   - Spinner hiển thị cả lần load đầu và load tiếp theo.

2. **Chi tiết ảnh**

   - Server component gọi thẳng `https://picsum.photos/id/{id}/info`.
   - Nếu không tìm thấy → `notFound()` → trang 404 Việt hóa.
   - Tiêu đề & mô tả dùng placeholder vì API thiếu trường này.

3. **API nội bộ chống CORS**

   - Routes `/api/photos` và `/api/photos/:id` proxy dữ liệu, cache 60 giây.
   - Xử lý lỗi với status tương ứng, trả JSON thống nhất.

4. **UI thân thiện**
   - Grid responsive 3→6 cột tùy màn hình.
   - Card có hover lift nhẹ, dark mode support.
   - Trang chi tiết có nút tải xuống ảnh full size.

---

## 🧑‍💻 Đóng góp

PR và ý tưởng mới luôn được chào đón! Fork, tạo branch, gửi pull request theo quy trình chuẩn.

---

**Made with ❤️ using Next.js, TypeScript, and Tailwind CSS**
