import { useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '@/store/hooks';
import { addExpense } from '../store/expense.slice';
import ExpenseForm from '../components/ExpenseForm';

export default function AddExpenseScreen() {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();

  const handleAdd = async ({
    title,
    amount,
  }: {
    title: string;
    amount: number;
  }) => {
    await dispatch(
      addExpense({
        title,
        amount,
        category: 'Food',
        date: new Date().toISOString(),
      })
    ).unwrap();

    navigation.goBack();
  };

  return (
    <ExpenseForm
      submitLabel="Save Expense"
      onSubmit={handleAdd}
    />
  );
}
