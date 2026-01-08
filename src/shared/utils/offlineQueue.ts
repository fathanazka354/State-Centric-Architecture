import AsyncStorage from '@react-native-async-storage/async-storage';

const QUEUE_KEY = 'expense_queue';

export interface OfflineAction {
  type: 'ADD' | 'UPDATE' | 'DELETE';
  payload: any;
}

export const getQueue = async (): Promise<OfflineAction[]> => {
  const raw = await AsyncStorage.getItem(QUEUE_KEY);
  return raw ? JSON.parse(raw) : [];
};

export const saveQueue = async (queue: OfflineAction[]) => {
  await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
};

export const addToQueue = async (action: OfflineAction) => {
  const queue = await getQueue();
  queue.push(action);
  await saveQueue(queue);
};

export const clearQueue = async () => {
  await AsyncStorage.removeItem(QUEUE_KEY);
};
