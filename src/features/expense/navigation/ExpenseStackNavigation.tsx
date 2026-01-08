import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ExpenseListScreen from '@/features/expense/screens/ExpenseListScreen';
import AddExpenseScreen from '@/features/expense/screens/AddExpenseScreen';
import EditExpenseScreen from '@/features/expense/screens/EditExpenseScreen';
import { Expense } from '@/features/expense/types';

export type ExpenseStackParamList = {
  ExpenseList: undefined;
  AddExpense: undefined;
  EditExpense: { expense: Expense };
};

const Stack = createNativeStackNavigator<ExpenseStackParamList>();

export default function ExpenseStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ExpenseList"
        component={ExpenseListScreen}
        options={{ title: 'Expenses' }}
      />
      <Stack.Screen
        name="AddExpense"
        component={AddExpenseScreen}
        options={{ title: 'Add Expense' }}
      />
      <Stack.Screen
        name="EditExpense"
        component={EditExpenseScreen}
        options={{ title: 'Edit Expense' }}
      />
    </Stack.Navigator>
  );
}
