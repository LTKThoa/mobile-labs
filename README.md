# Mobile Labs

Bộ bài thực hành React Native và TypeScript. Mở danh sách bài trong cùng một app Expo.

## Chạy bằng Expo Go

Dùng Node.js 22 LTS (từ 22.13) và Expo Go hỗ trợ SDK 58. Kết nối điện thoại và máy tính vào cùng mạng Wi-Fi.

```sh
npm install
npm start
```

Quét mã QR bằng Expo Go trên Android hoặc Camera trên iOS. Nếu mạng nội bộ chặn kết nối giữa hai thiết bị, thử `npm start -- --tunnel`.

## Danh sách nộp bài

| Lab | Tên bài | Mã nguồn | Video demo |
| --- | --- | --- | --- |
| 01 | I Am Rich | [Thư mục Lab 1](labs/01-i-am-rich/) | Chưa quay |
| 02 | MiCard | Chưa triển khai | — |
| 03 | Dicee | Chưa triển khai | — |
| 04 | Magic 8 Ball | Chưa triển khai | — |
| 05 | Xylophone | Chưa triển khai | — |
| 06 | Quizzler | Chưa triển khai | — |
| 07 | Destini | Chưa triển khai | — |
| 08 | BMI Calculator | Chưa triển khai | — |
| 09 | Clima | Chưa triển khai | — |

Để quay Lab 1, mở app, chọn **I Am Rich**, giữ màn hình viên đá quý vài giây rồi nhấn **Danh sách bài** để trở về menu.

## Kiểm tra mã nguồn

```sh
npm run typecheck
npm run bundle
```
