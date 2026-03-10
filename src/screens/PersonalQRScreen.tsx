import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { ArrowLeft, QrCode } from 'lucide-react-native';
import { mockUser } from '../data/mockData';

type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'PersonalQR'>;
};

export default function PersonalQRScreen({ navigation }: Props) {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft color={colors.text} size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Zyntra QR</Text>
                <View style={{ width: 40 }} />
            </View>

            <View style={styles.container}>
                <View style={styles.qrCard}>
                    <Image source={{ uri: mockUser.avatar }} style={styles.avatar} />
                    <Text style={styles.userName}>{mockUser.name}</Text>
                    <Text style={styles.userEmail}>{mockUser.email}</Text>

                    <View style={styles.qrPlaceholder}>
                        <QrCode color={colors.primary} size={150} />
                    </View>

                    <Text style={styles.description}>
                        Friends can scan this QR to send you Zyns
                    </Text>
                </View>

                <TouchableOpacity style={styles.shareButton}>
                    <Text style={styles.shareButtonText}>Share QR Code</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.primary },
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
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#FFF' },
    container: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    qrCard: {
        backgroundColor: colors.card,
        borderRadius: 30,
        padding: 30,
        alignItems: 'center',
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 10,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 3,
        borderColor: colors.primary,
        marginTop: -70,
        backgroundColor: colors.background,
    },
    userName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: colors.text,
        marginTop: 16,
    },
    userEmail: {
        fontSize: 14,
        color: colors.textLight,
        marginTop: 4,
    },
    qrPlaceholder: {
        width: 200,
        height: 200,
        backgroundColor: colors.background,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 30,
        borderWidth: 1,
        borderColor: colors.border,
        borderStyle: 'dashed',
    },
    description: {
        fontSize: 14,
        color: colors.textLight,
        textAlign: 'center',
        lineHeight: 20,
        paddingHorizontal: 20,
    },
    shareButton: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        marginTop: 40,
        width: '100%',
    },
    shareButtonText: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: 'bold',
    },
});
