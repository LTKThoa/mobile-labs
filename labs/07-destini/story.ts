type SceneId = 'station' | 'platform' | 'workshop' | 'garden' | 'gallery' | 'departure';

type Scene = {
  title: string;
  text: string;
  choices: readonly { label: string; next: SceneId }[];
};

export const firstScene: SceneId = 'station';

// Mỗi lựa chọn trỏ đến một cảnh. Cảnh không có lựa chọn là một kết thúc.
export const story: Record<SceneId, Scene> = {
  station: {
    title: 'Ga mưa',
    text: 'Chuyến tàu của bạn bị hoãn vì mưa. Trên ghế chờ có một vé giấy vẽ hình chiếc lá. Bên dưới là dòng chữ: “Ghé thăm khu vườn trước khi tàu đến”.',
    choices: [
      { label: 'Tìm dấu chiếc lá trên sân ga', next: 'platform' },
      { label: 'Hỏi người trực ga về tấm vé', next: 'workshop' },
    ],
  },
  platform: {
    title: 'Dấu lá trên tường',
    text: 'Cuối sân ga, hình chiếc lá trên tường chỉ về một lối đi có mái che. Đúng lúc đó, loa thông báo chuyến tàu sắp đến.',
    choices: [
      { label: 'Đi theo lối có mái che', next: 'garden' },
      { label: 'Quay lại đợi tàu', next: 'departure' },
    ],
  },
  workshop: {
    title: 'Xưởng làm vé',
    text: 'Người trực ga kể rằng các bạn nhỏ trong khu phố đã tự in những tấm vé. Cô mời bạn ghé xem bản in hoặc đi cùng cô ra khu vườn.',
    choices: [
      { label: 'Xem bộ sưu tập vé giấy', next: 'gallery' },
      { label: 'Cùng cô ra khu vườn', next: 'garden' },
    ],
  },
  garden: {
    title: 'Khu vườn trên sân thượng',
    text: 'Lối đi dẫn lên một khu vườn đầy rau thơm. Bạn phụ tưới cây, nhận một gói hạt giống rồi kịp trở về trước khi tàu rời ga.',
    choices: [],
  },
  gallery: {
    title: 'Chiếc vé của riêng bạn',
    text: 'Bạn in một tấm vé mới với hình giọt mưa và treo nó cạnh bộ sưu tập. Lần sau ghé ga, bạn sẽ mang theo một bức vẽ nữa.',
    choices: [],
  },
  departure: {
    title: 'Chuyến đi tiếp tục',
    text: 'Bạn lên tàu và cất tấm vé hình chiếc lá vào sổ tay. Qua cửa kính, bạn thấy những chậu cây trên mái ga và quyết định lần sau sẽ ghé thăm.',
    choices: [],
  },
};
