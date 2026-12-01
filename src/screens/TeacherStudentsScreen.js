import React, { useState } from 'react';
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
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Line } from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';

const STUDENTS_DATA = [
  {
    id: '1',
    name: 'Zain Ahmed',
    school: 'Amman Academy',
    boardClass: 'CBSE · Class 9',
    country: 'Jordan',
    connectType: 'coins',
    coins: '59 coins',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    localFallback: require('../../assets/avatar_teacher_hd.png'),
    category: 'All',
  },
  {
    id: '2',
    name: 'Omar Khan',
    school: 'Delhi Public School',
    boardClass: 'CBSE · Class 8',
    country: 'India',
    connectType: 'status',
    status: 'Active',
    localAvatar: require('../../assets/avatar_student_hd.png'),
    category: 'All',
  },
];

export default function TeacherStudentsScreen({
  initialFilter = 'All',
  onBack,
  onNavigateTab,
  onMessageStudent,
  onSelectStudent,
  onViewRequest,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState(initialFilter); // 'Enrolled' | 'All' | 'Request'
  const [zainImageError, setZainImageError] = useState(false);

  // Filtered students
  const filteredStudents = STUDENTS_DATA.filter((student) => {
    const matchesFilter =
      selectedFilter === 'All'
        ? true
        : selectedFilter === 'Enrolled'
          ? student.id === '2' // Omar Khan shown in mockup for 'Enrolled'
          : student.id === '1';

    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.school.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.boardClass.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Header Bar: Back Button, Title, Notification Bell */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={34} />
          <Text style={styles.headerTitle}>Students</Text>
          <NotificationButton onPress={() => alert('No new notifications')} size={34} />
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={styles.searchIcon}>
              <Circle cx="11" cy="11" r="7" stroke="#64748b" strokeWidth={2.2} />
              <Path d="M20 20l-4-4" stroke="#64748b" strokeWidth={2.2} strokeLinecap="round" />
            </Svg>
            <TextInput
              style={styles.searchInput}
              placeholder="Search students, schools or subjects"
              placeholderTextColor="#64748b"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Filter Capsule Tabs */}
        <View style={styles.filterTabsWrapper}>
          <View style={styles.filterTabsCapsule}>
            {['Enrolled', 'All', 'Request'].map((tab) => {
              const isActive = selectedFilter === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  style={[styles.filterTab, isActive && styles.filterTabActive]}
                  onPress={() => setSelectedFilter(tab)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.filterTabText, isActive && styles.filterTabTextActive]}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Main Content List */}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: 110 + insets.bottom },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Section Heading & Subtitle */}
          <Text style={styles.sectionHeading}>
            {selectedFilter === 'Enrolled'
              ? 'Your enrolled students'
              : selectedFilter === 'Request'
                ? 'Requests for your coaching'
                : 'Students to connect with'}
          </Text>
          {selectedFilter === 'Request' && (
            <Text style={styles.sectionSubheading}>
              Students looking for your help
            </Text>
          )}

          {/* If Request Filter Active: Render Request Card */}
          {selectedFilter === 'Request' ? (
            <TouchableOpacity
              style={styles.requestCard}
              activeOpacity={0.9}
              onPress={() =>
                onViewRequest
                  ? onViewRequest({
                    studentName: 'Zain Ahmed',
                    school: 'Amman Academy',
                    board: 'CBSE',
                    grade: 'GRADE 9',
                    age: 'AGE 13',
                    subjects: 'Maths, English & Science',
                    tutoringType: 'Online tutoring · Part time',
                    yourRate: '₹4,000 / month',
                    studentOffer: '₹3,500 / month',
                  })
                  : null
              }
            >
              {/* Top Row: Avatar, Name, Class/CBSE/Jordan */}
              <View style={styles.requestHeaderRow}>
                <View style={styles.requestAvatarWrapper}>
                  <Image
                    source={
                      zainImageError
                        ? require('../../assets/avatar_teacher_hd.png')
                        : { uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' }
                    }
                    onError={() => setZainImageError(true)}
                    style={styles.avatarImage}
                    resizeMode="cover"
                  />
                </View>
                <View style={styles.studentHeaderInfo}>
                  <Text style={styles.studentName}>Zain Ahmed</Text>
                  <Text style={styles.requestSubDetails}>
                    Class 9 · CBSE · Jordan
                  </Text>
                </View>
              </View>

              {/* Subject & Description */}
              <Text style={styles.requestSubjectsTitle}>
                Maths, English & Science
              </Text>
              <Text style={styles.requestDescription}>
                Needs help building confidence in maths.
              </Text>

              {/* Rates Row */}
              <View style={styles.requestRatesRow}>
                <View style={styles.rateCol}>
                  <Text style={styles.rateLabel}>Your rate</Text>
                  <Text style={styles.rateValue}>₹4,000 / month</Text>
                </View>

                <View style={styles.rateCol}>
                  <Text style={styles.rateLabel}>Student offer</Text>
                  <Text style={[styles.rateValue, styles.requestOfferValue]}>
                    ₹3,500 / month
                  </Text>
                </View>
              </View>

              {/* View Request Link */}
              <TouchableOpacity
                onPress={() =>
                  onViewRequest
                    ? onViewRequest({
                      studentName: 'Zain Ahmed',
                      school: 'Amman Academy',
                      board: 'CBSE',
                      grade: 'GRADE 9',
                      age: 'AGE 13',
                      subjects: 'Maths, English & Science',
                      tutoringType: 'Online tutoring · Part time',
                      yourRate: '₹4,000 / month',
                      studentOffer: '₹3,500 / month',
                    })
                    : null
                }
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Text style={styles.viewRequestLink}>View request ›</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ) : (
            /* Standard Students List (All or Enrolled) */
            filteredStudents.map((student) => (
              <TouchableOpacity
                key={student.id}
                style={styles.studentCard}
                activeOpacity={0.92}
                onPress={() => onSelectStudent && onSelectStudent(student)}
              >
                {/* Header Row: Avatar, Name, School */}
                <View style={styles.cardHeaderRow}>
                  <View style={styles.avatarWrapper}>
                    <Image
                      source={
                        student.localAvatar
                          ? student.localAvatar
                          : zainImageError
                            ? student.localFallback
                            : { uri: student.avatar }
                      }
                      onError={() => setZainImageError(true)}
                      style={styles.avatarImage}
                      resizeMode="cover"
                    />
                  </View>
                  <View style={styles.studentHeaderInfo}>
                    <Text style={styles.studentName}>{student.name}</Text>
                    <Text style={styles.studentSchool}>{student.school}</Text>
                  </View>
                </View>

                {/* Middle 3 Columns with Dividers */}
                <View style={styles.metadataRow}>
                  {/* Column 1: Board / Class */}
                  <View style={styles.metaCol}>
                    <Text style={styles.metaLabel}>Board / class</Text>
                    <Text style={styles.metaValue}>{student.boardClass}</Text>
                  </View>

                  <View style={styles.columnDivider} />

                  {/* Column 2: Country */}
                  <View style={styles.metaCol}>
                    <Text style={styles.metaLabel}>Country</Text>
                    <Text style={styles.metaValue}>{student.country}</Text>
                  </View>

                  <View style={styles.columnDivider} />

                  {/* Column 3: Connect / Status */}
                  <View style={styles.metaCol}>
                    <Text style={styles.metaLabel}>
                      {student.connectType === 'coins' ? 'Connect' : 'Status'}
                    </Text>
                    {student.connectType === 'coins' ? (
                      <View style={styles.coinValueRow}>
                        <Image
                          source={require('../../assets/coin.png')}
                          style={styles.coinIcon}
                          resizeMode="contain"
                        />
                        <Text style={styles.metaValue}>{student.coins}</Text>
                      </View>
                    ) : (
                      <Text style={styles.metaValue}>{student.status}</Text>
                    )}
                  </View>
                </View>

                {/* Bottom Message Action Button */}
                <TouchableOpacity
                  style={styles.messageButton}
                  activeOpacity={0.88}
                  onPress={() =>
                    onMessageStudent
                      ? onMessageStudent(student)
                      : alert(`Starting message with ${student.name}`)
                  }
                >
                  <Text style={styles.messageButtonText}>Message</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))
          )}
        </ScrollView>

        {/* Floating Bottom Navigation Bar */}
        <View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <View style={styles.bottomBar}>
            {/* Tab 1: Home */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() => (onNavigateTab ? onNavigateTab('home') : onBack && onBack())}
              activeOpacity={0.7}
            >
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9.5z"
                  stroke="#64748b"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text style={styles.navTabText}>Home</Text>
            </TouchableOpacity>

            {/* Tab 2: Students (Active) */}
            <TouchableOpacity style={styles.navTab} activeOpacity={0.7}>
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
                  stroke="#059669"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Circle cx="9" cy="7" r="4" stroke="#059669" strokeWidth={2.2} />
                <Path
                  d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
                  stroke="#059669"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text style={[styles.navTabText, styles.navTabTextActive]}>
                Students
              </Text>
            </TouchableOpacity>

            {/* Center Floating AI Medallion */}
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

            {/* Tab 4: Messages */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() => (onNavigateTab ? onNavigateTab('messages') : alert('Messages'))}
              activeOpacity={0.7}
            >
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                  stroke="#64748b"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Line x1="8" y1="9" x2="16" y2="9" stroke="#64748b" strokeWidth={1.6} strokeLinecap="round" />
                <Line x1="8" y1="13" x2="13" y2="13" stroke="#64748b" strokeWidth={1.6} strokeLinecap="round" />
              </Svg>
              <Text style={styles.navTabText}>Messages</Text>
            </TouchableOpacity>

            {/* Tab 5: Profile */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() => (onNavigateTab ? onNavigateTab('profile') : alert('Profile'))}
              activeOpacity={0.7}
            >
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                <Circle cx="12" cy="12" r="9.5" stroke="#64748b" strokeWidth={1.9} />
                <Circle cx="12" cy="9.5" r="3.2" stroke="#64748b" strokeWidth={1.8} />
                <Path
                  d="M6.5 17.5c1.4-2.2 3.3-3.2 5.5-3.2s4.1 1 5.5 3.2"
                  stroke="#64748b"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.navTabText}>Profile</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 12 : 6,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.3,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 24,
    height: 46,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#0f172a',
    includeFontPadding: false,
  },
  filterTabsWrapper: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterTabsCapsule: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 24,
    padding: 4,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterTabActive: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  filterTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
  filterTabTextActive: {
    color: '#0f172a',
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  sectionHeading: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 4,
  },
  sectionSubheading: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 16,
  },
  requestCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    padding: 16,
    marginBottom: 16,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  requestHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  requestAvatarWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#e2e8f0',
    marginRight: 12,
  },
  requestSubDetails: {
    fontSize: 12.5,
    color: '#64748b',
    marginTop: 2,
  },
  requestSubjectsTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 3,
  },
  requestDescription: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 14,
  },
  requestRatesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  requestOfferValue: {
    color: '#0a7a50',
  },
  viewRequestLink: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#059669',
  },
  studentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    padding: 16,
    marginBottom: 16,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarWrapper: {
    width: 54,
    height: 54,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#e2e8f0',
    marginRight: 14,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  studentHeaderInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
    letterSpacing: -0.2,
  },
  studentSchool: {
    fontSize: 13.5,
    color: '#64748b',
    marginTop: 2,
  },
  metadataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  metaCol: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 11.5,
    color: '#64748b',
    marginBottom: 3,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  coinValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  coinIcon: {
    width: 15,
    height: 15,
  },
  columnDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#f1f5f9',
    marginHorizontal: 12,
  },
  messageButton: {
    backgroundColor: '#0a7a50',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageButtonText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#ffffff',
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.09,
    shadowRadius: 14,
    elevation: 8,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  navTab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navTabText: {
    fontSize: 10.5,
    fontWeight: '500',
    color: '#64748b',
    marginTop: 3,
  },
  navTabTextActive: {
    color: '#059669',
    fontWeight: '700',
  },
  centerFabWrapper: {
    top: -14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerFab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  centerFabImage: {
    width: 56,
    height: 56,
  },
});

