import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { store } from '@/store';
import RootNavigator from '@/navigation/RootNavigator';
import NetInfo from '@react-native-community/netinfo';
import { syncQueue } from '@/shared/utils/syncQueue';

export default function App() {
  NetInfo.addEventListener(state => {
    if (state.isConnected) {
      syncQueue();
    }
  });
  return (
    <Provider store={store}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </Provider>
  );
}
