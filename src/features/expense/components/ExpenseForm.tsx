import { View, TextInput, Button, Text, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { Expense } from '@/features/expense/types';

interface Props {
  initialData?: Expense;
  onSubmit: (data: {
    title: string;
    amount: number;
  }) => Promise<void>;
  submitLabel: string;
}

export default function ExpenseForm({
  initialData,
  onSubmit,
  submitLabel,
}: Props) {
  const [title, setTitle] = useState(initialData?.title ?? '');
  const [amount, setAmount] = useState(
    initialData ? String(initialData.amount) : ''
  );

  const handleSubmit = async () => {
    if (!title.trim() || !amount.trim()) {
      Alert.alert('Validation Error', 'Title and amount are required');
      return;
    }

    if (isNaN(Number(amount)) || Number(amount) <= 0) {
      Alert.alert('Validation Error', 'Amount must be a valid number');
      return;
    }

    await onSubmit({
      title: title.trim(),
      amount: Number(amount),
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Expense title"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Amount</Text>
      <TextInput
        style={styles.input}
        placeholder="Amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <View style={styles.button}>
        <Button title={submitLabel} onPress={handleSubmit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  label: {
    marginBottom: 6,
    fontSize: 14,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  button: {
    marginTop: 8,
  },
});
