import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { questions } from './questions';

function QuizButton({ children, onPress, secondary = false }: {
  children: ReactNode;
  onPress: () => void;
  secondary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, secondary && styles.secondary, pressed && styles.pressed]}
    >
      <Text style={[styles.buttonText, secondary && styles.secondaryText]}>{children}</Text>
    </Pressable>
  );
}

export function QuizzlerScreen() {
  const [responses, setResponses] = useState<boolean[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const question = questions[questionIndex];
  const response = responses[questionIndex];
  const score = responses.filter((answer, index) => answer === questions[index].isTrue).length;

  function submitAnswer(answer: boolean) {
    // Kiểm tra trong hàm cập nhật để một lần bấm nhanh không ghi thêm đáp án.
    setResponses((previous) => previous.length === questionIndex ? [...previous, answer] : previous);
  }

  function restart() {
    setResponses([]);
    setQuestionIndex(0);
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={styles.title}>Quizzler</Text>
      {question ? (
        <>
          <Text style={styles.progress}>Câu {questionIndex + 1}/{questions.length}</Text>
          <View style={styles.card}>
            <Text style={styles.question}>{question.text}</Text>
          </View>
          {response === undefined ? (
            <View style={styles.choices}>
              <QuizButton onPress={() => submitAnswer(true)}>Đúng</QuizButton>
              <QuizButton secondary onPress={() => submitAnswer(false)}>Sai</QuizButton>
            </View>
          ) : (
            <>
              <Text accessibilityLiveRegion="polite" style={styles.feedback}>
                {response === question.isTrue ? 'Chính xác!' : 'Chưa đúng.'}{' '}{question.explanation}
              </Text>
              <QuizButton onPress={() => setQuestionIndex(questionIndex + 1)}>
                {questionIndex + 1 === questions.length ? 'Xem kết quả' : 'Câu tiếp theo'}
              </QuizButton>
            </>
          )}
        </>
      ) : (
        <>
          <View style={styles.card}>
            <Text accessibilityLiveRegion="polite" style={styles.question}>
              Bạn trả lời đúng {score}/{questions.length} câu.
            </Text>
          </View>
          <QuizButton onPress={restart}>Chơi lại</QuizButton>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#ECF4FA' },
  content: { flexGrow: 1, justifyContent: 'center', gap: 16, padding: 24, width: '100%', maxWidth: 540, alignSelf: 'center' },
  title: { color: '#112B41', fontSize: 38, fontWeight: '800' },
  progress: { color: '#465E72', fontSize: 16, fontWeight: '600' },
  card: { borderRadius: 20, backgroundColor: '#FFFFFF', padding: 22 },
  question: { color: '#112B41', fontSize: 24, fontWeight: '700' },
  choices: { flexDirection: 'row', gap: 12 },
  button: { flexGrow: 1, minHeight: 48, justifyContent: 'center', padding: 12, borderRadius: 12, backgroundColor: '#155477' },
  secondary: { backgroundColor: '#D9E8F2' },
  pressed: { opacity: 0.8 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', textAlign: 'center' },
  secondaryText: { color: '#112B41' },
  feedback: { color: '#294C65', fontSize: 16, lineHeight: 24 },
});
