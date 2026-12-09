import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { firstScene, story } from './story';

export function DestiniScreen() {
  const [sceneId, setSceneId] = useState<keyof typeof story>(firstScene);
  const scene = story[sceneId];
  const isEnding = scene.choices.length === 0;
  const actions = isEnding ? [{ label: 'Chơi lại', next: firstScene }] : scene.choices;

  return (
    <ScrollView key={sceneId} style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.series}>{isEnding ? 'Destini · Kết thúc' : 'Destini'}</Text>
      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.title}>{scene.title}</Text>
        <Text style={styles.story}>{scene.text}</Text>
      </View>
      {actions.map(({ label, next }) => (
        <Pressable
          accessibilityRole="button"
          key={label}
          onPress={() => setSceneId(next)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonLabel}>{label}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#172D29' },
  content: { flexGrow: 1, justifyContent: 'center', width: '100%', maxWidth: 560, alignSelf: 'center', padding: 24, gap: 14 },
  series: { color: '#C4DFD3', fontSize: 15, fontWeight: '700' },
  card: { backgroundColor: '#FFF8E8', borderRadius: 20, gap: 12, padding: 22 },
  title: { color: '#142D26', fontSize: 30, fontWeight: '800' },
  story: { color: '#354D45', fontSize: 17, lineHeight: 26 },
  button: { minHeight: 48, justifyContent: 'center', backgroundColor: '#BDE5CB', padding: 14, borderRadius: 12 },
  pressed: { backgroundColor: '#96CEAE' },
  buttonLabel: { color: '#15342A', fontSize: 16, fontWeight: '700' },
});
