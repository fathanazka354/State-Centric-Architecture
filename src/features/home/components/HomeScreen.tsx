import {  Text, StyleSheet, View, Alert } from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import SummaryCard from '../screens/SummaryCard';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { handleLogout } from '@/shared/utils/auth';

export default function HomeScreen() {
    const dispatch = useAppDispatch()
  const navigation = useNavigation<any>();
  const expenses = useAppSelector(state => state.expense.data);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const confirmLogout = () => {
    Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [
            {
                text: 'Cancel',
                onPress: () => console.log('Cancel Pressed'),
                style: 'cancel',
            },
            {
                text: 'Logout',
                onPress: () => handleLogout(dispatch),
            },
        ]
    )
  }
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
            <View>
                <Text style={styles.greeting}>👋 Hi!</Text>
                <Text style={styles.subtitle}>This month spending</Text>
            </View>
            <Ionicons name='log-out' size={24} color='red' onPress={confirmLogout}></Ionicons>
        </View>

      <SummaryCard
        title="Total Expense"
        value={`Rp ${total.toLocaleString()}`}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
});
