import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { mockUser, mockTransactions } from '../data/mockData';
import { ArrowUpRight, ArrowDownRight, Coffee, Book, User, Banknote } from 'lucide-react-native';

export default function WalletScreen() {
    const getIcon = (title: string, type: string) => {
        if (type === 'credit') return <Banknote color={colors.success} size={20} />;
        if (title.toLowerCase().includes('canteen')) return <Coffee color={colors.primary} size={20} />;
        if (title.toLowerCase().includes('book')) return <Book color={colors.primary} size={20} />;
        if (title.toLowerCase().includes('transfer')) return <User color={colors.primary} size={20} />;
        return <ArrowDownRight color={colors.primary} size={20} />;
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Wallet</Text>
            </View>

            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.balanceContainer}>
                    <Text style={styles.balanceLabel}>Current Balance</Text>
                    <Text style={styles.balanceAmount}>{mockUser.balance.toLocaleString()} Zyns</Text>
                </View>

                <View style={styles.historyHeader}>
                    <Text style={styles.historyTitle}>Transaction History</Text>
                </View>

                <View style={styles.transactionsCard}>
                    {mockTransactions.map((tx, index) => (
                        <View
                            key={tx.id}
                            style={[
                                styles.txItem,
                                index === mockTransactions.length - 1 && styles.txItemLast
                            ]}
                        >
                            <View style={styles.txIconContainer}>
                                {getIcon(tx.title, tx.type)}
                            </View>
                            <View style={styles.txDetails}>
                                <Text style={styles.txTitle}>{tx.title}</Text>
                                <Text style={styles.txDate}>{tx.date}</Text>
                            </View>
                            <Text style={[styles.txAmount, { color: tx.type === 'credit' ? colors.success : colors.text }]}>
                                {tx.type === 'credit' ? '+' : ''}{tx.amount}
                            </Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    header: {
        padding: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.text },
    container: { padding: 20 },
    balanceContainer: {
        alignItems: 'center',
        marginBottom: 40,
        marginTop: 20,
    },
    balanceLabel: {
        fontSize: 16,
        color: colors.textLight,
        marginBottom: 10,
    },
    balanceAmount: {
        fontSize: 48,
        fontWeight: 'bold',
        color: colors.primary,
    },
    historyHeader: {
        marginBottom: 16,
    },
    historyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    transactionsCard: {
        backgroundColor: colors.card,
        borderRadius: 24,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    txItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    txItemLast: {
        borderBottomWidth: 0,
    },
    txIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    txDetails: {
        flex: 1,
    },
    txTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 6,
    },
    txDate: {
        fontSize: 13,
        color: colors.textLight,
    },
    txAmount: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});
