import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Line } from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';

// Layout is designed for this width and scaled for every other device
const BASE_WIDTH = 393;

// Text follows the phone's font-size setting, but only up to 15% larger,
// so large system fonts can never break the layout
const Txt = (props) => <Text maxFontSizeMultiplier={1.15} {...props} />;

// Default initial conversations for the teacher
const INITIAL_CONVERSATIONS = [
  {
    id: 'zain_ahmed',
    name: 'Zain Ahmed',
    gradeBoard: 'Class 9 · CBSE',
    school: 'Amman Academy',
    lastMessage: "Hi! I'm looking for help with mathematics.",
    time: '10:15 AM',
    unreadCount: 1,
    tag: 'Connected · 59 coins spent',
    tagType: 'connected',
    category: 'requests',
    online: true,
    avatarImage: require('../../assets/avatar_student_hd.png'),
    initials: 'ZA',
    coins: '59 coins',
  },
  {
    id: 'omar_khan',
    name: 'Omar Khan',
    gradeBoard: 'Class 8 · CBSE',
    school: 'Delhi Public School',
    lastMessage: "Thank you ma'am, see you in class tomorrow!",
    time: 'Yesterday',
    unreadCount: 0,
    tag: 'Enrolled Student',
    tagType: 'enrolled',
    category: 'enrolled',
    online: false,
    avatarImage: require('../../assets/avatar_teacher_hd.png'),
    initials: 'OK',
    coins: 'Active',
  },
  {
    id: 'priya_sharma',
    name: 'Priya Sharma',
    gradeBoard: 'Class 10 · ICSE',
    school: 'The Heritage School',
    lastMessage: 'Can we review the quadratic equations doubts today?',
    time: 'Wednesday',
    unreadCount: 0,
    tag: 'Enrolled Student',
    tagType: 'enrolled',
    category: 'enrolled',
    online: true,
    avatarImage: require('../../assets/girl.png'),
    initials: 'PS',
    coins: 'Active',
  },
  {
    id: 'aarav_patel',
    name: 'Aarav Patel',
    gradeBoard: 'Class 9 · CBSE',
    school: 'National Public School',
    lastMessage: 'Looking for coaching in Maths & Physics.',
    time: 'Nov 17',
    unreadCount: 0,
    tag: 'Coaching Request',
    tagType: 'request',
    category: 'requests',
    online: false,
    avatarImage: require('../../assets/avatar_student_hd.png'),
    initials: 'AP',
    coins: '59 coins',
  },
];

export default function TeacherMessagesScreen({
  onBack,
  onNavigateTab,
  onSelectConversation,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  // One scale factor for every device (phones ~0.9 to 1.1, tablets capped)
  const s = Math.min(Math.max(windowWidth / BASE_WIDTH, 0.9), 1.15);
  const sz = (n) => Math.round(n * s);

  const isTablet = windowWidth >= 600;

  const styles = useMemo(
    () => createStyles(s, windowWidth, insets, isTablet),
    [s, windowWidth, insets, isTablet]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all'); // 'all' | 'unread' | 'enrolled' | 'requests'

  // Filter conversations based on selected tab and search query
  const filteredConversations = useMemo(() => {
    return INITIAL_CONVERSATIONS.filter((item) => {
      if (selectedFilter === 'unread' && item.unreadCount === 0) return false;
      if (selectedFilter === 'enrolled' && item.category !== 'enrolled') return false;
      if (selectedFilter === 'requests' && item.category !== 'requests') return false;

      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.school.toLowerCase().includes(q) ||
          item.lastMessage.toLowerCase().includes(q) ||
          item.gradeBoard.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [searchQuery, selectedFilter]);

  const unreadTotal = INITIAL_CONVERSATIONS.reduce((acc, curr) => acc + curr.unreadCount, 0);
  const enrolledTotal = INITIAL_CONVERSATIONS.filter((c) => c.category === 'enrolled').length;
  const requestsTotal = INITIAL_CONVERSATIONS.filter((c) => c.category === 'requests').length;

  const filterTabs = [
    { key: 'all', label: 'All', count: INITIAL_CONVERSATIONS.length },
    { key: 'unread', label: 'Unread', count: unreadTotal },
    { key: 'enrolled', label: 'Enrolled', count: enrolledTotal },
    { key: 'requests', label: 'Requests', count: requestsTotal },
  ];

  const sectionTitle =
    selectedFilter === 'all'
      ? 'All Conversations'
      : selectedFilter === 'unread'
        ? 'Unread Messages'
        : selectedFilter === 'enrolled'
          ? 'Enrolled Students'
          : 'Tutoring Requests';

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Sky header background, fading to white */}
      <View style={styles.backgroundContainer} pointerEvents="none">
        <Image
          source={require('../../assets/dream.png')}
          style={styles.backgroundImage}
          resizeMode="cover"
        />
        <LinearGradient
          start={{ x: 0.5, y: 1 }}
          end={{ x: 0.5, y: 0 }}
          colors={[
            '#ffffff',
            '#ffffff',
            'rgba(255, 255, 255, 0.90)',
            'rgba(255, 255, 255, 0.55)',
            'rgba(255, 255, 255, 0.20)',
            'transparent',
          ]}
          locations={[0.0, 0.22, 0.48, 0.7, 0.88, 1.0]}
          style={styles.backgroundFade}
        />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top header bar */}
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <BackButton
              onPress={() => (onNavigateTab ? onNavigateTab('home') : onBack && onBack())}
              size={sz(34)}
            />
            <View style={styles.titleWrap}>
              <Txt style={styles.headerTitle} numberOfLines={1}>
                Messages
              </Txt>
              {unreadTotal > 0 && (
                <View style={styles.headerBadge}>
                  <Txt style={styles.headerBadgeText}>{unreadTotal} new</Txt>
                </View>
              )}
            </View>
          </View>
          <NotificationButton
            onPress={() => alert('No new notifications')}
            size={sz(34)}
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.responsiveWrapper}>
            {/* Search bar */}
            <View style={styles.searchBar}>
              <Svg
                width={sz(18)}
                height={sz(18)}
                viewBox="0 0 24 24"
                fill="none"
                style={styles.searchIcon}
              >
                <Circle cx="11" cy="11" r="7" stroke="#64748b" strokeWidth={2.2} />
                <Path d="M20 20l-4-4" stroke="#64748b" strokeWidth={2.2} strokeLinecap="round" />
              </Svg>
              <TextInput
                style={styles.searchInput}
                placeholder="Search students, subjects, or chats..."
                placeholderTextColor="#94a3b8"
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoCorrect={false}
                maxFontSizeMultiplier={1.15}
                numberOfLines={1}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity
                  onPress={() => setSearchQuery('')}
                  style={styles.clearBtn}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Svg width={sz(14)} height={sz(14)} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M18 6L6 18M6 6l12 12"
                      stroke="#94a3b8"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                    />
                  </Svg>
                </TouchableOpacity>
              )}
            </View>

            {/* Filter chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterTabsRow}
              style={styles.filterScroll}
              keyboardShouldPersistTaps="handled"
            >
              {filterTabs.map((tab) => {
                const isActive = selectedFilter === tab.key;
                return (
                  <TouchableOpacity
                    key={tab.key}
                    style={[
                      styles.filterTabPill,
                      isActive && styles.filterTabPillActive,
                    ]}
                    onPress={() => setSelectedFilter(tab.key)}
                    activeOpacity={0.75}
                  >
                    <Txt
                      style={[
                        styles.filterTabText,
                        isActive && styles.filterTabTextActive,
                      ]}
                    >
                      {tab.label}
                    </Txt>
                    {tab.count > 0 && (
                      <View
                        style={[
                          styles.filterCountBadge,
                          isActive && styles.filterCountBadgeActive,
                        ]}
                      >
                        <Txt
                          style={[
                            styles.filterCountText,
                            isActive && styles.filterCountTextActive,
                          ]}
                        >
                          {tab.count}
                        </Txt>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Section header */}
            <View style={styles.sectionHeaderRow}>
              <Txt style={styles.sectionTitle} numberOfLines={1}>
                {sectionTitle}
              </Txt>
              <Txt style={styles.sectionCountText}>
                {filteredConversations.length}{' '}
                {filteredConversations.length === 1 ? 'chat' : 'chats'}
              </Txt>
            </View>

            {/* Conversations list */}
            {filteredConversations.length === 0 ? (
              <View style={styles.emptyContainer}>
                <View style={styles.emptyIconCircle}>
                  <Svg width={sz(32)} height={sz(32)} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                      stroke="#94a3b8"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </View>
                <Txt style={styles.emptyTitle}>No messages found</Txt>
                <Txt style={styles.emptySubtitle}>
                  {searchQuery.length > 0
                    ? `No chats matching "${searchQuery}"`
                    : 'There are no conversations in this category.'}
                </Txt>
              </View>
            ) : (
              <View style={styles.conversationsList}>
                {filteredConversations.map((item) => {
                  const isUnread = item.unreadCount > 0;
                  const isConnectedTag = item.tagType === 'connected';

                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.conversationCard,
                        isUnread && styles.conversationCardUnread,
                      ]}
                      activeOpacity={0.78}
                      onPress={() => {
                        if (onSelectConversation) {
                          onSelectConversation(item);
                        } else {
                          alert(`Open chat with ${item.name}`);
                        }
                      }}
                    >
                      <View style={styles.cardContentRow}>
                        {/* Avatar with online indicator */}
                        <View style={styles.avatarContainer}>
                          <Image
                            source={item.avatarImage}
                            style={styles.avatarImg}
                            resizeMode="cover"
                          />
                          {item.online && <View style={styles.onlineDot} />}
                        </View>

                        {/* Info column */}
                        <View style={styles.infoCol}>
                          <View style={styles.nameRow}>
                            <Txt
                              style={[
                                styles.studentName,
                                isUnread && styles.studentNameUnread,
                              ]}
                              numberOfLines={1}
                            >
                              {item.name}
                            </Txt>
                            <Txt
                              style={[
                                styles.timeText,
                                isUnread && styles.timeTextUnread,
                              ]}
                              numberOfLines={1}
                            >
                              {item.time}
                            </Txt>
                          </View>

                          <Txt style={styles.schoolSubtitle} numberOfLines={1}>
                            {item.gradeBoard} · {item.school}
                          </Txt>

                          <View style={styles.messageSnippetRow}>
                            <Txt
                              style={[
                                styles.lastMessageText,
                                isUnread && styles.lastMessageTextUnread,
                              ]}
                              numberOfLines={1}
                            >
                              {item.lastMessage}
                            </Txt>
                            {isUnread && (
                              <View style={styles.unreadPill}>
                                <Txt style={styles.unreadPillText}>
                                  {item.unreadCount}
                                </Txt>
                              </View>
                            )}
                          </View>

                          <View style={styles.tagWrapper}>
                            <View
                              style={[
                                styles.statusBadge,
                                isConnectedTag
                                  ? styles.statusBadgeGreen
                                  : styles.statusBadgeBlue,
                              ]}
                            >
                              <Txt
                                style={[
                                  styles.statusBadgeText,
                                  isConnectedTag
                                    ? styles.statusBadgeTextGreen
                                    : styles.statusBadgeTextBlue,
                                ]}
                                numberOfLines={1}
                              >
                                {item.tag}
                              </Txt>
                            </View>
                          </View>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}
          </View>
        </ScrollView>

        {/* Floating bottom navigation */}
        <View style={styles.bottomBarContainer} pointerEvents="box-none">
          <View style={styles.bottomBar}>
            {/* Home */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() => (onNavigateTab ? onNavigateTab('home') : onBack && onBack())}
              activeOpacity={0.7}
            >
              <Svg width={sz(22)} height={sz(22)} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9.5z"
                  stroke="#64748b"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Txt style={styles.navTabText} numberOfLines={1}>
                Home
              </Txt>
            </TouchableOpacity>

            {/* Students */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() => (onNavigateTab ? onNavigateTab('students') : alert('Students'))}
              activeOpacity={0.7}
            >
              <Svg width={sz(22)} height={sz(22)} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
                  stroke="#64748b"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Circle cx="9" cy="7" r="4" stroke="#64748b" strokeWidth={2} />
                <Path
                  d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
                  stroke="#64748b"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Txt style={styles.navTabText} numberOfLines={1}>
                Students
              </Txt>
            </TouchableOpacity>

            {/* Center AI companion */}
            <View style={styles.centerFabWrapper}>
              <TouchableOpacity
                style={styles.centerFab}
                activeOpacity={0.85}
                onPress={() =>
                  onNavigateTab ? onNavigateTab('ai') : alert('AI Companion Activated!')
                }
              >
                <Image
                  source={require('../../assets/circle_fab_clean.png')}
                  style={styles.centerFabImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* Messages (active) */}
            <TouchableOpacity style={styles.navTab} activeOpacity={0.7}>
              <Svg width={sz(22)} height={sz(22)} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                  stroke="#059669"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Line x1="8" y1="9" x2="16" y2="9" stroke="#059669" strokeWidth={1.8} strokeLinecap="round" />
                <Line x1="8" y1="13" x2="13" y2="13" stroke="#059669" strokeWidth={1.8} strokeLinecap="round" />
              </Svg>
              <Txt style={[styles.navTabText, styles.navTabTextActive]} numberOfLines={1}>
                Messages
              </Txt>
            </TouchableOpacity>

            {/* Profile */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() => (onNavigateTab ? onNavigateTab('profile') : alert('Profile'))}
              activeOpacity={0.7}
            >
              <Svg width={sz(22)} height={sz(22)} viewBox="0 0 24 24" fill="none">
                <Circle cx="12" cy="12" r="9.5" stroke="#64748b" strokeWidth={2} />
                <Circle cx="12" cy="9.5" r="3.2" stroke="#64748b" strokeWidth={1.8} />
                <Path
                  d="M6.5 17.5c1.4-2.2 3.3-3.2 5.5-3.2s4.1 1 5.5 3.2"
                  stroke="#64748b"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                />
              </Svg>
              <Txt style={styles.navTabText} numberOfLines={1}>
                Profile
              </Txt>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

// Every size is scaled by `s`, so the screen keeps the same proportions everywhere
function createStyles(s, windowWidth, insets, isTablet) {
  const sz = (n) => Math.round(n * s);
  // Fonts scale a little less than boxes so they stay readable on small phones
  const fs = (n) => Math.round(n * Math.min(Math.max(s, 0.95), 1.12) * 10) / 10;
  const pad = Math.max(12, Math.round(windowWidth * 0.045));
  const barHeight = sz(64);

  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: '#ffffff',
    },
    backgroundContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: insets.top + sz(240),
      overflow: 'hidden',
      backgroundColor: '#ffffff',
    },
    backgroundImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
    },
    backgroundFade: {
      ...StyleSheet.absoluteFillObject,
    },
    safeArea: {
      flex: 1,
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: pad,
      paddingTop: Platform.OS === 'android' ? sz(12) : sz(6),
      paddingBottom: sz(10),
    },
    topBarLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(12),
      flex: 1,
      minWidth: 0,
      marginRight: sz(10),
    },
    titleWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(8),
      flexShrink: 1,
      minWidth: 0,
    },
    headerTitle: {
      fontSize: fs(22),
      fontWeight: '800',
      color: '#0f172a',
      letterSpacing: -0.4,
      flexShrink: 1,
    },
    headerBadge: {
      backgroundColor: '#ecfdf5',
      borderWidth: 1,
      borderColor: '#a7f3d0',
      borderRadius: sz(12),
      paddingHorizontal: sz(8),
      paddingVertical: sz(2),
      flexShrink: 0,
    },
    headerBadgeText: {
      fontSize: fs(11),
      fontWeight: '700',
      color: '#059669',
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      paddingTop: sz(4),
      paddingHorizontal: pad,
      // Always clears the floating bar + the floating button + the home indicator
      paddingBottom: barHeight + sz(40) + Math.max(insets.bottom, sz(12)),
    },
    responsiveWrapper: {
      width: '100%',
      maxWidth: isTablet ? 640 : 560,
      alignSelf: 'center',
    },

    // ----- Search -----
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#ffffff',
      borderRadius: sz(23),
      borderWidth: 1.2,
      borderColor: '#e2e8f0',
      paddingHorizontal: sz(14),
      height: sz(46),
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 6,
      elevation: 2,
      marginBottom: sz(14),
    },
    searchIcon: {
      marginRight: sz(10),
      flexShrink: 0,
    },
    searchInput: {
      flex: 1,
      minWidth: 0,
      fontSize: fs(14),
      color: '#0f172a',
      paddingVertical: 0,
    },
    clearBtn: {
      padding: sz(4),
      marginLeft: sz(4),
    },

    // ----- Filter chips -----
    filterScroll: {
      marginBottom: sz(16),
      flexGrow: 0,
    },
    filterTabsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(8),
      paddingVertical: sz(2),
      paddingRight: sz(4),
    },
    filterTabPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(6),
      backgroundColor: '#f8fafc',
      borderWidth: 1,
      borderColor: '#e2e8f0',
      borderRadius: sz(20),
      paddingHorizontal: sz(14),
      paddingVertical: sz(7),
    },
    filterTabPillActive: {
      backgroundColor: '#059669',
      borderColor: '#059669',
      shadowColor: '#059669',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 2,
    },
    filterTabText: {
      fontSize: fs(13),
      fontWeight: '600',
      color: '#475569',
    },
    filterTabTextActive: {
      color: '#ffffff',
      fontWeight: '700',
    },
    filterCountBadge: {
      backgroundColor: '#e2e8f0',
      borderRadius: sz(10),
      paddingHorizontal: sz(6),
      paddingVertical: 1,
      minWidth: sz(18),
      alignItems: 'center',
    },
    filterCountBadgeActive: {
      backgroundColor: 'rgba(255, 255, 255, 0.25)',
    },
    filterCountText: {
      fontSize: fs(11),
      fontWeight: '700',
      color: '#475569',
    },
    filterCountTextActive: {
      color: '#ffffff',
    },

    // ----- Section header -----
    sectionHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: sz(12),
      paddingHorizontal: sz(2),
    },
    sectionTitle: {
      fontSize: fs(15),
      fontWeight: '700',
      color: '#1e293b',
      letterSpacing: -0.2,
      flexShrink: 1,
      marginRight: sz(8),
    },
    sectionCountText: {
      fontSize: fs(12),
      color: '#64748b',
      fontWeight: '500',
      flexShrink: 0,
    },

    // ----- Conversation cards -----
    conversationsList: {
      gap: sz(12),
    },
    conversationCard: {
      backgroundColor: '#ffffff',
      borderRadius: sz(18),
      padding: sz(14),
      borderWidth: 1.2,
      borderColor: '#f1f5f9',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 6,
      elevation: 2,
    },
    conversationCardUnread: {
      borderColor: '#a7f3d0',
      backgroundColor: '#fcfdfd',
    },
    cardContentRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    avatarContainer: {
      position: 'relative',
      marginRight: sz(14),
      flexShrink: 0,
    },
    avatarImg: {
      width: sz(50),
      height: sz(50),
      borderRadius: sz(25),
      backgroundColor: '#f1f5f9',
    },
    onlineDot: {
      position: 'absolute',
      bottom: 1,
      right: 1,
      width: sz(12),
      height: sz(12),
      borderRadius: sz(6),
      backgroundColor: '#10b981',
      borderWidth: 2,
      borderColor: '#ffffff',
    },
    infoCol: {
      flex: 1,
      minWidth: 0,
    },
    nameRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: sz(3),
    },
    studentName: {
      fontSize: fs(15.5),
      fontWeight: '700',
      color: '#0f172a',
      flex: 1,
      marginRight: sz(8),
    },
    studentNameUnread: {
      fontWeight: '800',
      color: '#047857',
    },
    timeText: {
      fontSize: fs(11.5),
      color: '#94a3b8',
      fontWeight: '500',
      flexShrink: 0,
    },
    timeTextUnread: {
      color: '#059669',
      fontWeight: '700',
    },
    schoolSubtitle: {
      fontSize: fs(12),
      color: '#64748b',
      marginBottom: sz(6),
    },
    messageSnippetRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: sz(8),
      gap: sz(8),
    },
    lastMessageText: {
      fontSize: fs(13),
      color: '#64748b',
      flex: 1,
      minWidth: 0,
      lineHeight: Math.round(fs(13) * 1.4),
    },
    lastMessageTextUnread: {
      color: '#0f172a',
      fontWeight: '600',
    },
    unreadPill: {
      backgroundColor: '#059669',
      borderRadius: sz(10),
      paddingHorizontal: sz(7),
      paddingVertical: sz(2),
      minWidth: sz(20),
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    unreadPillText: {
      color: '#ffffff',
      fontSize: fs(11),
      fontWeight: '700',
    },
    tagWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    statusBadge: {
      paddingHorizontal: sz(8),
      paddingVertical: sz(3),
      borderRadius: sz(8),
      flexShrink: 1,
      maxWidth: '100%',
    },
    statusBadgeGreen: {
      backgroundColor: '#ecfdf5',
      borderWidth: 1,
      borderColor: '#d1fae5',
    },
    statusBadgeBlue: {
      backgroundColor: '#eff6ff',
      borderWidth: 1,
      borderColor: '#dbeafe',
    },
    statusBadgeText: {
      fontSize: fs(11),
      fontWeight: '700',
    },
    statusBadgeTextGreen: {
      color: '#059669',
    },
    statusBadgeTextBlue: {
      color: '#2563eb',
    },

    // ----- Empty state -----
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: sz(50),
    },
    emptyIconCircle: {
      width: sz(64),
      height: sz(64),
      borderRadius: sz(32),
      backgroundColor: '#f1f5f9',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: sz(14),
    },
    emptyTitle: {
      fontSize: fs(16),
      fontWeight: '700',
      color: '#1e293b',
      marginBottom: sz(4),
    },
    emptySubtitle: {
      fontSize: fs(13),
      color: '#94a3b8',
      textAlign: 'center',
      maxWidth: sz(240),
    },

    // ----- Bottom navigation -----
    bottomBarContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      alignItems: 'center',
      paddingBottom: Math.max(insets.bottom, sz(12)),
    },
    bottomBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      backgroundColor: '#ffffff',
      width: Math.min(windowWidth * 0.92, 460),
      height: barHeight,
      borderRadius: barHeight / 2,
      paddingHorizontal: sz(6),
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.1,
      shadowRadius: 16,
      elevation: 10,
      borderWidth: 1,
      borderColor: '#f1f5f9',
    },
    navTab: {
      flex: 1,
      minWidth: 0,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: sz(4),
    },
    navTabText: {
      fontSize: Math.max(10, fs(10.5)),
      fontWeight: '600',
      color: '#64748b',
      marginTop: sz(2),
    },
    navTabTextActive: {
      color: '#059669',
      fontWeight: '700',
    },
    centerFabWrapper: {
      width: sz(60),
      alignItems: 'center',
      justifyContent: 'center',
    },
    centerFab: {
      width: sz(54),
      height: sz(54),
      borderRadius: sz(27),
      marginTop: -sz(22),
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#0284c7',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.28,
      shadowRadius: 8,
      elevation: 8,
    },
    centerFabImage: {
      width: sz(54),
      height: sz(54),
    },
  });
}