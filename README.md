# Resend.com Landing Page Clone

Dự án tái hiện landing page của **[Resend.com](https://resend.com)** (*Email for developers*) bằng **React (Vite)** và **SCSS Modules**, tuân thủ kiến trúc chia component độc lập theo từng khu vực (section), quy tắc đặt tên **BEM**, **Design Tokens (`_variables.scss`)**, và **Responsive Mixins (`_mixins.scss`)**.

---

## 1. Cấu trúc thư mục dự án

```text
website_frontend/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   ├── _variables.scss       # Design Tokens (màu sắc, font, spacing, radius, z-index, breakpoints)
    │   ├── _mixins.scss          # @mixin respond-to($breakpoint), container, flex-center, card-surface
    │   ├── _reset.scss           # CSS Reset hiện đại
    │   └── global.scss           # Import font chữ, reset & keyframes toàn cục
    └── components/
        ├── Header/               # Sticky glass navbar + dropdown Features + Mobile hamburger drawer
        │   ├── Header.jsx
        │   └── Header.module.scss
        ├── Hero/                 # Hero "Email for developers" + khối lập phương 3D CSS
        │   ├── Hero.jsx
        │   └── Hero.module.scss
        ├── TrustedBy/            # Lưới 12 logo đối tác
        │   ├── TrustedBy.jsx
        │   └── TrustedBy.module.scss
        ├── Features/             # Bento Grid 5 thẻ (Test Mode, Webhooks, Auth, Edge IPs, Analytics)
        │   ├── Features.jsx
        │   └── Features.module.scss
        ├── InteractiveDemo/      # Playground chuyển 6 SDK (Copy + Run Test) & React Email Preview
        │   ├── InteractiveDemo.jsx
        │   └── InteractiveDemo.module.scss
        ├── Testimonials/         # Lưới 6 đánh giá từ kỹ sư & founder
        │   ├── Testimonials.jsx
        │   └── Testimonials.module.scss
        ├── CTA/                  # Khối kêu gọi hành động cuối trang
        │   ├── CTA.jsx
        │   └── CTA.module.scss
        └── Footer/               # Chân trang 4 cột + trạng thái hệ thống + chứng chỉ
            ├── Footer.jsx
            └── Footer.module.scss
```

---

## 2. Chạy dự án

```bash
npm install
npm run dev
npm run build
```

---

## 3. Quy chuẩn kỹ thuật

- **2 file/component**: Mỗi thư mục trong `src/components/` chỉ gồm `[ComponentName].jsx` và `[ComponentName].module.scss`, tự chứa dữ liệu bên trong để tách nhánh Pull Request không bị conflict.
- **BEM + SCSS nesting ≤ 3 cấp**: Mọi class theo dạng `.block`, `.block__element`, `.block__element--modifier`.
- **Responsive `@mixin respond-to($breakpoint)`**:
  - `mobile`: `< 768px`
  - `tablet`: `768px – 1024px`
  - `desktop`: `> 1024px`

---

## 4. Chia nhánh Pull Request theo khu vực

- `feature/header` (`src/components/Header/`)
- `feature/hero` (`src/components/Hero/`)
- `feature/trusted-by` (`src/components/TrustedBy/`)
- `feature/features` (`src/components/Features/`)
- `feature/interactive-demo` (`src/components/InteractiveDemo/`)
- `feature/testimonials` (`src/components/Testimonials/`)
- `feature/cta` (`src/components/CTA/`)
- `feature/footer` (`src/components/Footer/`)

---

## 5. Push lên GitHub & mở link trực tiếp (GitHub Pages)

Dự án đã cấu hình sẵn `base: './'` trong `vite.config.js` và workflow tự động deploy trong `.github/workflows/deploy.yml`.

1. Tạo một repository mới (trống, không tick README/gitignore) trên GitHub.
2. Kết nối remote và push nhánh `main`:
   ```bash
   git remote add origin https://github.com/<username>/<ten-repo>.git
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
4. Sau khoảng 1 phút, trang web sẽ chạy trực tiếp tại:
   `https://<username>.github.io/<ten-repo>/`
