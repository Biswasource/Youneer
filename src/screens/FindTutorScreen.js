import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  Modal,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';
import ConnectTeacherModal from '../components/ConnectTeacherModal';

const TUTORS = [
  {
    id: 't1',
    name: 'Ananya Roa',
    verified: true,
    isOnline: true,
    isTopRated: true,
    rating: '4.7',
    reviews: '(2.2K)',
    school: 'Greenfield International School',
    students: '190 Students',
    experience: '10+ Yrs',
    subjects: ['Mathematics', 'Physics', 'Chemistry'],
    rate: 120,
    actionType: 'connect',
    coins: 30,
    uri: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    fallback: require('../../assets/girl.png'),
  },
  {
    id: 't2',
    name: 'Riya Shah',
    verified: true,
    isOnline: false,
    isTopRated: true,
    rating: '4.9',
    reviews: '(1.9K)',
    school: 'Westbridge Academy',
    students: '240 Students',
    experience: '9+ Yrs',
    subjects: ['Mathematics', 'Algebra', 'Geometry'],
    rate: 95,
    actionType: 'message',
    coins: 0,
    uri: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=400',
    fallback: require('../../assets/girl.png'),
  },
  {
    id: 't3',
    name: 'Arjun Mehta',
    verified: true,
    isOnline: false,
    isTopRated: false,
    rating: '4.8',
    reviews: '(1.4K)',
    school: 'Riverside High School',
    students: '185 Students',
    experience: '8+ Yrs',
    subjects: ['Physics', 'Science', 'Astronomy'],
    rate: 105,
    actionType: 'message',
    coins: 0,
    uri: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    fallback: require('../../assets/avatar_teacher_hd.png'),
  },
  {
    id: 't4',
    name: 'Sara Khan',
    verified: true,
    isOnline: false,
    isTopRated: false,
    rating: '4.9',
    reviews: '(980)',
    school: 'Maple Grove School',
    students: '160 Students',
    experience: '7+ Yrs',
    subjects: ['English', 'Writing', 'Literature'],
    rate: 85,
    actionType: 'connect',
    coins: 30,
    uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    fallback: require('../../assets/girl.png'),
  },
  {
    id: 't5',
    name: 'Vikram Nair',
    verified: true,
    isOnline: true,
    isTopRated: true,
    rating: '4.8',
    reviews: '(1.1K)',
    school: 'Oakridge International',
    students: '210 Students',
    experience: '11+ Yrs',
    subjects: ['Computer Science', 'Mathematics'],
    rate: 110,
    actionType: 'connect',
    coins: 30,
    uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    fallback: require('../../assets/teacher.png'),
  },
];

const SORT_OPTIONS = [
  { id: 'default', label: 'Recommended' },
  { id: 'rating', label: 'Highest Rated' },
  { id: 'priceLow', label: 'Lowest Price (/hour)' },
  { id: 'priceHigh', label: 'Highest Price (/hour)' },
];

export default function FindTutorScreen({
  onBack,
  onNotifications,
  onSelectTutor,
  onNavigateTab,
  onPressAI,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const isSmallScreen = windowWidth < 360;

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'online' | 'topRated'
  const [sortBy, setSortBy] = useState('default');
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [connectTutor, setConnectTutor] = useState(null);
  const [availableCoins, setAvailableCoins] = useState(100);
  const [connectedIds, setConnectedIds] = useState([]);
  const [imgErrors, setImgErrors] = useState({});

  const filteredTutors = TUTORS.filter((tutor) => {
    if (activeFilter === 'online' && !tutor.isOnline) return false;
    if (activeFilter === 'topRated' && !tutor.isTopRated) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      tutor.name.toLowerCase().includes(q) ||
      tutor.school.toLowerCase().includes(q) ||
      tutor.subjects.some((sub) => sub.toLowerCase().includes(q))
    );
  }).sort((a, b) => {
    if (sortBy === 'rating') return parseFloat(b.rating) - parseFloat(a.rating);
    if (sortBy === 'priceLow') return a.rate - b.rate;
    if (sortBy === 'priceHigh') return b.rate - a.rate;
    return 0;
  });

  const handleTutorAction = (tutor) => {
    const isConnected = connectedIds.includes(tutor.id);
    if (tutor.actionType === 'connect' && !isConnected) {
      setConnectTutor(tutor);
      return;
    }
    alert(`Opening chat with ${tutor.name}...`);
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Top Subtle Mint/Sky Atmospheric Gradient */}
      <LinearGradient
        colors={['#e6f4ef', '#f4fbf8', '#ffffff']}
        locations={[0, 0.2, 0.45]}
        style={styles.topGradient}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Header Bar */}
        <View
          style={[
            styles.topBar,
            { paddingHorizontal: isSmallScreen ? 14 : 18 },
          ]}
        >
          <View style={styles.topBarLeft}>
            <BackButton onPress={onBack} size={34} />
            <Text style={styles.headerTitle} numberOfLines={1}>
              Find Your Tutor
            </Text>
          </View>
          <NotificationButton
            onPress={() =>
              onNotifications ? onNotifications() : alert('No new notifications')
            }
            size={34}
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: isSmallScreen ? 14 : 18,
              paddingBottom: 108 + insets.bottom,
            },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Floating Search Input Pill */}
          <View style={styles.searchPill}>
            <Svg width={17} height={17} viewBox="0 0 24 24" fill="none">
              <Circle cx="11" cy="11" r="7" stroke="#6b7280" strokeWidth={2} />
              <Path
                d="M20 20l-4-4"
                stroke="#6b7280"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </Svg>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Tutor, subject or school"
              placeholderTextColor="#6b7280"
              returnKeyType="search"
            />
          </View>

          {/* Filter Pills + Sliders Button Row */}
          <View style={styles.filterRow}>
            <View style={styles.filterTrack}>
              {[
                { id: 'all', label: 'All' },
                { id: 'online', label: 'Online' },
                { id: 'topRated', label: 'Top Rated' },
              ].map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <TouchableOpacity
                    key={tab.id}
                    style={[styles.filterTab, isActive && styles.filterTabActive]}
                    activeOpacity={0.8}
                    onPress={() => setActiveFilter(tab.id)}
                  >
                    <Text
                      style={[
                        styles.filterTabText,
                        isActive && styles.filterTabTextActive,
                      ]}
                      numberOfLines={1}
                    >
                      {tab.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              style={styles.slidersBtn}
              activeOpacity={0.8}
              onPress={() => setFilterModalVisible(true)}
            >
              <Svg width={19} height={19} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M6 4v16M12 4v16M18 4v16"
                  stroke="#111827"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                />
                <Path
                  d="M4 9h4M10 15h4M16 10h4"
                  stroke="#111827"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                />
              </Svg>
            </TouchableOpacity>
          </View>

          {/* Tutor Cards List */}
          {filteredTutors.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No tutors matched</Text>
              <Text style={styles.emptySub}>
                Try clearing your search or switching filter tabs.
              </Text>
            </View>
          ) : (
            filteredTutors.map((tutor) => {
              const isConnected = connectedIds.includes(tutor.id);
              const showConnect = tutor.actionType === 'connect' && !isConnected;

              return (
                <TouchableOpacity
                  key={tutor.id}
                  style={styles.tutorCard}
                  activeOpacity={0.86}
                  onPress={() => onSelectTutor && onSelectTutor(tutor)}
                >
                  <View style={styles.cardMainRow}>
                    {/* Left Photo Thumbnail */}
                    <View style={styles.avatarWrap}>
                      <View style={styles.avatarBox}>
                        <Image
                          source={
                            tutor.uri && !imgErrors[tutor.id]
                              ? { uri: tutor.uri }
                              : tutor.fallback
                          }
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [tutor.id]: true }))
                          }
                          style={styles.avatarImg}
                          resizeMode="cover"
                        />
                      </View>
                      {tutor.isOnline && <View style={styles.onlineDot} />}
                    </View>

                    {/* Right Info Column */}
                    <View style={styles.infoCol}>
                      {/* Top Row: Name + Verified Shield | Top Rated + Star Rating */}
                      <View style={styles.topInfoRow}>
                        <View style={styles.nameVerifiedCol}>
                          <View style={styles.nameRow}>
                            <Text style={styles.tutorName} numberOfLines={1}>
                              {tutor.name}
                            </Text>
                            {tutor.verified && (
                              <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                                <Path
                                  d="M12 2.5L4.5 5.8v5.5c0 4.9 3.2 9.4 7.5 10.7 4.3-1.3 7.5-5.8 7.5-10.7V5.8L12 2.5z"
                                  stroke="#1f2937"
                                  strokeWidth={1.8}
                                  strokeLinejoin="round"
                                />
                                <Path
                                  d="M9 12.2l2 2 4-4.2"
                                  stroke="#1f2937"
                                  strokeWidth={1.9}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </Svg>
                            )}
                          </View>

                          {/* School Row */}
                          <View style={styles.iconLineRow}>
                            <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                              <Rect x="4" y="4" width="16" height="17" rx="1.5" fill="#6b7280" />
                              <Rect x="7.5" y="7.5" width="2.5" height="2.5" fill="#ffffff" />
                              <Rect x="14" y="7.5" width="2.5" height="2.5" fill="#ffffff" />
                              <Rect x="7.5" y="12.5" width="2.5" height="2.5" fill="#ffffff" />
                              <Rect x="14" y="12.5" width="2.5" height="2.5" fill="#ffffff" />
                            </Svg>
                            <Text style={styles.schoolText} numberOfLines={1}>
                              {tutor.school}
                            </Text>
                          </View>
                        </View>

                        <View style={styles.rightBadgeCol}>
                          {tutor.isTopRated && (
                            <View style={styles.topRatedPill}>
                              <Text style={styles.topRatedText}>Top Rated</Text>
                            </View>
                          )}
                          <View style={styles.ratingRow}>
                            <Text style={styles.starChar}>★</Text>
                            <Text style={styles.ratingScore}>{tutor.rating}</Text>
                            <Text style={styles.ratingReviews}>{tutor.reviews}</Text>
                          </View>
                        </View>
                      </View>

                      {/* Students & Experience Row */}
                      <View style={styles.statsLineRow}>
                        <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                          <Path
                            d="M22 10L12 5 2 10l10 5 10-5z"
                            stroke="#4b5563"
                            strokeWidth={1.8}
                            strokeLinejoin="round"
                          />
                          <Path
                            d="M6 12v4.5c3 2 9 2 12 0V12"
                            stroke="#4b5563"
                            strokeWidth={1.8}
                            strokeLinecap="round"
                          />
                        </Svg>
                        <Text style={styles.metaText}>{tutor.students}</Text>
                        <Text style={styles.metaDot}>•</Text>
                        <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                          <Rect x="3" y="7" width="18" height="13" rx="2" fill="#4b5563" />
                          <Path
                            d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2"
                            stroke="#4b5563"
                            strokeWidth={1.8}
                          />
                        </Svg>
                        <Text style={styles.metaText}>{tutor.experience}</Text>
                      </View>

                      {/* Subjects Row */}
                      <View style={styles.subjectsLineRow}>
                        <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                          <Path
                            d="M5 3h11a3 3 0 013 3v15H5a2 2 0 01-2-2V5a2 2 0 012-2z"
                            fill="#4b5563"
                          />
                          <Path d="M7 17h10" stroke="#ffffff" strokeWidth={1.6} />
                        </Svg>
                        <Text style={styles.subjectsText} numberOfLines={1}>
                          {tutor.subjects.join('  •  ')}
                        </Text>
                      </View>

                      {/* Price + Action Button Row */}
                      <View style={styles.bottomActionRow}>
                        <View style={styles.priceWrap}>
                          <Text style={styles.priceAmount}>${tutor.rate}</Text>
                          <Text style={styles.priceUnit}>/hour</Text>
                        </View>

                        <TouchableOpacity
                          style={styles.ctaPillBtn}
                          activeOpacity={0.85}
                          onPress={() => handleTutorAction(tutor)}
                        >
                          {showConnect ? (
                            <View style={styles.ctaContentRow}>
                              <Text style={styles.ctaPillText}>
                                Connect for {tutor.coins}
                              </Text>
                              <Image
                                source={require('../../assets/coin1.png')}
                                style={styles.ctaCoinImg}
                                resizeMode="contain"
                              />
                            </View>
                          ) : (
                            <Text style={styles.ctaPillText}>Message</Text>
                          )}
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>

        {/* Floating Student Bottom Navigation Dock */}
        <View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <View style={styles.bottomBar}>
            {/* Home */}
            <TouchableOpacity
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() =>
                onNavigateTab ? onNavigateTab('home') : onBack && onBack()
              }
            >
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 0114 20v-5a2 2 0 00-4 0v5a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 013 20v-9.5z"
                  stroke="#4c4c4c"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text style={styles.tabLabel}>Home</Text>
            </TouchableOpacity>

            {/* My Stuff */}
            <TouchableOpacity
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() => onNavigateTab && onNavigateTab('myStuff')}
            >
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
                  stroke="#4c4c4c"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Rect x="9.5" y="12" width="5" height="2" rx="1" fill="#4c4c4c" />
              </Svg>
              <Text style={styles.tabLabel}>My Stuff</Text>
            </TouchableOpacity>

            {/* Center AI Companion Medallion */}
            <View style={styles.centerFabWrapper}>
              <TouchableOpacity
                style={styles.centerFab}
                activeOpacity={0.85}
                onPress={() =>
                  onPressAI ? onPressAI() : alert('AI Companion Activated!')
                }
              >
                <Image
                  source={require('../../assets/circle_fab_clean.png')}
                  style={styles.fabImg}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* Teacher */}
            <TouchableOpacity style={styles.tabItem} activeOpacity={0.7}>
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Rect
                  x="3"
                  y="4"
                  width="18"
                  height="16"
                  rx="3"
                  stroke="#111827"
                  strokeWidth={2.1}
                />
                <Path d="M16 4v16" stroke="#111827" strokeWidth={1.8} />
                <Circle cx="9.5" cy="10" r="2.3" stroke="#111827" strokeWidth={1.8} />
                <Path
                  d="M5.8 16.8c0-2 1.6-3.2 3.7-3.2s3.7 1.2 3.7 3.2"
                  stroke="#111827"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={[styles.tabLabel, styles.tabLabelActive]}>Teacher</Text>
            </TouchableOpacity>

            {/* Profile */}
            <TouchableOpacity
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() => onNavigateTab && onNavigateTab('profile')}
            >
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Circle cx="12" cy="12" r="9.5" stroke="#4c4c4c" strokeWidth={1.9} />
                <Circle cx="12" cy="9.5" r="3" stroke="#4c4c4c" strokeWidth={1.8} />
                <Path
                  d="M6.8 18.2c1.2-2.2 3.1-3.2 5.2-3.2s4 1 5.2 3.2"
                  stroke="#4c4c4c"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.tabLabel}>Profile</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      {/* Sort / Filter Modal */}
      <Modal
        visible={filterModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setFilterModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Sort Tutors</Text>
            {SORT_OPTIONS.map((opt) => {
              const selected = sortBy === opt.id;
              return (
                <TouchableOpacity
                  key={opt.id}
                  style={[styles.sortOptionRow, selected && styles.sortOptionActive]}
                  activeOpacity={0.75}
                  onPress={() => {
                    setSortBy(opt.id);
                    setFilterModalVisible(false);
                  }}
                >
                  <Text
                    style={[
                      styles.sortOptionText,
                      selected && styles.sortOptionTextActive,
                    ]}
                  >
                    {opt.label}
                  </Text>
                  {selected && <Text style={styles.sortCheck}>✓</Text>}
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>
      </Modal>

      <ConnectTeacherModal
        visible={Boolean(connectTutor)}
        tutor={connectTutor || {}}
        availableCoins={availableCoins}
        onClose={() => setConnectTutor(null)}
        onConfirm={({ tutor: target, coinsSpent }) => {
          if (target?.id) {
            setConnectedIds((prev) => [...prev, target.id]);
          }
          setAvailableCoins((prev) => Math.max(0, prev - coinsSpent));
          setConnectTutor(null);
          alert(`Connected with ${target?.name || 'tutor'}! (${coinsSpent} coins spent)`);
        }}
      />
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
    height: '32%',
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
    flex: 1,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: -0.3,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 4,
  },
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 26,
    height: 48,
    paddingHorizontal: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14.5,
    color: '#111827',
    includeFontPadding: false,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  filterTrack: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f3f5',
    borderRadius: 24,
    padding: 4,
  },
  filterTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterTabActive: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  filterTabText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#374151',
  },
  filterTabTextActive: {
    fontWeight: '700',
    color: '#111827',
  },
  slidersBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  tutorCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 10,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.07,
        shadowRadius: 10,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  cardMainRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 11,
  },
  avatarWrap: {
    width: 96,
    height: 108,
    position: 'relative',
  },
  avatarBox: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#e5e7eb',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  onlineDot: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 13,
    height: 13,
    borderRadius: 6.5,
    backgroundColor: '#22c55e',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  infoCol: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'space-between',
  },
  topInfoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 6,
  },
  nameVerifiedCol: {
    flex: 1,
    minWidth: 0,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  tutorName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    flexShrink: 1,
  },
  iconLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  schoolText: {
    fontSize: 10.5,
    color: '#6b7280',
    flex: 1,
  },
  rightBadgeCol: {
    alignItems: 'flex-end',
    flexShrink: 0,
    gap: 3,
  },
  topRatedPill: {
    backgroundColor: '#fef3c7',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  topRatedText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#a16207',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  starChar: {
    fontSize: 11.5,
    color: '#facc15',
  },
  ratingScore: {
    fontSize: 11,
    fontWeight: '700',
    color: '#111827',
  },
  ratingReviews: {
    fontSize: 10,
    color: '#6b7280',
  },
  statsLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  metaText: {
    fontSize: 10.5,
    color: '#4b5563',
    fontWeight: '500',
  },
  metaDot: {
    fontSize: 10.5,
    color: '#6b7280',
    marginHorizontal: 2,
  },
  subjectsLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 3,
  },
  subjectsText: {
    flex: 1,
    fontSize: 10.5,
    color: '#6b7280',
  },
  bottomActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 8,
  },
  priceWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  priceAmount: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#111827',
  },
  priceUnit: {
    fontSize: 11.5,
    color: '#6b7280',
    fontWeight: '500',
  },
  ctaPillBtn: {
    backgroundColor: '#133134',
    borderRadius: 22,
    paddingVertical: 7,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ctaPillText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#ffffff',
  },
  ctaCoinImg: {
    width: 14,
    height: 14,
  },
  emptyCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  emptySub: {
    fontSize: 12.5,
    color: '#6b7280',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
  },
  modalTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  sortOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 6,
    backgroundColor: '#f8fafc',
  },
  sortOptionActive: {
    backgroundColor: '#e6f4ef',
  },
  sortOptionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  sortOptionTextActive: {
    fontWeight: '700',
    color: '#065f46',
  },
  sortCheck: {
    fontSize: 14,
    fontWeight: '700',
    color: '#059669',
  },
  bottomBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#ffffff',
    width: '92%',
    maxWidth: 460,
    height: 66,
    borderRadius: 33,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.09,
        shadowRadius: 14,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#4c4c4c',
  },
  tabLabelActive: {
    color: '#111827',
    fontWeight: '700',
  },
  centerFabWrapper: {
    width: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerFab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#0284c7',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.22,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  fabImg: {
    width: 50,
    height: 50,
  },
});
