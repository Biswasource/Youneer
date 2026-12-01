import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';
import ConnectTeacherModal from '../components/ConnectTeacherModal';

const DEFAULT_CERTIFICATIONS = [
  {
    id: 'c1',
    title: 'B.Ed. Teaching Certificate',
    issuer: 'State Board of Education',
    year: 'Issued 2015',
  },
  {
    id: 'c2',
    title: 'B.Ed. Teaching Honors',
    issuer: 'State Board of Education',
    year: 'Issued 2015',
  },
];

const DEFAULT_REVIEWS = [
  {
    id: 'rv1',
    date: 'November 2026',
    rating: 5,
    text: 'Explained polynomials with a game-like trick, I finally got degree and zeroes. Super patient!',
  },
  {
    id: 'rv2',
    date: 'October 2026',
    rating: 5,
    text: 'Explained every problem step-by-step and shared great practice notes!',
  },
];

function BlueRibbonBadge() {
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.5l2.1 1.6 2.6-.2 1 2.4 2.3 1.2-.5 2.5 1.3 2.2-1.3 2.2.5 2.5-2.3 1.2-1 2.4-2.6-.2L12 21.5l-2.1-1.6-2.6.2-1-2.4-2.3-1.2.5-2.5L3.2 12l1.3-2.2-.5-2.5 2.3-1.2 1-2.4 2.6.2L12 2.5z"
        fill="#1d74e7"
      />
      <Path
        d="M9 12.2l2 2 4-4.2"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default function TutorDetailScreen({
  tutor = {},
  onBack,
  onNavigateTab,
  onPressAI,
  onNotifications,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const isSmallScreen = windowWidth < 360;

  const [imageError, setImageError] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [connectModalVisible, setConnectModalVisible] = useState(false);
  const [availableCoins, setAvailableCoins] = useState(100);
  const [offerModalVisible, setOfferModalVisible] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');

  const name = tutor.name || 'Ananya Roa';
  const school = tutor.school || 'Greenfield International School';
  const isOnline = tutor.isOnline !== undefined ? tutor.isOnline : true;
  const experience =
    tutor.experience?.replace(/\s*Yrs?/i, ' Years').replace('+', '') ||
    (tutor.exp ? tutor.exp.replace(/yrs?/i, 'Years') : '10 Years');
  const students =
    tutor.students?.replace(/\s*Students?/i, '+') || '245+';
  const rateNum =
    typeof tutor.rate === 'number'
      ? tutor.rate
      : parseInt(String(tutor.rate || '100').replace(/[^0-9]/g, ''), 10) || 100;
  const coins = tutor.coins || tutor.connectCoins || 30;
  const subjectsText = Array.isArray(tutor.subjects)
    ? tutor.subjects.join(', ')
    : tutor.subjects || 'Mathematics, Physics, Chemistry';
  const languagesText = Array.isArray(tutor.languages)
    ? tutor.languages.join(', ')
    : tutor.languages || 'English, Urdu, Spanish';
  const gradesText = tutor.grades || '8th-10th Standard';
  const ratingScore = tutor.rating || '4.9';
  const reviewsCount = tutor.reviews || '(1.2k)';

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Top Subtle Mint/Sky Atmospheric Gradient */}
      <LinearGradient
        colors={['#e6f4ef', '#f4fbf8', '#ffffff']}
        locations={[0, 0.2, 0.44]}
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
              Tutor Detail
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
          {/* Main Tutor Profile Card */}
          <View style={styles.mainCard}>
            {/* Top Row: Photo + Name/School + Online Badge */}
            <View style={styles.cardHeaderRow}>
              <View style={styles.avatarBox}>
                <Image
                  source={
                    tutor.uri && !imageError
                      ? { uri: tutor.uri }
                      : tutor.fallback || require('../../assets/girl.png')
                  }
                  onError={() => setImageError(true)}
                  style={styles.avatarImg}
                  resizeMode="cover"
                />
              </View>

              <View style={styles.identityCol}>
                <View style={styles.nameOnlineRow}>
                  <View style={styles.nameBadgeRow}>
                    <Text style={styles.tutorName} numberOfLines={1}>
                      {name}
                    </Text>
                    <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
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
                  </View>

                  <View
                    style={[
                      styles.statusPill,
                      !isOnline && styles.statusPillOffline,
                    ]}
                  >
                    <View
                      style={[
                        styles.statusDot,
                        !isOnline && styles.statusDotOffline,
                      ]}
                    />
                    <Text
                      style={[
                        styles.statusText,
                        !isOnline && styles.statusTextOffline,
                      ]}
                    >
                      {isOnline ? 'Online' : 'Offline'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.verifiedFromLabel}>Verified from</Text>
                <Text style={styles.schoolName} numberOfLines={2}>
                  {school}
                </Text>
              </View>
            </View>

            {/* 3-Column Metrics Row: Experience | Students | Coaching fee */}
            <View style={styles.metricsRow}>
              <View style={styles.metricCol}>
                <Image
                  source={require('../../assets/experience_profile.png')}
                  style={styles.metricImgIcon}
                  resizeMode="contain"
                />
                <View style={styles.metricTextCol}>
                  <Text style={styles.metricLabel} numberOfLines={1}>
                    Experience
                  </Text>
                  <Text style={styles.metricValue} numberOfLines={1}>
                    {experience}
                  </Text>
                </View>
              </View>

              <View style={styles.metricDivider} />

              <View style={styles.metricCol}>
                <Image
                  source={require('../../assets/education_type_photo.png')}
                  style={styles.metricImgIcon}
                  resizeMode="contain"
                />
                <View style={styles.metricTextCol}>
                  <Text style={styles.metricLabel} numberOfLines={1}>
                    Students
                  </Text>
                  <Text style={styles.metricValue} numberOfLines={1}>
                    {students}
                  </Text>
                </View>
              </View>

              <View style={styles.metricDivider} />

              <View style={styles.metricCol}>
                <Svg width={21} height={21} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"
                    fill="#fbbf24"
                    stroke="#d97706"
                    strokeWidth={1.3}
                  />
                  <Circle cx="7" cy="7" r="1.7" fill="#ffffff" />
                </Svg>
                <View style={styles.metricTextCol}>
                  <Text style={styles.metricLabel} numberOfLines={1}>
                    Coaching fee
                  </Text>
                  <View style={styles.feeValueRow}>
                    <Text style={styles.metricValue}>${rateNum}</Text>
                    <Text style={styles.feeUnit}>/hr</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Action Buttons Row: Connect for 30 🪙 | Make an offer */}
            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.connectPillBtn}
                activeOpacity={0.86}
                onPress={() => {
                  if (!isConnected) {
                    setConnectModalVisible(true);
                  } else {
                    alert(`Opening chat with ${name}...`);
                  }
                }}
              >
                {!isConnected ? (
                  <View style={styles.connectContentRow}>
                    <Text style={styles.connectBtnText}>
                      Connect for {coins}
                    </Text>
                    <Image
                      source={require('../../assets/coin1.png')}
                      style={styles.connectCoinImg}
                      resizeMode="contain"
                    />
                  </View>
                ) : (
                  <Text style={styles.connectBtnText}>Message {name}</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.offerOutlineBtn}
                activeOpacity={0.82}
                onPress={() => {
                  setOfferAmount(String(rateNum));
                  setOfferModalVisible(true);
                }}
              >
                <Text style={styles.offerBtnText}>Make an offer</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Academic Background Section */}
          <Text style={styles.sectionTitle}>Academic Background</Text>
          <View style={styles.academicCard}>
            <View style={styles.academicRow}>
              <View style={styles.academicLabelRow}>
                <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M5 3h11a3 3 0 013 3v15H5a2 2 0 01-2-2V5a2 2 0 012-2z"
                    fill="#374151"
                  />
                  <Path d="M7 17h10" stroke="#ffffff" strokeWidth={1.6} />
                </Svg>
                <Text style={styles.academicLabel}>Subjects</Text>
              </View>
              <Text style={styles.academicValue}>{subjectsText}</Text>
            </View>

            <View style={styles.academicDivider} />

            <View style={styles.academicRow}>
              <View style={styles.academicLabelRow}>
                <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                  <Rect x="3" y="4" width="18" height="16" rx="3" fill="#4b5563" />
                  <Path
                    d="M7 10h6M10 8v2M7 14c1.5 0 3.5-1.5 4-4M14 16l2.5-6 2.5 6M14.8 14h3.4"
                    stroke="#ffffff"
                    strokeWidth={1.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
                <Text style={styles.academicLabel}>Languages</Text>
              </View>
              <Text style={styles.academicValue}>{languagesText}</Text>
            </View>

            <View style={styles.academicDivider} />

            <View style={[styles.academicRow, styles.academicRowLast]}>
              <View style={styles.academicLabelRow}>
                <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M22 10L12 5 2 10l10 5 10-5z"
                    stroke="#374151"
                    strokeWidth={1.9}
                    strokeLinejoin="round"
                  />
                  <Path
                    d="M6 12v4.5c3 2 9 2 12 0V12"
                    stroke="#374151"
                    strokeWidth={1.9}
                    strokeLinecap="round"
                  />
                </Svg>
                <Text style={styles.academicLabel}>Grades</Text>
              </View>
              <Text style={styles.academicValue}>{gradesText}</Text>
            </View>
          </View>

          {/* Certifications Section */}
          <Text style={styles.sectionTitle}>Certifications</Text>
          <View style={styles.certsOuterCard}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.certsHorizontalList}
            >
              {DEFAULT_CERTIFICATIONS.map((cert) => (
                <View key={cert.id} style={styles.certCard}>
                  <BlueRibbonBadge />
                  <View style={styles.certInfoCol}>
                    <Text style={styles.certTitle} numberOfLines={1}>
                      {cert.title}
                    </Text>
                    <Text style={styles.certMeta} numberOfLines={1}>
                      {cert.issuer}
                    </Text>
                    <Text style={styles.certMeta}>{cert.year}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* Reviews Section */}
          <View style={styles.reviewsHeaderRow}>
            <Text style={styles.reviewsHeading}>Reviews</Text>
            <View style={styles.reviewsRatingWrap}>
              <Text style={styles.reviewsStar}>★</Text>
              <Text style={styles.reviewsScore}>{ratingScore}</Text>
              <Text style={styles.reviewsCount}>{reviewsCount}</Text>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.reviewsHorizontalList}
          >
            {DEFAULT_REVIEWS.map((rev) => (
              <View key={rev.id} style={styles.reviewCard}>
                <View style={styles.reviewTopRow}>
                  <Text style={styles.reviewStars}>★★★★★</Text>
                  <Text style={styles.reviewDate}>{rev.date}</Text>
                </View>
                <Text style={styles.reviewBody} numberOfLines={3}>
                  {rev.text}
                </Text>
              </View>
            ))}
          </ScrollView>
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
                  fill="#111827"
                />
              </Svg>
              <Text style={[styles.tabLabel, styles.tabLabelActive]}>Home</Text>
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
            <TouchableOpacity
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() =>
                onNavigateTab ? onNavigateTab('teacher') : onBack && onBack()
              }
            >
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Rect
                  x="3"
                  y="4"
                  width="18"
                  height="16"
                  rx="3"
                  stroke="#4c4c4c"
                  strokeWidth={1.9}
                />
                <Path d="M16 4v16" stroke="#4c4c4c" strokeWidth={1.6} />
                <Circle cx="9.5" cy="10" r="2.3" stroke="#4c4c4c" strokeWidth={1.7} />
                <Path
                  d="M5.8 16.8c0-2 1.6-3.2 3.7-3.2s3.7 1.2 3.7 3.2"
                  stroke="#4c4c4c"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.tabLabel}>Teacher</Text>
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

      {/* Make an Offer Modal */}
      <Modal
        visible={offerModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setOfferModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setOfferModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalCard}
            activeOpacity={1}
            onPress={() => {}}
          >
            <Text style={styles.modalTitle}>Make an Offer to {name}</Text>
            <Text style={styles.modalSub}>
              Current coaching fee is ${rateNum}/hr. Enter your proposed hourly rate:
            </Text>
            <TextInput
              style={styles.offerInput}
              value={offerAmount}
              onChangeText={setOfferAmount}
              keyboardType="numeric"
              placeholder="Enter amount (USD)"
              placeholderTextColor="#9ca3af"
            />
            <View style={styles.modalBtnRow}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setOfferModalVisible(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalSendBtn}
                onPress={() => {
                  const cleanVal = offerAmount.trim() || String(rateNum);
                  setOfferModalVisible(false);
                  alert(`Offer of $${cleanVal}/hr sent to ${name}!`);
                }}
              >
                <Text style={styles.modalSendText}>Send Offer</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
        </KeyboardAvoidingView>
      </Modal>

      <ConnectTeacherModal
        visible={connectModalVisible}
        tutor={{ ...tutor, name, coins }}
        availableCoins={availableCoins}
        onClose={() => setConnectModalVisible(false)}
        onConfirm={({ coinsSpent }) => {
          setConnectModalVisible(false);
          setIsConnected(true);
          setAvailableCoins((prev) => Math.max(0, prev - coinsSpent));
          alert(`Connected with ${name}! (${coinsSpent} coins spent)`);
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
    height: '30%',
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
    color: '#132a22',
    letterSpacing: -0.3,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 6,
  },
  mainCard: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 14,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  avatarBox: {
    width: 72,
    height: 72,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#e5e7eb',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  identityCol: {
    flex: 1,
    minWidth: 0,
  },
  nameOnlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 2,
  },
  nameBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
    minWidth: 0,
  },
  tutorName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#111827',
    flexShrink: 1,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#ecfdf5',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3,
    flexShrink: 0,
  },
  statusPillOffline: {
    backgroundColor: '#f3f4f6',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#16a34a',
  },
  statusDotOffline: {
    backgroundColor: '#9ca3af',
  },
  statusText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#15803d',
  },
  statusTextOffline: {
    color: '#6b7280',
  },
  verifiedFromLabel: {
    fontSize: 11.5,
    color: '#6b7280',
    marginTop: 1,
  },
  schoolName: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#111827',
    lineHeight: 18,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
    marginBottom: 16,
  },
  metricCol: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  metricImgIcon: {
    width: 22,
    height: 22,
  },
  metricTextCol: {
    minWidth: 0,
  },
  metricLabel: {
    fontSize: 10,
    color: '#6b7280',
  },
  metricValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
  feeValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  feeUnit: {
    fontSize: 10.5,
    color: '#6b7280',
    fontWeight: '500',
  },
  metricDivider: {
    width: 1,
    height: 26,
    backgroundColor: '#e5e7eb',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  connectPillBtn: {
    flex: 1,
    backgroundColor: '#133134',
    borderRadius: 24,
    paddingVertical: 11.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  connectBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#ffffff',
  },
  connectCoinImg: {
    width: 15,
    height: 15,
  },
  offerOutlineBtn: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    borderWidth: 1.2,
    borderColor: '#d1d5db',
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  offerBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  academicCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 6,
    marginBottom: 20,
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
        elevation: 2.5,
      },
    }),
  },
  academicRow: {
    paddingVertical: 11,
  },
  academicRowLast: {
    paddingBottom: 12,
  },
  academicLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 4,
  },
  academicLabel: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  academicValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  academicDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  certsOuterCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 12,
    marginBottom: 20,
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
        elevation: 2.5,
      },
    }),
  },
  certsHorizontalList: {
    gap: 10,
    paddingRight: 4,
  },
  certCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 10,
    paddingHorizontal: 12,
    minWidth: 214,
  },
  certInfoCol: {
    flex: 1,
    minWidth: 0,
  },
  certTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  certMeta: {
    fontSize: 11.5,
    color: '#6b7280',
    lineHeight: 15,
  },
  reviewsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  reviewsHeading: {
    fontSize: 15.5,
    fontWeight: '600',
    color: '#374151',
  },
  reviewsRatingWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reviewsStar: {
    fontSize: 15,
    color: '#facc15',
  },
  reviewsScore: {
    fontSize: 14,
    fontWeight: '700',
    color: '#133134',
  },
  reviewsCount: {
    fontSize: 13.5,
    color: '#6b7280',
  },
  reviewsHorizontalList: {
    gap: 12,
    paddingRight: 10,
  },
  reviewCard: {
    width: 248,
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 14,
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
        elevation: 2.5,
      },
    }),
  },
  reviewTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reviewStars: {
    fontSize: 13,
    color: '#fb923c',
    letterSpacing: 1,
  },
  reviewDate: {
    fontSize: 11.5,
    color: '#6b7280',
    fontWeight: '500',
  },
  reviewBody: {
    fontSize: 12.5,
    color: '#4b5563',
    lineHeight: 18,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 330,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  modalSub: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 18,
    marginBottom: 14,
  },
  offerInput: {
    borderWidth: 1.2,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
    marginBottom: 16,
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modalCancelBtn: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#d1d5db',
    paddingVertical: 11,
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#374151',
  },
  modalSendBtn: {
    flex: 1,
    borderRadius: 14,
    backgroundColor: '#133134',
    paddingVertical: 11,
    alignItems: 'center',
  },
  modalSendText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#ffffff',
  },
});
