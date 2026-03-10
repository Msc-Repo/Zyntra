import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { MessageSquare, CreditCard, ScanLine, Send, PlusCircle } from 'lucide-react-native';

import { RootStackParamList, MainTabParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { mockUser, mockTransactions } from '../data/mockData';

type DashboardNavigationProp = CompositeNavigationProp<
    BottomTabNavigationProp<MainTabParamList, 'Dashboard'>,
    NativeStackNavigationProp<RootStackParamList>
>;

type Props = {
    navigation: DashboardNavigationProp;
};

export default function DashboardScreen({ navigation }: Props) {
    const actions = [
        { id: 'scan', icon: ScanLine, label: 'Scan QR', action: () => navigation.navigate('QRPayment') },
        { id: 'send', icon: Send, label: 'Send', action: () => navigation.navigate('StudentTransfer') },
        { id: 'receive', icon: PlusCircle, label: 'Receive', action: () => navigation.navigate('PersonalQR') },
        { id: 'pay', icon: CreditCard, label: 'Pay', action: () => navigation.navigate('QRPayment') },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>

                {/* Header Section */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Hello, {mockUser.name.split(' ')[0]} 👋</Text>
                        <Text style={styles.subtitle}>University Campus</Text>
                    </View>
                    <TouchableOpacity onPress={() => navigation.navigate('PersonalQR')}>
                        <Image source={{ uri: mockUser.avatar }} style={styles.avatar} />
                    </TouchableOpacity>
                </View>

                {/* Balance Card */}
                <LinearGradient
                    colors={[colors.gradientStart, colors.gradientEnd]}
                    style={styles.balanceCard}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <Text style={styles.balanceLabel}>Total Balance</Text>
                    <Text style={styles.balanceAmount}>{mockUser.balance.toLocaleString()} Zyns</Text>
                    <TouchableOpacity style={styles.topUpButton}>
                        <Text style={styles.topUpText}>+ Top Up</Text>
                    </TouchableOpacity>
                </LinearGradient>

                {/* Quick Actions */}
                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <View style={styles.actionsGrid}>
                    {actions.map((action) => (
                        <TouchableOpacity key={action.id} style={styles.actionButton} onPress={action.action}>
                            <View style={styles.actionIconContainer}>
                                <action.icon color={colors.primary} size={24} />
                            </View>
                            <Text style={styles.actionLabel}>{action.label}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Recent Transactions Preview */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Recent Activity</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Wallet')}>
                        <Text style={styles.seeAllText}>See All</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.transactionsContainer}>
                    {mockTransactions.slice(0, 3).map((tx) => (
                        <View key={tx.id} style={styles.transactionItem}>
                            <View style={styles.txIconContainer}>
                                {tx.type === 'credit' ? (
                                    <PlusCircle color={colors.success} size={20} />
                                ) : (
                                    <Send color={colors.error} size={20} />
                                )}
                            </View>
                            <View style={styles.txDetails}>
                                <Text style={styles.txTitle}>{tx.title}</Text>
                                <Text style={styles.txDate}>{tx.date}</Text>
                            </View>
                            <Text style={[styles.txAmount, { color: tx.type === 'credit' ? colors.success : colors.text }]}>
                                {tx.type === 'credit' ? '+' : ''}{tx.amount} Zyns
                            </Text>
                        </View>
                    ))}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        padding: 20,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
    },
    subtitle: {
        fontSize: 14,
        color: colors.textLight,
        marginTop: 4,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 2,
        borderColor: colors.card,
    },
    balanceCard: {
        padding: 24,
        borderRadius: 24,
        marginBottom: 32,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    balanceLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 16,
        marginBottom: 8,
    },
    balanceAmount: {
        color: '#FFF',
        fontSize: 36,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    topUpButton: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignSelf: 'flex-start',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    topUpText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 14,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        marginTop: 8,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 16,
    },
    seeAllText: {
        color: colors.primary,
        fontWeight: '600',
    },
    actionsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 32,
    },
    actionButton: {
        alignItems: 'center',
    },
    actionIconContainer: {
        width: 60,
        height: 60,
        borderRadius: 20,
        backgroundColor: colors.card,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    actionLabel: {
        fontSize: 13,
        color: colors.text,
        fontWeight: '500',
    },
    transactionsContainer: {
        backgroundColor: colors.card,
        borderRadius: 20,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 10,
        elevation: 2,
    },
    transactionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    txIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    txDetails: {
        flex: 1,
    },
    txTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 4,
    },
    txDate: {
        fontSize: 12,
        color: colors.textLight,
    },
    txAmount: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});
