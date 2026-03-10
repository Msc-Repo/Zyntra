import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { Store, TrendingUp, HandCoins, LogOut } from 'lucide-react-native';
import { mockSeller } from '../data/mockData';

type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'SellerDashboard'>;
};

export default function SellerDashboardScreen({ navigation }: Props) {
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <View style={styles.iconContainer}>
                            <Store color={colors.primary} size={28} />
                        </View>
                        <View style={{ marginLeft: 12 }}>
                            <Text style={styles.headerTitle}>{mockSeller.name}</Text>
                            <Text style={styles.headerSubtitle}>Seller Dashboard</Text>
                        </View>
                    </View>
                    <TouchableOpacity onPress={() => navigation.replace('Auth')} style={styles.logoutButton}>
                        <LogOut color={colors.error} size={20} />
                    </TouchableOpacity>
                </View>

                <View style={styles.statsCard}>
                    <View style={styles.statLabelContainer}>
                        <TrendingUp color={colors.textLight} size={20} />
                        <Text style={styles.statLabel}>Daily Sales</Text>
                    </View>
                    <Text style={styles.statAmount}>{mockSeller.dailySales.toLocaleString()} Zyns</Text>
                </View>

                <View style={styles.statsCardAlt}>
                    <View style={styles.statLabelContainer}>
                        <HandCoins color={'rgba(255,255,255,0.8)'} size={20} />
                        <Text style={styles.statLabelAlt}>Total Zyns Received</Text>
                    </View>
                    <Text style={styles.statAmountAlt}>{mockSeller.totalReceived.toLocaleString()} Zyns</Text>
                </View>

                <TouchableOpacity style={styles.withdrawButton}>
                    <Text style={styles.withdrawButtonText}>Withdraw to Bank Account</Text>
                </TouchableOpacity>

                <Text style={styles.recentTitle}>Recent Orders</Text>
                <View style={styles.orderCard}>
                    <View style={styles.orderRow}>
                        <Text style={styles.orderId}>#ORD-8921</Text>
                        <Text style={styles.orderAmount}>+350 Zyns</Text>
                    </View>
                    <Text style={styles.orderDetail}>Lunch Combo • 2 mins ago</Text>
                </View>
                <View style={styles.orderCard}>
                    <View style={styles.orderRow}>
                        <Text style={styles.orderId}>#ORD-8920</Text>
                        <Text style={styles.orderAmount}>+120 Zyns</Text>
                    </View>
                    <Text style={styles.orderDetail}>Coffee • 15 mins ago</Text>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    container: { padding: 20 },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    iconContainer: {
        width: 48,
        height: 48,
        backgroundColor: '#E0E7FF',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: { fontSize: 20, fontWeight: 'bold', color: colors.text },
    headerSubtitle: { fontSize: 14, color: colors.textLight, marginTop: 2 },
    logoutButton: {
        padding: 8,
        backgroundColor: '#FEE2E2',
        borderRadius: 12,
    },
    statsCard: {
        backgroundColor: colors.card,
        borderRadius: 24,
        padding: 24,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    statsCardAlt: {
        backgroundColor: colors.primary,
        borderRadius: 24,
        padding: 24,
        marginBottom: 30,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },
    statLabelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    statLabel: { fontSize: 16, color: colors.textLight, marginLeft: 8 },
    statLabelAlt: { fontSize: 16, color: 'rgba(255,255,255,0.8)', marginLeft: 8 },
    statAmount: { fontSize: 36, fontWeight: 'bold', color: colors.text },
    statAmountAlt: { fontSize: 36, fontWeight: 'bold', color: '#FFF' },
    withdrawButton: {
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.primary,
        borderRadius: 16,
        padding: 18,
        alignItems: 'center',
        marginBottom: 30,
    },
    withdrawButtonText: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: 'bold',
    },
    recentTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 16,
    },
    orderCard: {
        backgroundColor: colors.card,
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
    },
    orderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    orderId: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.text,
    },
    orderAmount: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.success,
    },
    orderDetail: {
        fontSize: 14,
        color: colors.textLight,
    },
});
