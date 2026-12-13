# CrossDesk Web Client tiếng Việt

Bản này dựa trên mã nguồn [kunkundi/crossdesk-web-client](https://github.com/kunkundi/crossdesk-web-client) (LGPL-3.0). Giao diện trang được dịch sang tiếng Việt bằng `vi.js` và `vi_translations.json`. Bảng dịch nằm sẵn trong trang; trình duyệt không gửi nội dung tới dịch vụ dịch khi dùng. Bản dịch ban đầu có hỗ trợ dịch máy nên cần rà soát thuật ngữ trước khi phát hành rộng rãi.

Trang dùng máy chủ signaling/STUN công cộng mặc định của CrossDesk (`api.crossdesk.cn`). [CrossDesk desktop](https://github.com/kunkundi/crossdesk/releases) trên máy được điều khiển cũng phải dùng máy chủ mặc định để kết nối bằng ID. Cách dùng này không cần VPS hoặc tên miền riêng.

## Tự động đăng bằng GitHub và Cloudflare Pages

1. Trong Cloudflare, mở **Workers & Pages → Create → Pages → Connect to Git** và chọn kho GitHub chứa bản Việt hóa này.
2. Chọn nhánh `main`, preset **None**, đặt **Build command** là `node scripts/package-vi.mjs` và **Build output directory** là `dist`. Lệnh này chỉ chép các tệp tĩnh cần dùng; không cần cài npm.
3. Sau lần đăng đầu tiên, mở địa chỉ `*.pages.dev` Cloudflare cấp. Các commit mới vào `main` sẽ kích hoạt lần đăng tiếp theo qua kết nối GitHub.
4. Mở trang, kiểm tra giao diện tiếng Việt và thử kết nối bằng ID/mật khẩu của máy chạy CrossDesk desktop. Chỉ kết nối thật mới xác minh được đường truyền WebRTC.

Trang cần HTTPS để dùng đầy đủ tính năng trình duyệt. Nếu sau này đổi sang máy chủ riêng, chèn `window.CROSSDESK_CONFIG` theo [hướng dẫn upstream](https://github.com/kunkundi/crossdesk-web-client/blob/main/docs/DEPLOYMENT_EN.md#configuration) trước khi tải `web_client.js`.
