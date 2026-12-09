export function readMeasurement(input: string): number | null {
  const value = input.trim().replace(',', '.');
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(value)) return null;

  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
}

export function calculateBmi(heightCm: number, weightKg: number): number | null {
  // Đổi chiều cao từ cm sang m trước khi áp dụng công thức BMI.
  const heightMetres = heightCm / 100;
  const bmi = weightKg / heightMetres ** 2;
  return Number.isFinite(bmi) && bmi > 0 ? bmi : null;
}
