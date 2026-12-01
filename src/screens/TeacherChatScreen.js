import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';

export default function TeacherChatScreen({
  student = {},
  onBack,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const isSmallScreen = windowWidth < 360;
  const isTablet = windowWidth >= 600;

  const studentName = student.name || 'Zain Ahmed';
  const coinsSpent = student.coins ? student.coins.replace(/[^0-9]/g, '') : '59';
  const statusTag =
    student.tag ||
    (coinsSpent && coinsSpent !== '' ? `Connected · ${coinsSpent} coins spent` : 'Active Student');

  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      sender: 'student',
      text: student.lastMessage || "Hi! I'm looking for help with mathematics.",
      time: student.time || '10:15 AM',
    },
    {
      id: '2',
      sender: 'teacher',
      text: 'Hello Zain! When would be a good time to connect? Feel free to share any questions.',
      time: '10:17 AM',
    },
  ]);

  const scrollViewRef = useRef(null);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMsg = {
      id: Date.now().toString(),
      sender: 'teacher',
      text: inputMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputMessage('');
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Navigation Bar: Back, Student Name, Notification Bell */}
        <View
          style={[
            styles.topBar,
            { paddingHorizontal: isSmallScreen ? 14 : 20 },
          ]}
        >
          <View style={styles.responsiveInner}>
            <View style={styles.topBarInner}>
              <BackButton onPress={onBack} size={isSmallScreen ? 32 : 34} />
              <Text
                style={[
                  styles.headerTitle,
                  isSmallScreen && { fontSize: 18 },
                ]}
                numberOfLines={1}
              >
                {studentName}
              </Text>
              <NotificationButton
                onPress={() => alert('No new notifications')}
                size={isSmallScreen ? 32 : 34}
              />
            </View>
          </View>
        </View>

        {/* Status Banner */}
        <View
          style={[
            styles.statusBannerContainer,
            { paddingHorizontal: isSmallScreen ? 14 : 20 },
          ]}
        >
          <View style={styles.responsiveInner}>
            <View style={styles.statusBanner}>
              <Text style={styles.statusBannerText}>{statusTag}</Text>
            </View>
          </View>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
        >
          {/* Chat Messages List */}
          <ScrollView
            ref={scrollViewRef}
            style={styles.chatScroll}
            contentContainerStyle={[
              styles.chatScrollContent,
              { paddingHorizontal: isSmallScreen ? 14 : 20 },
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.responsiveInner}>
              {/* TODAY Divider */}
              <View style={styles.dateDividerWrapper}>
                <Text style={styles.dateDividerText}>TODAY</Text>
              </View>

              {messages.map((msg) => {
                const isTeacher = msg.sender === 'teacher';
                return (
                  <View
                    key={msg.id}
                    style={[
                      styles.messageRow,
                      isTeacher ? styles.teacherMessageRow : styles.studentMessageRow,
                    ]}
                  >
                    <View
                      style={[
                        styles.messageBubble,
                        isTeacher ? styles.teacherBubble : styles.studentBubble,
                        isTablet && { maxWidth: '70%' },
                      ]}
                    >
                      <Text style={styles.messageText}>{msg.text}</Text>
                      <Text
                        style={[
                          styles.messageTime,
                          isTeacher ? styles.teacherTime : styles.studentTime,
                        ]}
                      >
                        {msg.time}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </ScrollView>

          {/* Bottom Message Input Bar */}
          <View
            style={[
              styles.inputBarWrapper,
              {
                paddingHorizontal: isSmallScreen ? 14 : 20,
                paddingBottom: Math.max(insets.bottom, 12),
              },
            ]}
          >
            <View style={styles.responsiveInner}>
              <View style={styles.inputContainer}>
                <TextInput
                  style={[styles.textInput, isSmallScreen && { fontSize: 13.5 }]}
                  placeholder="Write a message..."
                  placeholderTextColor="#94a3b8"
                  value={inputMessage}
                  onChangeText={setInputMessage}
                  multiline={false}
                  returnKeyType="send"
                  onSubmitEditing={handleSendMessage}
                />

                {/* Upward Arrow Send Button */}
                <TouchableOpacity
                  style={styles.sendButton}
                  activeOpacity={0.85}
                  onPress={handleSendMessage}
                >
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M12 19V5M5 12l7-7 7 7"
                      stroke="#ffffff"
                      strokeWidth={2.6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  safeArea: {
    flex: 1,
  },
  responsiveInner: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  topBar: {
    paddingTop: Platform.OS === 'android' ? 12 : 6,
    paddingBottom: 10,
    backgroundColor: '#ffffff',
  },
  topBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.3,
  },
  statusBannerContainer: {
    marginTop: 4,
    marginBottom: 8,
  },
  statusBanner: {
    backgroundColor: '#f0fdf4',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dcfce7',
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  statusBannerText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803d',
  },
  chatScroll: {
    flex: 1,
  },
  chatScrollContent: {
    paddingTop: 10,
    paddingBottom: 20,
  },
  dateDividerWrapper: {
    alignItems: 'center',
    marginVertical: 18,
  },
  dateDividerText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 1.2,
  },
  messageRow: {
    marginBottom: 16,
    flexDirection: 'row',
  },
  studentMessageRow: {
    justifyContent: 'flex-start',
  },
  teacherMessageRow: {
    justifyContent: 'flex-end',
  },
  messageBubble: {
    maxWidth: '82%',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  studentBubble: {
    backgroundColor: '#f1f5f9',
    borderRadius: 18,
    borderTopLeftRadius: 4,
  },
  teacherBubble: {
    backgroundColor: '#e6f7ef',
    borderRadius: 18,
    borderTopRightRadius: 4,
  },
  messageText: {
    fontSize: 14,
    color: '#0f172a',
    lineHeight: 20,
  },
  messageTime: {
    fontSize: 11,
    marginTop: 6,
  },
  studentTime: {
    color: '#94a3b8',
  },
  teacherTime: {
    color: '#64748b',
    textAlign: 'right',
  },
  inputBarWrapper: {
    paddingTop: 8,
    backgroundColor: '#ffffff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 28,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  textInput: {
    flex: 1,
    fontSize: 14.5,
    color: '#0f172a',
    includeFontPadding: false,
    paddingVertical: 4,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#0a7a50',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
});
