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
| 01 | I Am Rich | [Thư mục Lab 1](labs/01-i-am-rich/) | [Video demo Lab 1](https://drive.google.com/file/d/1oIfkZtnMSinYx3ccI53v8xgTxXCInRNo/view?usp=drive_link) |
| 02 | MiCard | [Thư mục Lab 2](labs/02-micard/) | [Video demo Lab 2](https://drive.google.com/file/d/1MZHt5vlxO2Df8hHn8I2mrudADRV4KLsV/view?usp=drive_link) |
| 03 | Dicee | [Thư mục Lab 3](labs/03-dicee/) | [Video demo Lab 3](https://drive.google.com/file/d/16UdCVFT_3k-74bALJcZLMwqKkaFy5eWM/view?usp=sharing) |
| 04 | Magic 8 Ball | [Thư mục Lab 4](labs/04-magic-8-ball/) | [Video demo Lab 4](https://drive.google.com/file/d/1gplsdfj4kujrDLkUbfxD7JwQJHN6l343/view?usp=drive_link) |
| 05 | Xylophone | [Thư mục Lab 5](labs/05-xylophone/) | [Video demo Lab 5](https://drive.google.com/file/d/1C-oDve-4ZTLMyAd0W6ij5EzogTfaGZwx/view?usp=drive_link) |
| 06 | Quizzler | [Thư mục Lab 6](labs/06-quizzler/) | [Video demo Lab 6](https://drive.google.com/file/d/1Dg0bltfZDByQadvTeClwQP1SnB5UIAbm/view?usp=drive_link) |
| 07 | Destini | [Thư mục Lab 7](labs/07-destini/) | [Video demo Lab 7](https://drive.google.com/file/d/1L0wF-QNaS69RaqO88sh92N1Wv4bekw6g/view?usp=drive_link) |
| 08 | BMI Calculator | [Thư mục Lab 8](labs/08-bmi-calculator/) | [Video demo Lab 8](https://drive.google.com/file/d/1zpXM35eKPP7wfTaGzVDH8IWaaggzGJFd/view?usp=drive_link) |
| 09 | Clima | [Thư mục Lab 9](labs/09-clima/) | [Video demo Lab 9](https://drive.google.com/file/d/1OeyYqN9lhIhI6wapAq1j0Faor9F9vrAP/view?usp=drive_link) |

Để quay Lab 1, mở app, chọn **I Am Rich**, giữ màn hình viên đá quý vài giây rồi nhấn **Danh sách bài** để trở về menu.

Để quay Lab 2, chọn **MiCard**, hiển thị danh thiếp với tên, vai trò, điện thoại và email mẫu rồi trở về danh sách bài.

## Kiểm tra mã nguồn

```sh
npm run typecheck
npm run bundle
```
