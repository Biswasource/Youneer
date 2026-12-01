import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Platform,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import RewardModal from '../components/RewardModal';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';

export default function HomeScreen({
  userProfile = {},
  onBack,
  onNavigateTab,
  onPressEducation,
  onPressSkills,
  onPressGoals,
  onPressAI,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  const bgImageHeight = Math.round(windowWidth * (1397 / 786));
  const bgTopOffset = -Math.round(windowWidth * 0.32);

  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'myStuff' | 'ai' | 'teacher' | 'profile'
  const [showRewardModal, setShowRewardModal] = useState(true); // Popup shows first on account creation

  // Extract display name or default to mockup name
  const fullName = userProfile.fullName || 'Sheikh Ayaan';
  const firstName = fullName.split(' ')[0] === 'Sheik' || fullName.split(' ')[0] === 'Sheikh'
    ? fullName.split(' ').slice(0, 2).join(' ')
    : fullName.split(' ')[0];

  const className = userProfile.class || '9th';
  const email = userProfile.email;
  const mobileNumber = userProfile.mobileNumber || '+91 78789 08989';

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Sky & Clouds Atmospheric Background using homeback.png */}
      <View style={styles.backgroundContainer} pointerEvents="none">
        <Image
          source={require('../../assets/homeback.png')}
          style={[
            styles.backgroundImage,
            { top: bgTopOffset, height: bgImageHeight },
          ]}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(255, 255, 255, 0.65)', '#ffffff']}
          locations={[0.0, 0.5, 1.0]}
          style={styles.backgroundFade}
        />
      </View>

      <SafeAreaView style={styles.safeArea}>

        <View style={styles.topHeader}>
          <BackButton onPress={onBack} size={32} />

          <NotificationButton
            onPress={() => alert('No new notifications')}
            size={32}
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Greeting */}
          <Text style={styles.greetingTitle}>Good Morning, {firstName} !</Text>
          <Text style={styles.greetingSubtitle}>Your next chapter starts here.</Text>

          {/* User Profile Card */}
          <View style={styles.profileCard}>
            {/* Avatar Badge with edit pencil */}
            <View style={styles.avatarContainer}>
              <View style={styles.avatarBorder}>
                <Image
                  source={
                    userProfile.profileType === 'teacher'
                      ? require('../../assets/teacher.png')
                      : userProfile.studentGender === 'girl' || userProfile.studentAvatarIndex === 1
                        ? require('../../assets/girl.png')
                        : require('../../assets/avatar_student_hd.png')
                  }
                  style={styles.avatarImg}
                  resizeMode="contain"
                />
              </View>
              {/* Edit Icon */}
              <View style={styles.avatarEditBadge}>
                <Svg width={10} height={10} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"
                    stroke="#94a3b8"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>
            </View>

            {/* Profile Info Details */}
            <View style={styles.profileDetails}>
              {/* User Type */}
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>User Type</Text>
                <Text
                  style={styles.detailValue}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {userProfile.profileType === 'teacher' ? 'Teacher' : 'Student'}- {className} Class
                </Text>
              </View>

              {/* Email */}
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Email Id</Text>
                <TouchableOpacity
                  style={styles.copyRow}
                  activeOpacity={0.7}
                  onPress={() => alert('Email copied!')}
                >
                  <Text
                    style={[styles.detailValue, { flexShrink: 1 }]}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {email}
                  </Text>
                  <Svg width={12} height={12} viewBox="0 0 24 24" fill="none" style={{ marginLeft: 5, flexShrink: 0 }}>
                    <Rect x="9" y="9" width="13" height="13" rx="2" stroke="#94A3B8" strokeWidth="2" />
                    <Path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="#94A3B8" strokeWidth="2" />
                  </Svg>
                </TouchableOpacity>
              </View>

              {/* Mobile Number */}
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Mobile Number</Text>
                <View style={styles.editRow}>
                  <Text
                    style={[styles.detailValue, { flexShrink: 1 }]}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {mobileNumber}
                  </Text>
                  <Svg width={12} height={12} viewBox="0 0 24 24" fill="none" style={{ marginLeft: 5, flexShrink: 0 }}>
                    <Path
                      d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"
                      stroke="#94A3B8"
                      strokeWidth="2"
                    />
                  </Svg>
                </View>
              </View>
            </View>
          </View>

          {/* Assessment / Hidden Qualities Banner with Star Emoji */}
          <View style={styles.assessmentWrapper}>
            <LinearGradient
              colors={['#e4f9ee', '#edfdf5', '#ffffff']}
              locations={[0, 0.4, 1]}
              style={styles.assessmentCard}
            >
              {/* Star Eyes Emoji Mascot */}
              <Image
                source={require('../../assets/star_emoji_hd.png')}
                style={styles.starEmoji}
                resizeMode="contain"
              />

              <Text style={styles.assessmentTitle}>Waiting for your hidden qualities</Text>
              <Text style={styles.assessmentDesc}>
                A little more you. A better way forward. Add your studies, skills and goals to build. An assessment that starts with you.
              </Text>

              {/* Profile Completion Bar */}
              <View style={styles.progressRow}>
                <Text style={styles.progressLabel}>Profile</Text>

                <View style={styles.segmentedBar}>
                  {/* Segment 1: Partially filled */}
                  <View style={styles.segActiveContainer}>
                    <View style={styles.segActiveFill} />
                  </View>
                  <View style={styles.segInactive} />
                  <View style={styles.segInactive} />
                  <View style={styles.segInactive} />
                </View>

                <Text style={styles.progressPercent}>24%</Text>
              </View>
            </LinearGradient>
          </View>

          {/* Congratulations 100 Coins Banner (Tap to re-view reward popup) */}
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => setShowRewardModal(true)}
          >
            <LinearGradient
              colors={['#045638', '#0e8250', '#6ec966']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.coinsBanner}
            >
              <Image
                source={require('../../assets/coin.png')}
                style={styles.coinsImg}
                resizeMode="contain"
              />
              <Text style={styles.coinsBannerText}>
                Congratulations you're in already with 100 coins
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Milestone Action Cards (2 Columns) */}
          <View style={styles.cardsGrid}>
            {/* Card 1: Education (Completed 06/06) */}
            <TouchableOpacity
              style={[styles.actionCard, styles.actionCardActive]}
              activeOpacity={0.85}
              onPress={onPressEducation}
            >
              <View style={styles.cardHeaderRow}>
                {/* Education Icon Asset */}
                <Image
                  source={require('../../assets/education-icon.png')}
                  style={styles.cardIconImg}
                  resizeMode="contain"
                />

                {/* Badge: 06/06 Checkmark */}
                <View style={styles.pillBadgeCompleted}>
                  <Text style={styles.badgeText}>06/06</Text>
                  <Svg width={12} height={12} viewBox="0 0 24 24" fill="none" style={{ marginLeft: 3 }}>
                    <Circle cx="12" cy="12" r="10" fill="#0ec445" />
                    <Path d="M8 12l3 3 5-5" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </Svg>
                </View>
              </View>

              <Text style={styles.cardTitle}>Education</Text>
              <Text style={styles.cardTime}>2 mins</Text>
              <Text style={styles.cardDescription}>School, grade and subjects you study</Text>
            </TouchableOpacity>

            {/* Card 2: Your Skills */}
            <TouchableOpacity
              style={styles.actionCard}
              activeOpacity={0.85}
              onPress={onPressSkills}
            >
              <View style={styles.cardHeaderRow}>
                {/* Skill Icon Asset */}
                <Image
                  source={require('../../assets/skill-icon.png')}
                  style={styles.cardIconImg}
                  resizeMode="contain"
                />

                {/* Badge: 0/06 | 03 */}
                <View style={styles.pillBadge}>
                  <Text style={styles.badgeTextMuted}>0/06 <Text style={{ color: '#cbd5e1' }}>|</Text> 03</Text>
                </View>
              </View>

              <Text style={styles.cardTitle}>Your Skills</Text>
              <Text style={styles.cardTime}>2 mins</Text>
              <Text style={styles.cardDescription}>What you know and want to learn</Text>
            </TouchableOpacity>

            {/* Card 3: Your Goals */}
            <TouchableOpacity
              style={styles.actionCard}
              activeOpacity={0.85}
              onPress={onPressGoals}
            >
              <View style={styles.cardHeaderRow}>
                {/* Goals Icon Asset */}
                <View style={styles.cardIconBox}>
                  <Image
                    source={require('../../assets/goals .png')}
                    style={styles.goalsIconImg}
                    resizeMode="contain"
                  />
                </View>

                {/* Badge: 0/06 | 04 */}
                <View style={styles.pillBadge}>
                  <Text style={styles.badgeTextMuted}>0/06 <Text style={{ color: '#cbd5e1' }}>|</Text> 04</Text>
                </View>
              </View>

              <Text style={styles.cardTitle}>Your Goals</Text>
              <Text style={styles.cardTime}>2 mins</Text>
              <Text style={styles.cardDescription}>What you want to achieve and build</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 100 + insets.bottom }} />
        </ScrollView>

        {/* Floating Bottom Navigation Dock matching reference */}
        <View
          style={[
            styles.bottomDockContainer,
            { bottom: Math.max(insets.bottom + 6, 16) },
          ]}
        >
          <View style={styles.bottomDock}>
            {/* Tab 1: Home */}
            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => setActiveTab('home')}
              activeOpacity={0.7}
            >
              {activeTab === 'home' ? (
                <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M7 6V3.5h2V8"
                    stroke="#1f1f1f"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="#1f1f1f"
                  />
                  <Path
                    d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 0114 20v-5a2 2 0 00-4 0v5a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 013 20v-9.5z"
                    fill="#1f1f1f"
                  />
                </Svg>
              ) : (
                <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M7 6V3.5h2V8"
                    stroke="#4c4c4c"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <Path
                    d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 0114 20v-5a2 2 0 00-4 0v5a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 013 20v-9.5z"
                    stroke="#4c4c4c"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              )}
              <Text style={[styles.tabLabel, activeTab === 'home' && styles.tabLabelActive]}>
                Home
              </Text>
            </TouchableOpacity>

            {/* Tab 2: My Stuff */}
            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => {
                setActiveTab('myStuff');
                if (onNavigateTab) onNavigateTab('myStuff');
              }}
              activeOpacity={0.7}
            >
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
                  stroke={activeTab === 'myStuff' ? '#1f1f1f' : '#4c4c4c'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Rect
                  x="9.5"
                  y="12"
                  width="5"
                  height="2"
                  rx="1"
                  fill={activeTab === 'myStuff' ? '#1f1f1f' : '#4c4c4c'}
                />
              </Svg>
              <Text style={[styles.tabLabel, activeTab === 'myStuff' && styles.tabLabelActive]}>
                My Stuff
              </Text>
            </TouchableOpacity>

            {/* Center Floating AI Companion Medallion */}
            <View style={styles.centerFabWrapper}>
              <TouchableOpacity
                style={styles.centerFab}
                activeOpacity={0.85}
                onPress={() => (onPressAI ? onPressAI() : alert('AI Companion Activated!'))}
              >
                <Image
                  source={require('../../assets/circle_fab_clean.png')}
                  style={styles.fabImg}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* Tab 3: Teacher */}
            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => setActiveTab('teacher')}
              activeOpacity={0.7}
            >
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                <Rect
                  x="3"
                  y="4"
                  width="18"
                  height="16"
                  rx="3"
                  stroke={activeTab === 'teacher' ? '#1f1f1f' : '#4c4c4c'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M16 4v16"
                  stroke={activeTab === 'teacher' ? '#1f1f1f' : '#4c4c4c'}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <Circle
                  cx="9.5"
                  cy="10"
                  r="2.5"
                  stroke={activeTab === 'teacher' ? '#1f1f1f' : '#4c4c4c'}
                  strokeWidth="1.8"
                />
                <Path
                  d="M5.5 17c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5"
                  stroke={activeTab === 'teacher' ? '#1f1f1f' : '#4c4c4c'}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={[styles.tabLabel, activeTab === 'teacher' && styles.tabLabelActive]}>
                Teacher
              </Text>
            </TouchableOpacity>

            {/* Tab 4: Profile */}
            <TouchableOpacity
              style={styles.tabItem}
              onPress={() => {
                setActiveTab('profile');
                if (onNavigateTab) onNavigateTab('profile');
              }}
              activeOpacity={0.7}
            >
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                <Circle
                  cx="12"
                  cy="12"
                  r="9.5"
                  stroke={activeTab === 'profile' ? '#1f1f1f' : '#4c4c4c'}
                  strokeWidth="2"
                />
                <Circle
                  cx="12"
                  cy="9.5"
                  r="3"
                  stroke={activeTab === 'profile' ? '#1f1f1f' : '#4c4c4c'}
                  strokeWidth="1.8"
                />
                <Path
                  d="M6.5 17.5c0-2.8 2.5-4.2 5.5-4.2s5.5 1.4 5.5 4.2"
                  stroke={activeTab === 'profile' ? '#1f1f1f' : '#4c4c4c'}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={[styles.tabLabel, activeTab === 'profile' && styles.tabLabelActive]}>
                Profile
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* Celebration Reward Popup */}
        <RewardModal
          visible={showRewardModal}
          onClose={() => setShowRewardModal(false)}
          onClaim={() => {
            setShowRewardModal(false);
          }}
          coins={100}
          userProfile={userProfile}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 380,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
  },
  backgroundImage: {
    position: 'absolute',
    left: 0,
    width: '100%',
    opacity: 0.58,
  },
  backgroundFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 110,
  },
  safeArea: {
    flex: 1,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 6,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  greetingTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: '#18181b',
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  greetingSubtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 18,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 14,
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarBorder: {
    width: 82,
    height: 94,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#0ec445',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImg: {
    width: 74,
    height: 86,
  },
  avatarEditBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  profileDetails: {
    flex: 1,
    gap: 5,
  },
  detailItem: {},
  detailLabel: {
    fontSize: 11,
    color: '#94a3b8',
    marginBottom: 1,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#18181b',
  },
  copyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assessmentWrapper: {
    marginBottom: 16,
    position: 'relative',
  },
  assessmentCard: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#bbf7d0',
    padding: 16,
    position: 'relative',
  },
  starEmoji: {
    position: 'absolute',
    top: -14,
    right: 10,
    width: 52,
    height: 52,
  },
  assessmentTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#18181b',
    marginBottom: 6,
    maxWidth: '82%',
  },
  assessmentDesc: {
    fontSize: 12,
    lineHeight: 17,
    color: '#475569',
    marginBottom: 16,
    maxWidth: '88%',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#059669',
  },
  segmentedBar: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  segActiveContainer: {
    flex: 1,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#e2e8f0',
    overflow: 'hidden',
  },
  segActiveFill: {
    width: '65%',
    height: '100%',
    backgroundColor: '#059669',
    borderRadius: 4,
  },
  segInactive: {
    flex: 1,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#e2e8f0',
  },
  progressPercent: {
    fontSize: 13,
    fontWeight: '700',
    color: '#059669',
  },
  coinsBanner: {
    borderRadius: 16,
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
    ...Platform.select({
      ios: {
        shadowColor: '#059669',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  coinsImg: {
    width: 52,
    height: 40,
  },
  coinsBannerText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: '#ffffff',
    lineHeight: 17,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  actionCard: {
    width: '48%',
    maxWidth: '49%',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: '#e5e7eb',
    padding: 14,
    minHeight: 145,
    justifyContent: 'space-between',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  actionCardActive: {
    borderColor: '#0ec445',
    borderWidth: 1.8,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#f1f4ed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIconImg: {
    width: 38,
    height: 38,
    borderRadius: 10,
  },
  goalsIconImg: {
    width: 18,
    height: 25,
  },
  pillBadgeCompleted: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
  },
  pillBadge: {
    backgroundColor: '#f8fafc',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  badgeText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#334155',
  },
  badgeTextMuted: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748b',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#18181b',
    marginTop: 2,
  },
  cardTime: {
    fontSize: 10.5,
    color: '#94a3b8',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 11.5,
    lineHeight: 15,
    color: '#64748b',
  },
  bottomDockContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 24 : 16,
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  bottomDock: {
    width: '100%',
    height: 70,
    backgroundColor: '#ffffff',
    borderRadius: 35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.08,
        shadowRadius: 18,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 4,
  },
  tabLabel: {
    fontSize: 11.5,
    color: '#4c4c4c',
    marginTop: 3,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  tabLabelActive: {
    color: '#1f1f1f',
    fontWeight: '700',
  },
  centerFabWrapper: {
    width: 62,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  centerFab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabImg: {
    width: 58,
    height: 58,
  },
});

