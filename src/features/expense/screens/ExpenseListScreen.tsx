import { useCallback, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button } from 'react-native';
import { fetchExpenses } from '@/features/expense/store/expense.slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import ExpenseItem from '@/features/expense/components/ExpenseItem';
import { Expense } from '@/features/expense/types';
import { useNavigation } from '@react-navigation/native';
import FloatingActionButton from '@/shared/components/FloatingActionButton';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExpenseListScreen() {
  const dispatch = useAppDispatch();
const navigation = useNavigation<any>();

  const data = useAppSelector(state => state.expense.data);
  const loading = useAppSelector(state => state.expense.loading);

  useEffect(() => {
    dispatch(fetchExpenses());
  }, [dispatch]);

  const renderItem = useCallback(
    ({ item }: { item: Expense }) => (
      <ExpenseItem expense={item} />
    ),
    []
  );
  

  if (!!loading && data.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View>

      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        initialNumToRender={10}
        windowSize={5}
        refreshing={!!loading}
        onRefresh={() => dispatch(fetchExpenses())}
        ListEmptyComponent={<Text>No expenses yet</Text>}
      />

      <FloatingActionButton
        onPress={() => navigation.navigate('Expenses', {
          screen: 'AddExpense',
        })}
      />
    </View>
  );
}
