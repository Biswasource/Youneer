import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  Animated,
  Easing,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, {
  Path,
  Circle,
  Rect,
  Polygon,
  Line,
  Defs,
  LinearGradient as SvgGradient,
  RadialGradient,
  Stop,
} from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';

// 3D Rounded Mint-Green Hexagon AI Mascot matching the screenshot
function AICubeMascot({ size = 86 }) {
  return (
    <View style={styles.mascotShadowWrap}>
      <Svg width={size} height={size * 1.08} viewBox="0 0 100 108" fill="none">
        <Defs>
          <SvgGradient id="hexOuterGrad" x1="20%" y1="0%" x2="80%" y2="100%">
            <Stop offset="0%" stopColor="#dcfff1" />
            <Stop offset="55%" stopColor="#aaf7da" />
            <Stop offset="100%" stopColor="#77ecc2" />
          </SvgGradient>
          <SvgGradient id="hexTopFace" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#3dd598" />
            <Stop offset="100%" stopColor="#26c485" />
          </SvgGradient>
          <SvgGradient id="hexStemGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#26c485" />
            <Stop offset="100%" stopColor="#7aecc3" stopOpacity="0.25" />
          </SvgGradient>
          <RadialGradient id="mascotHalo" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.38" />
            <Stop offset="100%" stopColor="#6ee7b7" stopOpacity="0" />
          </RadialGradient>
        </Defs>

        {/* Soft glowing aura behind hexagon */}
        <Circle cx="50" cy="54" r="49" fill="url(#mascotHalo)" />

        {/* Rounded 3D Hexagon Body */}
        <Path
          d="M 44 10 Q 50 7 56 10 L 84 26 Q 89 29 89 35 L 89 69 Q 89 75 84 78 L 56 94 Q 50 97 44 94 L 16 78 Q 11 75 11 69 L 11 35 Q 11 29 16 26 Z"
          fill="url(#hexOuterGrad)"
          stroke="#e8fff5"
          strokeWidth={1.5}
        />

        {/* Top Emerald Face + Flowing Center Stem */}
        <Path
          d="M 50 15 L 79 30 Q 81 31.5 79 33 L 57 45 Q 53 47 53 53 L 51.5 89 Q 50 92 48.5 89 L 47 53 Q 47 47 43 45 L 21 33 Q 19 31.5 21 30 Z"
          fill="url(#hexTopFace)"
        />

        {/* Subtle vertical blend down the lower stem */}
        <Path
          d="M 47.5 49 L 52.5 49 L 51.2 89 Q 50 92 48.8 89 Z"
          fill="url(#hexStemGrad)"
        />

        {/* Two Cute Isometric Eyes */}
        <Path
          d="M 38.5 25 L 44.5 23 L 45.5 31.5 L 39.5 33.5 Z"
          fill="#ffffff"
          opacity={0.96}
        />
        <Path
          d="M 55.5 23 L 61.5 25 L 60.5 33.5 L 54.5 31.5 Z"
          fill="#ffffff"
          opacity={0.96}
        />
      </Svg>
    </View>
  );
}

// Suggestion 1 Icon: Hardcover Book with Red Bookmark
function BookSuggestionIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 4.5C5 3.67 5.67 3 6.5 3H18a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5H6.5A2.5 2.5 0 0 1 4 17V5.5"
        fill="#3b6e9c"
        stroke="#274b6e"
        strokeWidth={1.2}
      />
      <Path d="M6 17h12.5v2.5H6.5A1.5 1.5 0 0 1 5 18a1 1 0 0 1 1-1z" fill="#f1f5f9" />
      <Path d="M8.5 3.5v13" stroke="#274b6e" strokeWidth={1.2} />
      {/* Red bookmark */}
      <Polygon points="14,17 16.5,17 16.5,22 15.25,20.8 14,22" fill="#ef4444" />
    </Svg>
  );
}

// Suggestion 2 Icon: Target & Magnifier Focus Reset
function FocusSuggestionIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="6" width="16" height="12" rx="2" fill="#fde68a" stroke="#d97706" strokeWidth={1} />
      <Circle cx="13" cy="12" r="5" fill="#ffffff" stroke="#ef4444" strokeWidth={1.8} />
      <Circle cx="13" cy="12" r="2.2" fill="#f97316" />
      <Path d="M18.5 6.5L13.5 11.5" stroke="#0f766e" strokeWidth={1.6} strokeLinecap="round" />
      <Circle cx="7" cy="9" r="3" fill="#e0f2fe" stroke="#64748b" strokeWidth={1.2} />
      <Line x1="4.8" y1="11.2" x2="2.8" y2="13.5" stroke="#64748b" strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

// Suggestion 3 Icon: Practice Paper Notepad & Pencil
function PaperSuggestionIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Polygon points="5,5 16,3 19,18 8,20" fill="#fef3c7" stroke="#d6b88d" strokeWidth={1} />
      <Line x1="8" y1="9" x2="14.5" y2="7.8" stroke="#9ca3af" strokeWidth={1.2} strokeLinecap="round" />
      <Line x1="8.5" y1="12" x2="15" y2="10.8" stroke="#9ca3af" strokeWidth={1.2} strokeLinecap="round" />
      <Line x1="9" y1="15" x2="13" y2="14.2" stroke="#9ca3af" strokeWidth={1.2} strokeLinecap="round" />
      {/* Pencil */}
      <Path d="M15.5 11.5l5-5a1.2 1.2 0 0 1 1.7 1.7l-5 5-2.3.6.6-2.3z" fill="#d97706" stroke="#92400e" strokeWidth={0.8} />
    </Svg>
  );
}

function buildAIResponse(prompt, mode, userProfile) {
  const q = prompt.toLowerCase();
  const grade = userProfile?.class || 'Class 9';

  if (q.includes('mastering') || q.includes('subject')) {
    return mode === 'study'
      ? 'Based on your recent sessions, you are closest to mastering Mathematics (84% accuracy in linear equations). Two quick 10-minute practice sets will push you to Mastery!'
      : 'Top mastery progress: Mathematics (84%), followed by Science (72%) and English (68%).';
  }
  if (q.includes('focus') || q.includes('5 minutes')) {
    return 'Let’s do a 5-minute Focus Reset:\n1. Take 3 slow breaths (4s in, 4s out).\n2. Pick just one mini-goal right now.\n3. I’ll set a 5-minute sprint timer — ready when you are!';
  }
  if (q.includes('practice paper') || q.includes('paper')) {
    return `Here’s a curated ${grade} practice set:\n• Algebra & Linear Equations (15 Qs · 25 min)\n• Coordinate Geometry Quick Drill (10 Qs · 15 min)\nTap "Study" above anytime for step-by-step guided solving.`;
  }
  if (mode === 'search') {
    return `Here’s what I found for "${prompt}":\n• Key concept summary & formulas\n• 3 solved examples tailored for ${grade}\nAsk a follow-up to dive deeper into any step.`;
  }
  return `Let’s break down "${prompt}" step by step:\n1. Core idea — identify what is given and what we need.\n2. Guided method — work through a simple example first.\nTell me what part feels trickiest and we’ll practice together!`;
}

export default function AICompanionScreen({
  userProfile = {},
  onBack,
  onNotifications,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const isSmallScreen = windowWidth < 360;

  const [mode, setMode] = useState('search'); // 'search' | 'study'
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [isListening, setIsListening] = useState(false);

  const floatAnim = useRef(new Animated.Value(0)).current;
  const scrollRef = useRef(null);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -6,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [floatAnim]);

  const gradeText = (() => {
    const cls = userProfile?.class;
    if (!cls || typeof cls !== 'string') return 'Class 9';
    if (/^\d+(st|nd|rd|th)$/i.test(cls.trim())) {
      return `Class ${cls.replace(/[^0-9]/g, '')}`;
    }
    return cls.includes('Class') ? cls : 'Class 9';
  })();

  const suggestions = [
    {
      id: 'mastering',
      text: 'What subject am I closest to mastering?',
      icon: <BookSuggestionIcon />,
    },
    {
      id: 'focus',
      text: 'Reset my focus in 5 minutes',
      icon: <FocusSuggestionIcon />,
    },
    {
      id: 'paper',
      text: `Find a ${gradeText} practice paper`,
      icon: <PaperSuggestionIcon />,
    },
  ];

  const handleSend = (textOverride) => {
    const textToSend = (textOverride ?? query).trim();
    if (!textToSend) return;

    const userMsg = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: textToSend,
    };
    const aiMsg = {
      id: `a_${Date.now() + 1}`,
      sender: 'ai',
      mode,
      text: buildAIResponse(textToSend, mode, userProfile),
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    if (textOverride === undefined) {
      setQuery('');
    }
    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 80);
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Subtle Top & Bottom-Right Atmospheric Mint/Sky Glow */}
      <LinearGradient
        colors={['#e6f5ee', '#f6fcf9', '#ffffff']}
        locations={[0, 0.25, 0.55]}
        style={styles.topGradient}
        pointerEvents="none"
      />
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(209,250,229,0.45)', 'rgba(255,255,255,0.9)']}
        start={{ x: 0.1, y: 0.2 }}
        end={{ x: 0.95, y: 0.85 }}
        style={styles.bottomGlow}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Header Bar */}
        <View
          style={[
            styles.topBar,
            { paddingHorizontal: isSmallScreen ? 14 : 18 },
          ]}
        >
          <View style={styles.topBarLeft}>
            <BackButton onPress={onBack} size={34} />
            <Text style={styles.headerTitle}>AI Companion</Text>
          </View>

          <View style={styles.topBarRight}>
            {messages.length > 0 && (
              <TouchableOpacity
                style={styles.newChatBtn}
                activeOpacity={0.7}
                onPress={() => setMessages([])}
              >
                <Text style={styles.newChatText}>New</Text>
              </TouchableOpacity>
            )}
            <NotificationButton
              onPress={() =>
                onNotifications ? onNotifications() : alert('No new notifications')
              }
              size={34}
            />
          </View>
        </View>

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {/* Segmented Mode Switcher: Search | Study */}
          <View style={styles.modeSwitcherWrap}>
            <View style={styles.modeSwitcherTrack}>
              <TouchableOpacity
                style={[
                  styles.modeTab,
                  mode === 'search' && styles.modeTabActive,
                ]}
                activeOpacity={0.8}
                onPress={() => setMode('search')}
              >
                <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
                  <Circle
                    cx="11"
                    cy="11"
                    r="6.5"
                    stroke={mode === 'search' ? '#111827' : '#64748b'}
                    strokeWidth={2}
                  />
                  {mode === 'search' && (
                    <Circle cx="11" cy="11" r="3" fill="#111827" />
                  )}
                  <Path
                    d="M20 20l-4.2-4.2"
                    stroke={mode === 'search' ? '#111827' : '#64748b'}
                    strokeWidth={2.2}
                    strokeLinecap="round"
                  />
                </Svg>
                <Text
                  style={[
                    styles.modeTabText,
                    mode === 'search' && styles.modeTabTextActive,
                  ]}
                >
                  Search
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.modeTab,
                  mode === 'study' && styles.modeTabActive,
                ]}
                activeOpacity={0.8}
                onPress={() => setMode('study')}
              >
                <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M5 4.5A1.5 1.5 0 0 1 6.5 3H18v15H6.5A1.5 1.5 0 0 0 5 19.5V4.5z"
                    stroke={mode === 'study' ? '#111827' : '#4b5563'}
                    strokeWidth={1.8}
                    strokeLinejoin="round"
                  />
                  <Path
                    d="M5 18.5A1.5 1.5 0 0 1 6.5 17H18v3H6.5A1.5 1.5 0 0 1 5 18.5z"
                    stroke={mode === 'study' ? '#111827' : '#4b5563'}
                    strokeWidth={1.8}
                    strokeLinejoin="round"
                  />
                </Svg>
                <Text
                  style={[
                    styles.modeTabText,
                    mode === 'study' && styles.modeTabTextActive,
                  ]}
                >
                  Study
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {messages.length === 0 ? (
            /* Welcome Hero + Suggestions Layout matching screenshot */
            <View style={styles.welcomeBody}>
              <View style={styles.heroCenter}>
                <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
                  <AICubeMascot size={isSmallScreen ? 78 : 88} />
                </Animated.View>

                <Text
                  style={[
                    styles.heroTitle,
                    isSmallScreen && { fontSize: 20, lineHeight: 26 },
                  ]}
                >
                  What would you like{'\n'}to understand?
                </Text>
              </View>

              {/* Suggested Prompts */}
              <View
                style={[
                  styles.suggestionsContainer,
                  { paddingHorizontal: isSmallScreen ? 18 : 24 },
                ]}
              >
                {suggestions.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.suggestionRow}
                    activeOpacity={0.7}
                    onPress={() => handleSend(item.text)}
                  >
                    <View style={styles.suggestionIcon}>{item.icon}</View>
                    <Text style={styles.suggestionText} numberOfLines={2}>
                      {item.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ) : (
            /* Interactive Chat Messages View */
            <ScrollView
              ref={scrollRef}
              style={styles.chatScroll}
              contentContainerStyle={styles.chatContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <View
                    key={msg.id}
                    style={[
                      styles.msgRow,
                      isUser ? styles.msgRowUser : styles.msgRowAI,
                    ]}
                  >
                    {!isUser && (
                      <View style={styles.msgAvatarBadge}>
                        <AICubeMascot size={26} />
                      </View>
                    )}
                    <View
                      style={[
                        styles.msgBubble,
                        isUser ? styles.msgBubbleUser : styles.msgBubbleAI,
                      ]}
                    >
                      <Text
                        style={[
                          styles.msgText,
                          isUser ? styles.msgTextUser : styles.msgTextAI,
                        ]}
                      >
                        {msg.text}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </ScrollView>
          )}

          {/* Bottom Floating Input Pill: [ +  Ask Youneer          🎤  ↑ ] */}
          <View
            style={[
              styles.inputBarOuter,
              {
                paddingHorizontal: isSmallScreen ? 14 : 18,
                paddingBottom: Math.max(insets.bottom, 16),
              },
            ]}
          >
            <View style={styles.inputPill}>
              <TouchableOpacity
                style={styles.plusBtn}
                activeOpacity={0.7}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 6 }}
                onPress={() =>
                  setQuery((prev) =>
                    prev ? prev : 'Explain quadratic equations simply'
                  )
                }
              >
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M12 5v14M5 12h14"
                    stroke="#1e293b"
                    strokeWidth={2}
                    strokeLinecap="round"
                  />
                </Svg>
              </TouchableOpacity>

              <TextInput
                style={styles.textInput}
                value={query}
                onChangeText={setQuery}
                placeholder={
                  isListening
                    ? 'Listening...'
                    : mode === 'study'
                    ? 'Ask Youneer to teach...'
                    : 'Ask Youneer'
                }
                placeholderTextColor="#475569"
                returnKeyType="send"
                onSubmitEditing={() => handleSend()}
              />

              <View style={styles.inputRightActions}>
                <TouchableOpacity
                  style={styles.micBtn}
                  activeOpacity={0.7}
                  hitSlop={{ top: 10, bottom: 10, left: 6, right: 6 }}
                  onPress={() => setIsListening((prev) => !prev)}
                >
                  <Svg width={19} height={19} viewBox="0 0 24 24" fill="none">
                    <Rect
                      x="9"
                      y="3"
                      width="6"
                      height="11"
                      rx="3"
                      stroke={isListening ? '#059669' : '#1e293b'}
                      strokeWidth={1.9}
                    />
                    <Path
                      d="M5 10a7 7 0 0 0 14 0M12 17v4M9 21h6"
                      stroke={isListening ? '#059669' : '#1e293b'}
                      strokeWidth={1.9}
                      strokeLinecap="round"
                    />
                  </Svg>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.sendBtn,
                    !query.trim() && styles.sendBtnIdle,
                  ]}
                  activeOpacity={0.85}
                  onPress={() => handleSend()}
                >
                  <Svg width={17} height={17} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M12 19V5M6 11l6-6 6 6"
                      stroke="#ffffff"
                      strokeWidth={2.4}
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
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '40%',
  },
  bottomGlow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '45%',
  },
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'android' ? 10 : 6,
    paddingBottom: 10,
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#132a22',
    letterSpacing: -0.3,
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  newChatBtn: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  newChatText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
  },
  modeSwitcherWrap: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 8,
  },
  modeSwitcherTrack: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f3f5',
    borderRadius: 28,
    padding: 5,
    gap: 6,
  },
  modeTab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 22,
  },
  modeTabActive: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  modeTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4b5563',
  },
  modeTabTextActive: {
    color: '#111827',
    fontWeight: '700',
  },
  welcomeBody: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 22,
  },
  heroCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  mascotShadowWrap: {
    marginBottom: 14,
    ...Platform.select({
      ios: {
        shadowColor: '#34d399',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 18,
      },
      android: {
        elevation: 0,
      },
    }),
  },
  heroTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: '#162d25',
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  suggestionsContainer: {
    gap: 16,
    marginBottom: 6,
  },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 4,
  },
  suggestionIcon: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggestionText: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '500',
    color: '#1f2937',
    lineHeight: 20,
  },
  chatScroll: {
    flex: 1,
  },
  chatContent: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 12,
  },
  msgRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  msgRowUser: {
    justifyContent: 'flex-end',
  },
  msgRowAI: {
    justifyContent: 'flex-start',
  },
  msgAvatarBadge: {
    marginBottom: 2,
  },
  msgBubble: {
    maxWidth: '80%',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  msgBubbleUser: {
    backgroundColor: '#059669',
    borderBottomRightRadius: 4,
  },
  msgBubbleAI: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderBottomLeftRadius: 4,
  },
  msgText: {
    fontSize: 14.5,
    lineHeight: 20,
  },
  msgTextUser: {
    color: '#ffffff',
    fontWeight: '500',
  },
  msgTextAI: {
    color: '#1e293b',
    fontWeight: '400',
  },
  inputBarOuter: {
    paddingTop: 6,
  },
  inputPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 28,
    minHeight: 54,
    paddingLeft: 14,
    paddingRight: 10,
    borderWidth: 1,
    borderColor: '#edf2f7',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.08,
        shadowRadius: 16,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  plusBtn: {
    padding: 4,
    marginRight: 6,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: '#0f172a',
    paddingVertical: 10,
    includeFontPadding: false,
  },
  inputRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  micBtn: {
    padding: 4,
  },
  sendBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#059669',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnIdle: {
    backgroundColor: '#04875e',
  },
});

