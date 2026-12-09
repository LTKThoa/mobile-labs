import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

// Mỗi mặt chọn các vị trí chấm trên lưới 3 × 3, đếm từ ô trên cùng bên trái.
const faces = [
  [4],
  [0, 8],
  [0, 4, 8],
  [0, 2, 6, 8],
  [0, 2, 4, 6, 8],
  [0, 2, 3, 5, 6, 8],
];
const positions = Array.from({ length: 9 }, (_, position) => position);

function Dice({ value, label }: { value: number; label: string }) {
  const visibleDots = faces[value - 1];

  return (
    <View accessible accessibilityRole="image" accessibilityLabel={`${label}, ${value} chấm`} style={styles.die}>
      {positions.map((position) => (
        <View key={position} style={styles.cell}>
          {visibleDots.includes(position) && <View style={styles.dot} />}
        </View>
      ))}
    </View>
  );
}

function rollDie() {
  // Math.random() cho số từ 0 đến dưới 1, nên kết quả sau khi đổi là từ 1 đến 6.
  return Math.floor(Math.random() * 6) + 1;
}

export function DiceeScreen() {
  const [[first, second], setDice] = useState<[number, number]>([1, 1]);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={styles.title}>Dicee</Text>
      <View style={styles.dice}>
        <Dice value={first} label="Xúc xắc thứ nhất" />
        <Dice value={second} label="Xúc xắc thứ hai" />
      </View>
      <Text accessibilityLiveRegion="polite" style={styles.total}>Tổng điểm {first + second}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => setDice([rollDie(), rollDie()])}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Gieo xúc xắc</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FBECE4' },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 24 },
  title: { color: '#522718', fontSize: 42, fontWeight: '800' },
  dice: { width: '100%', maxWidth: 296, flexDirection: 'row', justifyContent: 'center', gap: 16 },
  die: {
    width: '44%',
    aspectRatio: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E3BFB0',
    backgroundColor: '#FFFFFF',
    padding: 12,
  },
  cell: { flexBasis: '33.333%', height: '33.333%', alignItems: 'center', justifyContent: 'center' },
  dot: { width: '48%', aspectRatio: 1, borderRadius: 50, backgroundColor: '#A73F25' },
  total: { color: '#663929', fontSize: 18, fontWeight: '600' },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#87321E',
  },
  pressed: { backgroundColor: '#6E2717' },
  buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 16, textAlign: 'center' },
});
