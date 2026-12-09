import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { BackHandler, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { labs } from './labs';

export default function App() {
  const [activeLab, setActiveLab] = useState<number | null>(null);
  const selectedLab = labs.find((lab) => lab.id === activeLab);
  const Screen = selectedLab?.screen;

  useEffect(() => {
    if (activeLab === null) return;

    // Khi đang mở một bài, nút Back của Android trở về danh sách.
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setActiveLab(null);
      return true;
    });

    return () => subscription.remove();
  }, [activeLab]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.page}>
        <StatusBar style="dark" />
        {Screen ? (
          <>
            <View style={styles.toolbar}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setActiveLab(null)}
                style={({ pressed }) => [styles.back, pressed && styles.pressed]}
              >
                <Text style={styles.backLabel}>‹  Danh sách bài</Text>
              </Pressable>
              <Text style={styles.number}>Lab {activeLab}</Text>
            </View>
            <Screen />
          </>
        ) : (
          <ScrollView contentContainerStyle={styles.content}>
            <Text accessibilityRole="header" style={styles.title}>Mobile Labs</Text>
            <Text style={styles.subtitle}>Bài thực hành React Native</Text>
            {labs.map(({ id, name, topic, screen }) => (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: !screen }}
                accessibilityLabel={`Lab ${id}, ${name}${screen ? '' : ', chưa có demo'}`}
                disabled={!screen}
                key={id}
                onPress={() => setActiveLab(id)}
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
              >
                <Text style={styles.number}>{String(id).padStart(2, '0')}</Text>
                <View style={styles.details}>
                  <Text style={styles.name}>{name}</Text>
                  <Text style={styles.subtitle}>{topic}</Text>
                </View>
                <Text style={screen ? styles.link : styles.status}>
                  {screen ? 'Mở bài ›' : 'Chưa có demo'}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F4F7F2' },
  content: { padding: 20, gap: 12, width: '100%', maxWidth: 640, alignSelf: 'center' },
  title: { color: '#14261C', fontWeight: '800', fontSize: 36 },
  subtitle: { color: '#526357', fontSize: 14 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE5DC',
    backgroundColor: '#FFFFFF',
  },
  details: { flex: 1, gap: 3 },
  name: { color: '#14261C', fontSize: 17, fontWeight: '700' },
  number: { color: '#435D4D', fontSize: 14, fontVariant: ['tabular-nums'] },
  link: { color: '#1B6644', fontSize: 13, fontWeight: '700' },
  status: { color: '#526357', fontSize: 12 },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#DCE5DC',
  },
  back: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 8, borderRadius: 8 },
  backLabel: { color: '#1B6644', fontSize: 16, fontWeight: '600' },
  pressed: { backgroundColor: '#E3EEE4' },
});
