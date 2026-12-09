type Question = {
  text: string;
  isTrue: boolean;
  explanation: string;
};

// Tách dữ liệu câu hỏi khỏi màn hình để dễ thêm và sửa nội dung.
export const questions: readonly [Question, ...Question[]] = [
  { text: 'Mặt Trời là một ngôi sao.', isTrue: true, explanation: 'Mặt Trời là ngôi sao ở trung tâm Hệ Mặt Trời.' },
  { text: 'Số 9 là số nguyên tố.', isTrue: false, explanation: 'Số 9 chia hết cho 3 nên không phải số nguyên tố.' },
  { text: 'Một hình vuông có bốn cạnh bằng nhau.', isTrue: true, explanation: 'Cả bốn cạnh của hình vuông có cùng độ dài.' },
  { text: 'Trái Đất có hai vệ tinh tự nhiên.', isTrue: false, explanation: 'Mặt Trăng là vệ tinh tự nhiên duy nhất của Trái Đất.' },
  { text: 'Một giờ có 60 phút.', isTrue: true, explanation: 'Mỗi giờ được chia thành 60 phút.' },
];
