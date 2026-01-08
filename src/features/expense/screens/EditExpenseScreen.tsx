import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppDispatch } from '@/store/hooks';
import { updateExpense } from '../store/expense.slice';
import ExpenseForm from '../components/ExpenseForm';
import { Expense } from '../types';

export default function EditExpenseScreen() {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const { expense } = route.params as { expense: Expense };

  const handleUpdate = async ({
    title,
    amount,
  }: {
    title: string;
    amount: number;
  }) => {
    await dispatch(
      updateExpense({
        id: expense.id,
        payload: { title, amount },
      })
    ).unwrap();

    navigation.goBack();
  };

  return (
    <ExpenseForm
      initialData={expense}
      submitLabel="Update Expense"
      onSubmit={handleUpdate}
    />
  );
}
