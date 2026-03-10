import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Wallet, MessageSquare } from 'lucide-react-native';

import { RootStackParamList, MainTabParamList } from './types';
import { colors } from '../theme/colors';

import SplashScreen from '../screens/SplashScreen';
import AuthScreen from '../screens/AuthScreen';
import DashboardScreen from '../screens/DashboardScreen';
import WalletScreen from '../screens/WalletScreen';
import ChatListScreen from '../screens/ChatListScreen';
import ChatDetailScreen from '../screens/ChatDetailScreen';
import QRPaymentScreen from '../screens/QRPaymentScreen';
import StudentTransferScreen from '../screens/StudentTransferScreen';
import PersonalQRScreen from '../screens/PersonalQRScreen';
import PaymentSuccessScreen from '../screens/PaymentSuccessScreen';
import SellerDashboardScreen from '../screens/SellerDashboardScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ color, size }) => {
                    if (route.name === 'Dashboard') return <Home color={color} size={size} />;
                    if (route.name === 'Wallet') return <Wallet color={color} size={size} />;
                    if (route.name === 'Chat') return <MessageSquare color={color} size={size} />;
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textLight,
                tabBarStyle: {
                    backgroundColor: colors.card,
                    borderTopColor: colors.border,
                    paddingBottom: 5,
                    paddingTop: 5,
                },
            })}
        >
            <Tab.Screen name="Dashboard" component={DashboardScreen} />
            <Tab.Screen name="Wallet" component={WalletScreen} />
            <Tab.Screen name="Chat" component={ChatListScreen} />
        </Tab.Navigator>
    );
};

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
                <Stack.Screen name="Splash" component={SplashScreen} />
                <Stack.Screen name="Auth" component={AuthScreen} />
                <Stack.Screen name="Main" component={MainTabs} />
                <Stack.Screen name="ChatDetail" component={ChatDetailScreen} />
                <Stack.Screen name="QRPayment" component={QRPaymentScreen} />
                <Stack.Screen name="StudentTransfer" component={StudentTransferScreen} />
                <Stack.Screen name="PersonalQR" component={PersonalQRScreen} />
                <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
                <Stack.Screen name="SellerDashboard" component={SellerDashboardScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
