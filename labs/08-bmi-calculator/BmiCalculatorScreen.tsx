import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { calculateBmi, readMeasurement } from './bmi';

export function BmiCalculatorScreen() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const heightCm = readMeasurement(height);
  const weightKg = readMeasurement(weight);
  const bmi = heightCm !== null && weightKg !== null ? calculateBmi(heightCm, weightKg) : null;

  function fillExample() {
    setHeight('170');
    setWeight('65');
    setSubmitted(false);
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text accessibilityRole="header" style={styles.title}>BMI Calculator</Text>
      <Text style={styles.description}>Tính BMI từ chiều cao và cân nặng.</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Chiều cao (cm)</Text>
        <TextInput
          accessibilityLabel="Chiều cao tính bằng xăng-ti-mét"
          value={height}
          onChangeText={(value) => { setHeight(value); setSubmitted(false); }}
          keyboardType="decimal-pad"
          placeholder="Ví dụ 170"
          placeholderTextColor="#566B78"
          style={styles.input}
        />
        <Text style={styles.label}>Cân nặng (kg)</Text>
        <TextInput
          accessibilityLabel="Cân nặng tính bằng ki-lô-gam"
          value={weight}
          onChangeText={(value) => { setWeight(value); setSubmitted(false); }}
          keyboardType="decimal-pad"
          placeholder="Ví dụ 65"
          placeholderTextColor="#566B78"
          style={styles.input}
        />
        <Pressable accessibilityRole="button" onPress={fillExample} style={styles.sample}>
          <Text style={styles.sampleLabel}>Điền số liệu mẫu</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => setSubmitted(true)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonLabel}>Tính BMI</Text>
        </Pressable>
      </View>

      {submitted && (
        <View style={styles.result}>
          <Text accessibilityLiveRegion="polite" style={styles.resultText}>
            {bmi === null
              ? 'Hãy nhập chiều cao và cân nặng là hai số dương hợp lệ.'
              : `BMI: ${bmi.toLocaleString('vi-VN', { maximumFractionDigits: 1, minimumFractionDigits: 1 })} kg/m²`}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#E9F3F3' },
  content: { flexGrow: 1, justifyContent: 'center', width: '100%', maxWidth: 500, alignSelf: 'center', gap: 12, padding: 24 },
  title: { color: '#123439', fontSize: 34, fontWeight: '800' },
  description: { color: '#406266', fontSize: 16 },
  form: { backgroundColor: '#FFFFFF', padding: 18, borderRadius: 18, gap: 10 },
  label: { color: '#123439', fontSize: 15, fontWeight: '700' },
  input: { color: '#123439', fontSize: 17, borderWidth: 1, borderColor: '#9AB9BB', borderRadius: 10, minHeight: 48, padding: 12 },
  sample: { minHeight: 48, justifyContent: 'center', alignSelf: 'flex-start' },
  sampleLabel: { color: '#186065', fontSize: 16, fontWeight: '700' },
  button: { minHeight: 48, justifyContent: 'center', backgroundColor: '#165357', padding: 12, borderRadius: 12 },
  pressed: { backgroundColor: '#0E4347' },
  buttonLabel: { color: '#FFFFFF', fontSize: 17, textAlign: 'center', fontWeight: '700' },
  result: { borderRadius: 12, backgroundColor: '#CFE8E7', padding: 16 },
  resultText: { color: '#123439', fontSize: 17, fontWeight: '700' },
});
