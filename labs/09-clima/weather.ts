export type Place = {
  id: number;
  name: string;
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
};

type CurrentWeather = {
  temperature_2m: number;
  relative_humidity_2m: number;
  wind_speed_10m: number;
  weather_code: number;
  time: string;
};

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Open-Meteo: HTTP ${response.status}`);
  return response.json();
}

export async function searchPlaces(query: string, signal: AbortSignal): Promise<Place[]> {
  const data = await getJson<{ results?: Place[] }>(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=vi`,
    signal,
  );
  return data.results ?? [];
}

export async function loadWeather(place: Place, signal: AbortSignal): Promise<CurrentWeather> {
  // Dùng tọa độ của địa điểm đã chọn để tránh nhầm các thành phố trùng tên.
  const data = await getJson<{ current?: CurrentWeather }>(
    'https://api.open-meteo.com/v1/forecast'
      + `?latitude=${place.latitude}&longitude=${place.longitude}`
      + '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code'
      + '&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto',
    signal,
  );
  const current = data.current;
  if (!current || ![
    current.temperature_2m, current.relative_humidity_2m, current.wind_speed_10m, current.weather_code,
  ].every(Number.isFinite) || typeof current.time !== 'string') {
    throw new Error('Dữ liệu thời tiết không đầy đủ.');
  }
  return current;
}

export function describeWeather(code: number): string {
  if (code === 0) return 'Trời quang';
  if ([1, 2, 3].includes(code)) return 'Có mây';
  if ([45, 48].includes(code)) return 'Sương mù';
  if ([51, 53, 55, 56, 57].includes(code)) return 'Mưa phùn';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Có mưa';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Có tuyết';
  if ([95, 96, 99].includes(code)) return 'Có dông';
  return 'Chưa có mô tả';
}

export function placeLabel({ name, admin1, country }: Place): string {
  return [...new Set([name, admin1, country].filter(Boolean))].join(', ');
}
