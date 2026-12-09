import { ScrollView, StyleSheet, Text, View } from 'react-native';

// Dùng dữ liệu mẫu để quay demo mà không công khai thông tin cá nhân.
const profile = {
  name: 'Minh Anh',
  initials: 'MA',
  role: 'Sinh viên phát triển ứng dụng',
  phone: '+1 202 555 0142',
  email: 'minhanh@example.com',
};

export function MiCardScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <View style={styles.avatar} accessible={false} importantForAccessibility="no-hide-descendants">
          <Text style={styles.initials}>{profile.initials}</Text>
        </View>
        <Text accessibilityRole="header" style={styles.name}>{profile.name}</Text>
        <Text style={styles.role}>{profile.role}</Text>
        <View style={styles.divider} />
        <View style={styles.contact}>
          <Text style={styles.label}>Điện thoại</Text>
          <Text selectable style={styles.value}>{profile.phone}</Text>
        </View>
        <View style={styles.contact}>
          <Text style={styles.label}>Email</Text>
          <Text selectable style={styles.value}>{profile.email}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#172641' },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  card: {
    width: '100%',
    maxWidth: 420,
    borderRadius: 24,
    backgroundColor: '#F8F3EA',
    padding: 24,
    gap: 12,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#DDE4FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { color: '#293E77', fontSize: 26, fontWeight: '700' },
  name: { color: '#172641', fontSize: 34, fontWeight: '800' },
  role: { color: '#445371', fontSize: 16 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: '#A9B3C6', marginVertical: 6 },
  contact: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 12, gap: 4 },
  label: { color: '#445371', fontSize: 13, fontWeight: '600' },
  value: { color: '#172641', fontSize: 17 },
});
