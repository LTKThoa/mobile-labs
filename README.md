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
| 03 | Dicee | Chưa triển khai | — |
| 04 | Magic 8 Ball | Chưa triển khai | — |
| 05 | Xylophone | Chưa triển khai | — |
| 06 | Quizzler | Chưa triển khai | — |
| 07 | Destini | Chưa triển khai | — |
| 08 | BMI Calculator | Chưa triển khai | — |
| 09 | Clima | Chưa triển khai | — |

## Mô tả bài thực hành

### Lab 1 – I Am Rich

- **Mục tiêu:** Làm quen với cách tạo và định kiểu một màn hình tĩnh trong React Native.
- **Nội dung:** Màn hình hiển thị tiêu đề “I Am Rich” và hình viên đá quý ở giữa. Viên đá được tạo bằng các thành phần `View` xếp cạnh nhau và xoay 45 độ. Bài sử dụng `Text` để hiển thị tiêu đề và `StyleSheet` để định kiểu, căn giữa các thành phần.
- **Demo:** Trong Expo Go, chọn **I Am Rich**, giữ màn hình vài giây rồi nhấn **Danh sách bài** để quay lại menu.

### Lab 2 – MiCard

- **Mục tiêu:** Thực hành bố cục bằng Flexbox và kết hợp các thành phần React Native để tạo danh thiếp cá nhân.
- **Nội dung:** Danh thiếp hiển thị ảnh đại diện dạng chữ cái, tên, vai trò, số điện thoại và email mẫu. Bài sử dụng `View` để nhóm các phần trên danh thiếp, `Text` để hiển thị thông tin, và `ScrollView` để nội dung có thể cuộn khi cần.
- **Demo:** Trong Expo Go, chọn **MiCard**, hiển thị danh thiếp và các thông tin liên hệ mẫu rồi nhấn **Danh sách bài**.

## Kiểm tra mã nguồn

```sh
npm run typecheck
npm run bundle
```
