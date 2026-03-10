import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { ArrowLeft, UserCircle2 } from 'lucide-react-native';

type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'StudentTransfer'>;
};

export default function StudentTransferScreen({ navigation }: Props) {
    const [recipient, setRecipient] = useState('Kasun');
    const [amount, setAmount] = useState('200');

    const handleTransfer = () => {
        navigation.replace('PaymentSuccess', {
            message: 'Transfer Successful',
            subMessage: `${amount} Zyns Sent`
        });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft color={colors.text} size={24} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Send Zyns</Text>
                    <View style={{ width: 40 }} />
                </View>

                <View style={styles.container}>
                    <View style={styles.inputCard}>
                        <Text style={styles.label}>Recipient</Text>
                        <View style={styles.recipientInputContainer}>
                            <UserCircle2 color={colors.textLight} size={24} style={{ marginRight: 10 }} />
                            <TextInput
                                style={styles.input}
                                value={recipient}
                                onChangeText={setRecipient}
                                placeholder="Enter student name or ID"
                                placeholderTextColor={colors.textLight}
                            />
                        </View>
                    </View>

                    <View style={styles.inputCard}>
                        <Text style={styles.label}>Amount (Zyns)</Text>
                        <TextInput
                            style={styles.amountInput}
                            value={amount}
                            onChangeText={setAmount}
                            keyboardType="numeric"
                            placeholder="0"
                            placeholderTextColor={colors.border}
                        />
                        <Text style={styles.balanceText}>Available: 5,200 Zyns</Text>
                    </View>

                    <View style={styles.spacer} />

                    <TouchableOpacity style={styles.confirmButton} onPress={handleTransfer}>
                        <Text style={styles.confirmButtonText}>Confirm Transfer</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        backgroundColor: colors.card,
    },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.text },
    container: {
        flex: 1,
        padding: 20,
    },
    inputCard: {
        backgroundColor: colors.card,
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    label: {
        fontSize: 14,
        color: colors.textLight,
        marginBottom: 12,
        fontWeight: '600',
    },
    recipientInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        paddingBottom: 10,
    },
    input: {
        flex: 1,
        fontSize: 18,
        color: colors.text,
        fontWeight: '500',
    },
    amountInput: {
        fontSize: 48,
        fontWeight: 'bold',
        color: colors.primary,
        textAlign: 'center',
        paddingVertical: 20,
    },
    balanceText: {
        textAlign: 'center',
        color: colors.textLight,
        marginTop: 10,
        fontSize: 14,
    },
    spacer: {
        flex: 1,
    },
    confirmButton: {
        backgroundColor: colors.primary,
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        marginBottom: 20,
    },
    confirmButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
