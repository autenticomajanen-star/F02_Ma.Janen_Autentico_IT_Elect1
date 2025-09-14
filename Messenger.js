import React, { useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const nextId = useRef(1);
  const flatListRef = useRef(null);

  const sendMessage = () => {
    if (inputText.trim() === '') return;

    const newMessage = {
      id: nextId.current,
      text: inputText.trim(),
      sender: 'user',
    };
    nextId.current += 1;
    setMessages((prev) => [...prev, newMessage]);
    setInputText('');

    // Auto scroll to bottom
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);

    // Auto-reply "hello"
    setTimeout(() => {
      const reply = {
        id: nextId.current,
        text: 'hello',
        sender: 'other',
      };
      nextId.current += 1;
      setMessages((prev) => [...prev, reply]);
    }, 1000); // reply after 1 second
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.innerContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* Messages list */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={[
                styles.messageBubble,
                item.sender === 'user'
                  ? styles.userMessage
                  : styles.otherMessage,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  item.sender === 'user'
                    ? styles.userText
                    : styles.otherText,
                ]}
              >
                {item.text}
              </Text>
            </View>
          )}
          contentContainerStyle={{ padding: 10 }}
        />

        {/* Input bar pinned above keyboard */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Aa"
            placeholderTextColor="#888"
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendButtonText}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' }, // black bg like Messenger dark mode
  innerContainer: { flex: 1 },

  messageBubble: {
    padding: 10,
    marginVertical: 4,
    marginHorizontal: 12,
    borderRadius: 12,
    maxWidth: '80%',
  },
  userMessage: { backgroundColor: '#0078fe', alignSelf: 'flex-end' },
  otherMessage: { backgroundColor: '#333', alignSelf: 'flex-start' },
  messageText: { fontSize: 16 },
  userText: { color: '#fff' },
  otherText: { color: '#fff' },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: '#222',
    backgroundColor: '#111',
  },
  textInput: {
    flex: 1,
    maxHeight: 100,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#222',
    borderRadius: 20,
    fontSize: 16,
    color: '#fff',
  },
  sendButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    paddingHorizontal: 12,
  },
  sendButtonText: { color: '#0078fe', fontSize: 20, fontWeight: 'bold' },
});