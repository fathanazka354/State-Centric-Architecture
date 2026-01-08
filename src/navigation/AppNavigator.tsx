import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text, Button } from 'react-native';
import { removeToken } from "@/shared/hooks/storage";
import { logout } from "@/features/auth/store/auth.slice";
import { useDispatch } from 'react-redux';
import ExpenseStackNavigator from '@/features/expense/navigation/ExpenseStackNavigation';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from "@/features/home/components/HomeScreen";

const Tab = createBottomTabNavigator();


export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Expenses') {
            iconName = 'wallet';
          }

          return <Ionicons name={iconName!} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2e7d32',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="Expenses"
        component={ExpenseStackNavigator}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
}
