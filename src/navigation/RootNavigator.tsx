import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '@/features/splash/SplashScreen';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useEffect } from 'react';
import { getToken } from '@/shared/hooks/storage';
import { restoreToken } from '@/features/auth/store/auth.slice';
import AppNavigator from '@/navigation/AppNavigator';
import AuthNavigator from '@/navigation/AuthNavigator';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
    const dispatch = useDispatch();
    const { isAuthenticated, isLoading } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        const bootstrap = async () => {
            const token = await getToken();
            dispatch(restoreToken(token));
        };
        bootstrap();
    }, [])

    if (isLoading) {
        return <SplashScreen />;
    }
    return isAuthenticated ? <AppNavigator /> : <AuthNavigator />;
}