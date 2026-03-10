import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp } from '@react-navigation/native';
import { RootStackParamList, MainTabParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { mockChats } from '../data/mockData';

type ChatNavigationProp = CompositeNavigationProp<
    BottomTabNavigationProp<MainTabParamList, 'Chat'>,
    NativeStackNavigationProp<RootStackParamList>
>;

type Props = {
    navigation: ChatNavigationProp;
};

export default function ChatListScreen({ navigation }: Props) {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Messages</Text>
            </View>

            <ScrollView contentContainerStyle={styles.container}>
                {mockChats.map((chat) => (
                    <TouchableOpacity
                        key={chat.id}
                        style={styles.chatItem}
                        onPress={() => navigation.navigate('ChatDetail', { chatId: chat.id, name: chat.name })}
                    >
                        <Image source={{ uri: chat.avatar }} style={styles.avatar} />
                        <View style={styles.chatDetails}>
                            <View style={styles.chatHeader}>
                                <Text style={styles.chatName}>{chat.name}</Text>
                                <Text style={styles.chatTime}>{chat.time}</Text>
                            </View>
                            <View style={styles.chatMessageRow}>
                                <Text style={styles.chatMessage} numberOfLines={1}>
                                    {chat.lastMessage}
                                </Text>
                                {chat.unread > 0 && (
                                    <View style={styles.unreadBadge}>
                                        <Text style={styles.unreadText}>{chat.unread}</Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    header: {
        padding: 20,
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: { fontSize: 24, fontWeight: 'bold', color: colors.text },
    container: {
        flex: 1,
    },
    chatItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        marginRight: 16,
    },
    chatDetails: {
        flex: 1,
    },
    chatHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    chatName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.text,
    },
    chatTime: {
        fontSize: 12,
        color: colors.textLight,
    },
    chatMessageRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    chatMessage: {
        flex: 1,
        fontSize: 14,
        color: colors.textLight,
        paddingRight: 10,
    },
    unreadBadge: {
        backgroundColor: colors.primary,
        borderRadius: 12,
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    unreadText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
});
