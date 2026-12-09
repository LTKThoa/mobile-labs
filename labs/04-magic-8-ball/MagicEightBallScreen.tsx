import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const answers = [
  'Có, cứ thử xem!',
  'Khả năng cao là có.',
  'Có thể, hãy cho mình thêm thời gian.',
  'Chưa chắc. Hỏi lại sau nhé!',
  'Có lẽ chưa phải lúc.',
  'Lần này là không.',
];

export function MagicEightBallScreen() {
  const [answerIndex, setAnswerIndex] = useState<number | null>(null);
  const answer = answerIndex === null ? null : answers[answerIndex];

  function revealAnswer() {
    setAnswerIndex((previous) => {
      if (previous === null) return Math.floor(Math.random() * answers.length);

      // Chọn trong các câu còn lại để hai lượt liên tiếp luôn khác nhau.
      const next = Math.floor(Math.random() * (answers.length - 1));
      return next >= previous ? next + 1 : next;
    });
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={styles.title}>Magic 8 Ball</Text>
      <Text style={styles.instructions}>Nghĩ về một câu hỏi có hoặc không, rồi chạm vào quả cầu.</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Chạm quả cầu để xem câu trả lời"
        onPress={revealAnswer}
        style={({ pressed }) => [styles.ball, pressed && styles.pressed]}
      >
        <View style={styles.center}>
          <Text maxFontSizeMultiplier={1.3} style={styles.number}>8</Text>
        </View>
      </Pressable>
      <View style={styles.answerBox}>
        <Text accessibilityLiveRegion="polite" style={styles.answer}>
          {answer ?? 'Câu trả lời sẽ hiện ở đây.'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#ECEAF8' },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 24 },
  title: { color: '#262044', fontSize: 36, fontWeight: '800', textAlign: 'center' },
  instructions: { color: '#4F466E', fontSize: 16, lineHeight: 24, textAlign: 'center', maxWidth: 320 },
  ball: {
    width: '68%',
    maxWidth: 220,
    aspectRatio: 1,
    borderRadius: 110,
    backgroundColor: '#272043',
    borderWidth: 5,
    borderColor: '#443966',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { backgroundColor: '#42356B' },
  center: {
    width: '47%',
    aspectRatio: 1,
    borderRadius: 60,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: { color: '#272043', fontSize: 44, fontWeight: '800' },
  answerBox: {
    width: '100%',
    maxWidth: 360,
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  answer: { color: '#372B59', fontSize: 18, lineHeight: 26, fontWeight: '600', textAlign: 'center' },
});
