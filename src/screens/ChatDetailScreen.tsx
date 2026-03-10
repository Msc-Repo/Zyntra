import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import { ArrowLeft, Send } from 'lucide-react-native';

type Props = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'ChatDetail'>;
    route: RouteProp<RootStackParamList, 'ChatDetail'>;
};

export default function ChatDetailScreen({ navigation, route }: Props) {
    const { name } = route.params;
    const [inputText, setInputText] = useState('');

    // Fixed dummy messages
    const [messages, setMessages] = useState([
        { id: '1', text: 'Hey, are we still meeting for the study group later?', sender: 'them', time: '2:15 PM' },
        { id: '2', text: 'Yes! Library or cafeteria?', sender: 'me', time: '2:20 PM' },
        { id: '3', text: 'Let\'s do the cafeteria, I need to grab some lunch. Can you send me 150 Zyns? I forgot to top up.', sender: 'them', time: '2:25 PM' },
        { id: '4', text: 'Sure thing, sending it now via transfer.', sender: 'me', time: '2:30 PM' },
    ]);

    const handleSend = () => {
        if (inputText.trim()) {
            setMessages([...messages, {
                id: Date.now().toString(),
                text: inputText,
                sender: 'me',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
            setInputText('');
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>

                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft color={colors.text} size={24} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>{name}</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Message List */}
                <ScrollView style={styles.messageList} contentContainerStyle={{ padding: 20 }}>
                    {messages.map((msg) => {
                        const isMe = msg.sender === 'me';
                        return (
                            <View
                                key={msg.id}
                                style={[
                                    styles.messageRow,
                                    isMe ? styles.messageRowMe : styles.messageRowThem
                                ]}
                            >
                                <View style={[
                                    styles.messageBubble,
                                    isMe ? styles.messageBubbleMe : styles.messageBubbleThem
                                ]}>
                                    <Text style={[
                                        styles.messageText,
                                        isMe ? styles.messageTextMe : styles.messageTextThem
                                    ]}>{msg.text}</Text>
                                </View>
                                <Text style={styles.messageTime}>{msg.time}</Text>
                            </View>
                        );
                    })}
                </ScrollView>

                {/* Input Area */}
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.textInput}
                        value={inputText}
                        onChangeText={setInputText}
                        placeholder="Type a message..."
                        placeholderTextColor={colors.textLight}
                    />
                    <TouchableOpacity
                        style={[styles.sendButton, { opacity: inputText.trim() ? 1 : 0.5 }]}
                        onPress={handleSend}
                        disabled={!inputText.trim()}
                    >
                        <Send color="#FFF" size={20} />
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
        backgroundColor: colors.card,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.text },
    messageList: {
        flex: 1,
    },
    messageRow: {
        marginBottom: 20,
        maxWidth: '80%',
    },
    messageRowMe: {
        alignSelf: 'flex-end',
        alignItems: 'flex-end',
    },
    messageRowThem: {
        alignSelf: 'flex-start',
        alignItems: 'flex-start',
    },
    messageBubble: {
        padding: 16,
        borderRadius: 20,
    },
    messageBubbleMe: {
        backgroundColor: colors.primary,
        borderBottomRightRadius: 4,
    },
    messageBubbleThem: {
        backgroundColor: '#E5E7EB',
        borderBottomLeftRadius: 4,
    },
    messageText: {
        fontSize: 16,
        lineHeight: 22,
    },
    messageTextMe: {
        color: '#FFF',
    },
    messageTextThem: {
        color: colors.text,
    },
    messageTime: {
        fontSize: 11,
        color: colors.textLight,
        marginTop: 4,
        marginHorizontal: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 16,
        paddingBottom: Platform.OS === 'ios' ? 24 : 16,
        backgroundColor: colors.card,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        alignItems: 'center',
    },
    textInput: {
        flex: 1,
        backgroundColor: colors.background,
        borderRadius: 24,
        paddingHorizontal: 20,
        paddingVertical: 12,
        fontSize: 16,
        color: colors.text,
        maxHeight: 100,
    },
    sendButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 12,
    },
});
