import type { ComponentType } from 'react';

import { IAmRichScreen } from './01-i-am-rich/IAmRichScreen';
import { MiCardScreen } from './02-micard/MiCardScreen';
import { DiceeScreen } from './03-dicee/DiceeScreen';
import { MagicEightBallScreen } from './04-magic-8-ball/MagicEightBallScreen';
import { XylophoneScreen } from './05-xylophone/XylophoneScreen';
import { QuizzlerScreen } from './06-quizzler/QuizzlerScreen';
import { DestiniScreen } from './07-destini/DestiniScreen';
import { BmiCalculatorScreen } from './08-bmi-calculator/BmiCalculatorScreen';
import { ClimaScreen } from './09-clima/ClimaScreen';

type Lab = {
  id: number;
  name: string;
  topic: string;
  screen?: ComponentType;
};

export const labs: Lab[] = [
  { id: 1, name: 'I Am Rich', topic: 'Màn hình đầu tiên', screen: IAmRichScreen },
  { id: 2, name: 'MiCard', topic: 'Danh thiếp cá nhân', screen: MiCardScreen },
  { id: 3, name: 'Dicee', topic: 'Gieo xúc xắc', screen: DiceeScreen },
  { id: 4, name: 'Magic 8 Ball', topic: 'Câu trả lời ngẫu nhiên', screen: MagicEightBallScreen },
  { id: 5, name: 'Xylophone', topic: 'Chơi các nốt nhạc', screen: XylophoneScreen },
  { id: 6, name: 'Quizzler', topic: 'Câu đố đúng sai', screen: QuizzlerScreen },
  { id: 7, name: 'Destini', topic: 'Câu chuyện theo lựa chọn', screen: DestiniScreen },
  { id: 8, name: 'BMI Calculator', topic: 'Tính chỉ số BMI', screen: BmiCalculatorScreen },
  { id: 9, name: 'Clima', topic: 'Xem thời tiết', screen: ClimaScreen },
];
