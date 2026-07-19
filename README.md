# Wafer Tracker — Nhật ký rèn ngôn ngữ

Ứng dụng theo dõi tiến độ tự học Anh & Đức, giao diện lấy cảm hứng từ wafer bán dẫn.
Có thể chạy trực tiếp bằng trình duyệt (`index.html`) hoặc cài như phần mềm Windows (`.exe`).

## Cách 1 — Chạy ngay trong trình duyệt (không cần cài gì)

Mở trực tiếp file `index.html`, hoặc bật GitHub Pages cho repo này (Settings → Pages →
Branch: `main`, thư mục `/root`) rồi truy cập link được cấp.

## Cách 2 — Tải bản cài đặt Windows (.exe)

1. Vào tab **Releases** của repo này trên GitHub.
2. Tải file `Wafer-Tracker-Setup-x.x.x.exe` ở bản mới nhất.
3. Chạy file vừa tải, làm theo các bước cài đặt (có thể chọn nơi cài).
4. Mở "Wafer Tracker" từ Start Menu hoặc Desktop như một phần mềm bình thường.

> File `.exe` được GitHub Actions tự động build mỗi khi có tag mới (`v1.0.0`, `v1.1.0`,…) —
> xem mục "Phát hành bản mới" bên dưới.

## Phát triển / build thủ công

Yêu cầu: [Node.js](https://nodejs.org) bản LTS (≥ 18).

```bash
npm install       # cài Electron + electron-builder
npm start         # chạy thử app ở chế độ desktop, không cần build
npm run dist      # build ra file .exe (nằm trong thư mục release/)
```

## Phát hành bản mới lên GitHub (kích hoạt build .exe tự động)

```bash
git add .
git commit -m "Release v1.0.0"
git tag v1.0.0
git push origin main --tags
```

Sau khi push tag, mở tab **Actions** trên GitHub để theo dõi quá trình build (khoảng
3–5 phút). Khi xong, file `.exe` sẽ tự động được đính kèm vào **Releases** tương ứng
với tag đó — người dùng chỉ việc vào Releases và bấm Download.

## Cấu trúc dự án

```
├── index.html              # Toàn bộ giao diện + logic app (không đổi so với bản gốc)
├── main.js                 # Electron main process — mở index.html trong cửa sổ desktop
├── package.json            # Cấu hình npm scripts + electron-builder
├── build/icon.png          # Icon ứng dụng
└── .github/workflows/
    └── build.yml           # GitHub Actions: build .exe tự động khi push tag
```

## Lưu ý về dữ liệu

Ứng dụng lưu dữ liệu bằng `localStorage` và `IndexedDB` (cho file âm thanh đính kèm).
- Bản chạy trong trình duyệt: dữ liệu gắn theo trình duyệt/máy đó.
- Bản `.exe`: dữ liệu lưu riêng trong hồ sơ người dùng của ứng dụng Electron, độc lập
  với trình duyệt. Hai bản **không tự động đồng bộ** với nhau — dùng chức năng
  **Xuất/Nhập dữ liệu (JSON)** có sẵn trong app để chuyển dữ liệu qua lại khi cần.
