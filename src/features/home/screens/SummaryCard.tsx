import { View, Text, StyleSheet } from 'react-native';

export default function SummaryCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#2e7d32',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
  },
  title: {
    color: '#c8e6c9',
    fontSize: 14,
  },
  value: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 8,
  },
});
