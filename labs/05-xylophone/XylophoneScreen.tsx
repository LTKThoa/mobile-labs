import { useAudioPlayer } from 'expo-audio';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

const notes = [
  { label: 'Đô', pitch: 'C4', color: '#F7B4AE', source: require('./sounds/c4.wav') },
  { label: 'Rê', pitch: 'D4', color: '#F9CBAB', source: require('./sounds/d4.wav') },
  { label: 'Mi', pitch: 'E4', color: '#F5E09F', source: require('./sounds/e4.wav') },
  { label: 'Fa', pitch: 'F4', color: '#CEE6AE', source: require('./sounds/f4.wav') },
  { label: 'Sol', pitch: 'G4', color: '#ABE1D2', source: require('./sounds/g4.wav') },
  { label: 'La', pitch: 'A4', color: '#B8D5F3', source: require('./sounds/a4.wav') },
  { label: 'Si', pitch: 'B4', color: '#D7C4FA', source: require('./sounds/b4.wav') },
];

type Note = (typeof notes)[number];

function NoteKey({ note, index }: { note: Note; index: number }) {
  // Mỗi phím có trình phát riêng để nhiều nốt có thể vang cùng lúc.
  const player = useAudioPlayer(note.source);

  async function playNote() {
    try {
      // Đưa âm thanh về đầu để bấm lại cùng một nốt vẫn nghe trọn tiếng gõ.
      await player.seekTo(0);
      player.play();
    } catch (error) {
      console.warn(`Không thể phát nốt ${note.label}.`, error);
    }
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Phát nốt ${note.label}`}
      onPress={playNote}
      style={({ pressed }) => [
        styles.key,
        { backgroundColor: note.color, marginHorizontal: index * 6 },
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.note}>{note.label}</Text>
      <Text style={styles.pitch}>{note.pitch}</Text>
    </Pressable>
  );
}

export function XylophoneScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={styles.title}>Xylophone</Text>
      <Text style={styles.instructions}>Chạm vào từng phím để chơi một nốt nhạc.</Text>
      {notes.map((note, index) => (
        <NoteKey key={note.pitch} note={note} index={index} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#171B32' },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    padding: 20,
    gap: 9,
  },
  title: { color: '#FFFFFF', fontSize: 38, fontWeight: '800', textAlign: 'center' },
  instructions: { color: '#D8DBEF', fontSize: 15, textAlign: 'center', marginBottom: 12 },
  key: {
    minHeight: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  pressed: { opacity: 0.78 },
  note: { color: '#211D35', fontSize: 19, fontWeight: '800' },
  pitch: { color: '#403954', fontSize: 14, fontWeight: '600' },
});
