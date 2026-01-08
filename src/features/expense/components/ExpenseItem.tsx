import { memo } from 'react';
import { View, Text, TouchableOpacity, Pressable, StyleSheet } from 'react-native';
import { Expense } from '@/features/expense/types';
import { useNavigation } from '@react-navigation/native';

function ExpenseItem({ expense }: { expense: Expense }) {
    const navigation = useNavigation<any>();
  return (
   <Pressable
      onPress={() => navigation.navigate('EditExpense', { expense })}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.left}>
        <Text style={styles.title}>{expense.title}</Text>
        <Text style={styles.category}>{expense.category}</Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.amount}>Rp {expense.amount.toLocaleString()}</Text>
        <Text style={styles.date}>
          {new Date(expense.date).toLocaleDateString()}
        </Text>
      </View>
    </Pressable>
    // <TouchableOpacity
    //   onPress={() =>
    //     navigation.navigate('EditExpense', { expense })
    //   }
    //   style={{ padding: 12 }}
    // >
    //   <Text>{expense.title}</Text>
    //   <Text>Rp {expense.amount}</Text>
    // </TouchableOpacity>
  );
}

export default memo(ExpenseItem);


const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    elevation: 3, // Android shadow
  },
  pressed: {
    opacity: 0.7,
  },
  left: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  category: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  right: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2e7d32',
  },
  date: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});