import { ScrollView, StyleSheet, Text, View } from 'react-native';

export function IAmRichScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.medallion} accessible accessibilityRole="image" accessibilityLabel="Viên đá quý">
        {/* Xoay hình vuông rồi xếp bốn mảng màu để tạo mặt cắt của viên đá. */}
        <View style={styles.gem}>
          <View style={[styles.facet, { backgroundColor: '#E6FFF2' }]} />
          <View style={[styles.facet, { backgroundColor: '#8CE3B9' }]} />
          <View style={[styles.facet, { backgroundColor: '#52BF91' }]} />
          <View style={[styles.facet, { backgroundColor: '#296F59' }]} />
        </View>
      </View>
      <Text accessibilityRole="header" style={styles.title}>I Am Rich</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#10251E' },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', gap: 34, padding: 24 },
  medallion: {
    width: 204,
    height: 204,
    borderRadius: 102,
    borderWidth: 1,
    borderColor: '#3C705F',
    backgroundColor: '#19382D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gem: {
    width: 96,
    height: 96,
    flexDirection: 'row',
    flexWrap: 'wrap',
    transform: [{ rotate: '45deg' }],
  },
  facet: { width: 48, height: 48 },
  title: { color: '#E6FFF2', fontSize: 42, fontWeight: '700', textAlign: 'center' },
});
