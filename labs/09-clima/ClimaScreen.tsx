import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { describeWeather, loadWeather, placeLabel, searchPlaces, type Place } from './weather';

type Weather = Awaited<ReturnType<typeof loadWeather>>;
type Result = { place: Place; weather: Weather };

export function ClimaScreen() {
  const [query, setQuery] = useState('');
  const [places, setPlaces] = useState<Place[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const request = useRef<AbortController | null>(null);

  useEffect(() => () => {
    request.current?.abort();
    request.current = null;
  }, []);

  async function run<T>(load: (signal: AbortSignal) => Promise<T>, onSuccess: (data: T) => void) {
    // Hủy yêu cầu cũ để kết quả đến muộn không ghi đè lựa chọn mới.
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort(), 12000);
    setLoading(true);
    setMessage('');

    try {
      const data = await load(controller.signal);
      if (request.current === controller) onSuccess(data);
    } catch {
      if (request.current === controller) setMessage('Không tải được dữ liệu. Kiểm tra kết nối rồi thử lại.');
    } finally {
      clearTimeout(timeout);
      if (request.current === controller) {
        request.current = null;
        setLoading(false);
      }
    }
  }

  function startSearch() {
    const name = query.trim();
    if (name.length < 2) {
      setMessage('Nhập ít nhất hai ký tự để tìm thành phố.');
      return;
    }
    setPlaces([]);
    setResult(null);
    void run((signal) => searchPlaces(name, signal), (matches) => {
      setPlaces(matches);
      if (!matches.length) setMessage('Không tìm thấy thành phố. Thử một tên khác.');
    });
  }

  function selectPlace(place: Place) {
    setResult(null);
    void run((signal) => loadWeather(place, signal), (weather) => {
      setResult({ place, weather });
    });
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text accessibilityRole="header" style={styles.title}>Clima</Text>
      <Text style={styles.meta}>Thời tiết hiện tại theo thành phố</Text>
      <TextInput
        accessibilityLabel="Tên thành phố"
        value={query}
        onChangeText={(value) => { setQuery(value); setMessage(''); }}
        onSubmitEditing={startSearch}
        returnKeyType="search"
        placeholder="Ví dụ: Hà Nội"
        placeholderTextColor="#526B7D"
        style={styles.input}
      />
      <Pressable accessibilityRole="button" onPress={startSearch} style={styles.search}>
        <Text style={styles.searchLabel}>Tìm thành phố</Text>
      </Pressable>
      {loading && <ActivityIndicator accessibilityLabel="Đang tải dữ liệu" color="#155477" />}
      {message !== '' && <Text accessibilityLiveRegion="polite" style={styles.meta}>{message}</Text>}
      {result && (
        <View style={styles.card}>
          <Text accessibilityRole="header" style={styles.placeLabel}>{placeLabel(result.place)}</Text>
          <Text style={styles.temperature}>{Math.round(result.weather.temperature_2m)} °C</Text>
          <Text style={styles.placeLabel}>{describeWeather(result.weather.weather_code)}</Text>
          <Text style={styles.meta}>Độ ẩm {result.weather.relative_humidity_2m}%</Text>
          <Text style={styles.meta}>Gió {result.weather.wind_speed_10m} km/h</Text>
          <Text style={styles.meta}>Giờ địa phương {result.weather.time.replace('T', ' · ')}</Text>
          <Text style={styles.meta}>Dữ liệu từ Open-Meteo</Text>
        </View>
      )}
      {places.map((place) => (
        <Pressable accessibilityRole="button" key={place.id} onPress={() => selectPlace(place)} style={styles.place}>
          <Text style={styles.placeLabel}>{placeLabel(place)}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#EAF5FC' },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', padding: 24, gap: 12 },
  title: { color: '#132F46', fontSize: 38, fontWeight: '800' },
  meta: { color: '#3B5D73', fontSize: 15 },
  input: { color: '#132F46', minHeight: 48, fontSize: 16, padding: 12, borderWidth: 1, borderColor: '#A6BECF', borderRadius: 12, backgroundColor: '#FFFFFF' },
  search: { minHeight: 48, justifyContent: 'center', borderRadius: 12, padding: 12, backgroundColor: '#155477' },
  searchLabel: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  place: { minHeight: 48, justifyContent: 'center', padding: 12, backgroundColor: '#D5EAF6', borderRadius: 12 },
  placeLabel: { color: '#132F46', fontSize: 17, fontWeight: '700' },
  card: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 16, gap: 8 },
  temperature: { color: '#155477', fontSize: 40, fontWeight: '800' },
});
