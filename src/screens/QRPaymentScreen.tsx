import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { Scan, ArrowLeft } from 'lucide-react-native';

type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'QRPayment'>;
};

export default function QRPaymentScreen({ navigation }: Props) {
    const [scanned, setScanned] = useState(false);

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft color={colors.text} size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Scan QR Code</Text>
                <View style={{ width: 40 }} />
            </View>

            <View style={styles.scannerContainer}>
                {/* Mock Camera View */}
                <View style={styles.cameraFrame}>
                    <Scan color="rgba(255,255,255,0.5)" size={120} />
                    <Text style={styles.scanText}>Align QR code within the frame</Text>
                </View>

                {!scanned ? (
                    <TouchableOpacity
                        style={styles.mockScanButton}
                        onPress={() => setScanned(true)}
                    >
                        <Text style={styles.mockScanText}>Simulate Scan</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={styles.paymentCard}>
                        <Text style={styles.paymentTitle}>Payment Details</Text>

                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Seller:</Text>
                            <Text style={styles.detailValue}>Campus Canteen</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Item:</Text>
                            <Text style={styles.detailValue}>Lunch</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Price:</Text>
                            <Text style={styles.priceValue}>350 Zyns</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.confirmButton}
                            onPress={() => navigation.replace('PaymentSuccess', { message: 'Payment Successful', subMessage: '350 Zyns Sent' })}
                        >
                            <Text style={styles.confirmButtonText}>Confirm Payment</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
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
    scannerContainer: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
    },
    cameraFrame: {
        width: '100%',
        aspectRatio: 1,
        backgroundColor: '#000',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
    },
    scanText: {
        color: 'rgba(255,255,255,0.8)',
        marginTop: 20,
        fontSize: 16,
    },
    mockScanButton: {
        backgroundColor: colors.card,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
    },
    mockScanText: {
        color: colors.primary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    paymentCard: {
        width: '100%',
        backgroundColor: colors.card,
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
    },
    paymentTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 20,
        textAlign: 'center',
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    detailLabel: {
        fontSize: 16,
        color: colors.textLight,
    },
    detailValue: {
        fontSize: 16,
        color: colors.text,
        fontWeight: '500',
    },
    priceValue: {
        fontSize: 18,
        color: colors.primary,
        fontWeight: 'bold',
    },
    confirmButton: {
        backgroundColor: colors.primary,
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        marginTop: 24,
    },
    confirmButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
