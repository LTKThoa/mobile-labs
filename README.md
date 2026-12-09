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
| 02 | MiCard | [Thư mục Lab 2](labs/02-micard/) | Chưa quay |
| 03 | Dicee | [Thư mục Lab 3](labs/03-dicee/) | Chưa quay |
| 04 | Magic 8 Ball | [Thư mục Lab 4](labs/04-magic-8-ball/) | Chưa quay |
| 05 | Xylophone | [Thư mục Lab 5](labs/05-xylophone/) | Chưa quay |
| 06 | Quizzler | [Thư mục Lab 6](labs/06-quizzler/) | Chưa quay |
| 07 | Destini | [Thư mục Lab 7](labs/07-destini/) | Chưa quay |
| 08 | BMI Calculator | [Thư mục Lab 8](labs/08-bmi-calculator/) | Chưa quay |
| 09 | Clima | [Thư mục Lab 9](labs/09-clima/) | [Video demo Lab 9](https://drive.google.com/drive/folders/1eD3M62U5aMgk9hZuob21Fqgnfl46syjS) |

Để quay Lab 1, mở app, chọn **I Am Rich**, giữ màn hình viên đá quý vài giây rồi nhấn **Danh sách bài** để trở về menu.

Để quay Lab 2, chọn **MiCard**, hiển thị danh thiếp với tên, vai trò, điện thoại và email mẫu rồi trở về danh sách bài.

## Kiểm tra mã nguồn

```sh
npm run typecheck
npm run bundle
```
