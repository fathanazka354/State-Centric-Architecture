import { getQueue, clearQueue } from './offlineQueue';
import { createExpenseApi, updateExpenseApi, deleteExpenseApi } from '@/features/expense/services/expense.service';

export const syncQueue = async () => {
  const queue = await getQueue();

  for (const action of queue) {
    if (action.type === 'ADD') {
      await createExpenseApi(action.payload);
    }
    if (action.type === 'UPDATE') {
      await updateExpenseApi(action.payload.id, action.payload.payload);
    }
    if (action.type === 'DELETE') {
      await deleteExpenseApi(action.payload);
    }
  }

  await clearQueue();
};
