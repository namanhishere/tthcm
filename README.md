# TTHCM Quiz — React + Material UI

Web quiz trắc nghiệm Tư tưởng Hồ Chí Minh, **thuần client, không backend**, dùng **React 19 + Vite + Material UI (MUI 9)**, xuất bản tĩnh lên GitHub Pages.

## Tính năng

- Chọn theo **chương** hoặc từng **sub-chương** theo đúng outline môn học; tick chương để chọn/bỏ cả chương.
- **Chọn tất cả** / **Bỏ chọn**; hiển thị số câu đang chọn theo thời gian thực.
- **Trộn câu hỏi** và **trộn đáp án** độc lập, mặc định bật, ghi nhớ bằng `localStorage`.
- Chọn đáp án → phản hồi đúng/sai ngay, hiện đáp án đúng; hỗ trợ phím tắt `A–D`, `1–4`, `Enter`.
- Kết quả: điểm, tỷ lệ, thống kê đúng/sai, ôn lại câu sai dạng accordion.
- **Làm lại đề này**, **Làm lại câu sai**, **Chọn chương khác**.
- Material UI: theme sáng/tối theo palette MUI, `AppBar`, `Paper`, `Button`, `Checkbox`, `Switch`, `Chip`, `LinearProgress`, `Alert`, `Dialog`, `Accordion`…
- Responsive từ 320px; có xác nhận khi thoát giữa bài.

## Chạy local

Yêu cầu Node.js **20.19+ hoặc 22.12+** (khuyến nghị Node 22/24).

```bash
npm install
npm run dev
# http://localhost:5173/
```

Build và xem bản production:

```bash
npm run build
npm run preview
```

`vite.config.js` đặt `base: './'` để bundle chạy được cả ở root và subpath GitHub Pages (`/<repo>/`).

## Dữ liệu

- Nguồn: 3 tệp CSV gốc — **164 dòng**.
- Đã lọc trùng còn **134 câu** (bỏ 30 dòng trong 20 nhóm): xem `dedupe-report.md`.
- Bộ câu hỏi cho web: `data/questions.json` (được Vite import trực tiếp).
- Bản CSV đã lọc: `data/questions.deduped.csv`.

Sinh lại dữ liệu sau khi sửa CSV hoặc quy tắc lọc:

```bash
npm run data
# tương đương: python3 scripts/build_quiz_data.py
```

Script ghi lại `data/questions.json`, `data/questions.deduped.csv`, `dedupe-report.md`.

## Deploy GitHub Pages

### Cách 1 — GitHub Actions (khuyến nghị)

Workflow có sẵn tại `.github/workflows/deploy.yml`:

1. Push toàn bộ mã nguồn lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
3. Mỗi lần push lên `main`, workflow tự chạy `npm ci`, `npm run build` và deploy thư mục `dist`.
4. Web chạy tại `https://<username>.github.io/<repo>/`.

### Custom domain `tthcm.namanhishere.com`

- Tệp `public/CNAME` chứa `tthcm.namanhishere.com`; Vite tự copy thành `dist/CNAME` khi build.
- Trong **Settings → Pages → Custom domain**, nhập `tthcm.namanhishere.com` → **Save**.
- Ở DNS (Cloudflare hoặc nhà cung cấp khác), tạo bản ghi:
  - **Type:** `CNAME`
  - **Name:** `tthcm`
  - **Target:** `namanhishere.github.io`
  - Nếu dùng Cloudflare: để **Proxy status = DNS only** (biểu tượng đám mây xám) để GitHub Pages xác minh domain và cấp HTTPS.
- Sau khi GitHub kiểm tra DNS thành công, bật **Enforce HTTPS**.
- Web chạy tại `https://tthcm.namanhishere.com/`.

### Cách 2 — Deploy thủ công thư mục `dist`

```bash
npm run build
# đưa nội dung thư mục dist/ lên nhánh gh-pages, ví dụ:
npx gh-pages -d dist
```

Sau đó chọn **Deploy from a branch → gh-pages → / (root)** trong Settings → Pages.

## Cấu trúc

```text
.
├── index.html                    # Vite entry + boot theme sớm
├── src/
│   ├── main.jsx
│   ├── App.jsx                   # state quiz, điều phối màn hình
│   ├── theme.js                  # MUI theme sáng/tối
│   ├── quiz-data.js              # import dữ liệu + logic chọn/trộn
│   └── components/
│       ├── AppHeader.jsx
│       ├── SetupView.jsx
│       ├── QuizView.jsx
│       ├── ResultView.jsx
│       ├── ExitDialog.jsx
│       └── AppFooter.jsx
├── data/
│   ├── questions.json
│   └── questions.deduped.csv
├── scripts/build_quiz_data.py
├── public/.nojekyll
├── public/CNAME                  # tthcm.namanhishere.com
├── .github/workflows/deploy.yml
├── dedupe-report.md
├── package.json
├── vite.config.js
└── README.md
```
