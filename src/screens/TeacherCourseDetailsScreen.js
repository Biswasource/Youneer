import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
  useWindowDimensions,
  Animated,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, {
  Path,
  Circle,
  Rect,
  Polygon,
  G,
  Defs,
  LinearGradient as SvgGradient,
  Stop,
} from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';
import EditCourseButton from '../components/EditCourseButton';

// Math Banner SVG Illustration matching the reference hero image
function MathBannerIllustration() {
  return (
    <View style={styles.bannerImageContainer}>
      <Svg width="100%" height={190} viewBox="0 0 360 190">
        <Defs>
          <SvgGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#d1fae5" />
            <Stop offset="40%" stopColor="#e6f7ef" />
            <Stop offset="100%" stopColor="#dcfce7" />
          </SvgGradient>
          <SvgGradient id="notebookGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#ffffff" />
            <Stop offset="100%" stopColor="#f8fafc" />
          </SvgGradient>
        </Defs>

        {/* Soft emerald background */}
        <Rect width="360" height="190" fill="url(#bgGrad)" />

        {/* Ambient geometric 3D shapes */}
        <Circle cx="120" cy="65" r="22" fill="#10b981" opacity="0.45" />
        <Circle cx="114" cy="58" r="8" fill="#ffffff" opacity="0.35" />

        {/* Cube outline */}
        <Polygon points="70,40 100,28 100,58 70,70" fill="#a7f3d0" opacity="0.6" />
        <Polygon points="100,28 125,38 125,68 100,58" fill="#6ee7b7" opacity="0.5" />
        <Polygon points="70,40 100,28 125,38 95,50" fill="#34d399" opacity="0.5" />

        {/* Pyramid / Cone on right */}
        <Polygon points="260,20 235,70 285,70" fill="#6ee7b7" opacity="0.6" />
        <Polygon points="305,40 285,115 325,115" fill="#34d399" opacity="0.5" />

        {/* Coordinate graph line behind */}
        <Path
          d="M 160 50 Q 210 15 230 65"
          stroke="#059669"
          strokeWidth="2.5"
          fill="none"
          opacity="0.65"
        />

        {/* Open Notebook Lying on Desk */}
        <G transform="translate(45, 75)">
          {/* Left page */}
          <Polygon points="15,10 135,15 125,95 5,88" fill="url(#notebookGrad)" stroke="#cbd5e1" strokeWidth="1.2" />
          {/* Right page */}
          <Polygon points="135,15 255,10 265,88 145,95" fill="url(#notebookGrad)" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* Spiral binding rings */}
          {[18, 30, 42, 54, 66, 78].map((y, i) => (
            <Circle key={i} cx="135" cy={y} r="3" fill="#64748b" opacity="0.6" />
          ))}

          {/* Parabola drawn on left page */}
          <Path d="M 35 75 Q 70 30 105 75" stroke="#059669" strokeWidth="2.2" fill="none" />

          {/* Geometry Triangle and Circle drawn on right page */}
          <Polygon points="180,25 155,70 205,70" stroke="#0f172a" strokeWidth="1.5" fill="none" opacity="0.75" />
          <Circle cx="225" cy="62" r="14" stroke="#0f172a" strokeWidth="1.5" fill="none" opacity="0.75" />
        </G>

        {/* Ruler on desk */}
        <Polygon points="180,150 310,135 320,152 190,167" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.2" />
      </Svg>

      {/* LIVE Pill Tag on top-left of banner */}
      <View style={styles.liveTag}>
        <Text style={styles.liveTagText}>LIVE</Text>
      </View>
    </View>
  );
}

export default function TeacherCourseDetailsScreen({
  course = {},
  onBack,
  onEditCourse,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const isSmallScreen = windowWidth < 360;
  const isTablet = windowWidth >= 600;

  const title = course.title || 'Algebra Essentials';
  const price = course.price || '₹799';
  const duration = course.duration || '120 hours';
  const targetClass = course.targetClass || 'CBSE · Class 9';
  const teacherName = course.teacherName || 'Dr Meera Shah';

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 260,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 80,
        friction: 9,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Header Bar: Back Button, Title, Notification Bell */}
        <View
          style={[
            styles.topBar,
            { paddingHorizontal: isSmallScreen ? 14 : 20 },
          ]}
        >
          <BackButton onPress={onBack} size={isSmallScreen ? 32 : 34} />
          <Text
            style={[
              styles.headerTitle,
              isSmallScreen && { fontSize: 18 },
            ]}
          >
            Course details
          </Text>
          <NotificationButton
            onPress={() => alert('No new notifications')}
            size={isSmallScreen ? 32 : 34}
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: isSmallScreen ? 14 : 20,
              paddingBottom: 110 + insets.bottom,
            },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.responsiveWrapper,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Hero Banner Illustration */}
            <MathBannerIllustration />

            {/* Course Main Title */}
            <Text style={styles.courseTitle}>{title}</Text>

            {/* Metadata Row 1: Recorded Video */}
            <View style={styles.metaItemRow}>
              <View style={[styles.iconBox, { backgroundColor: '#dcfce7' }]}>
                <Svg width={18} height={18} viewBox="0 0 24 24" fill="#10b981">
                  <Path d="M8 5v14l11-7z" />
                </Svg>
              </View>
              <View style={styles.metaTextContainer}>
                <Text style={styles.metaMainTitle}>Recorded video</Text>
                <Text style={styles.metaSubtitle}>{duration} · English</Text>
              </View>
            </View>

            <View style={styles.itemDivider} />

            {/* Metadata Row 2: CBSE Class 9 */}
            <View style={styles.metaItemRow}>
              <View style={[styles.iconBox, { backgroundColor: '#ede9fe' }]}>
                <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z"
                    stroke="#6366f1"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>
              <View style={styles.metaTextContainer}>
                <Text style={styles.metaMainTitle}>{targetClass}</Text>
                <Text style={styles.metaSubtitle}>Mathematics</Text>
              </View>
            </View>

            {/* Teacher Profile Card */}
            <View style={styles.teacherCard}>
              <View style={styles.teacherAvatarContainer}>
                <Image
                  source={require('../../assets/avatar_student_hd.png')}
                  style={styles.teacherAvatar}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.teacherInfo}>
                <Text style={styles.teacherName}>{teacherName}</Text>
                <Text style={styles.teacherSubtitle}>
                  Teacher · 128 students enrolled
                </Text>
              </View>
            </View>

            {/* About this course Section */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionHeader}>About this course</Text>
              <Text style={styles.aboutText}>
                Build confidence in algebra through clear video lessons, practice and
                worked examples.
              </Text>
            </View>

            {/* Curriculum Section */}
            <View style={styles.sectionContainer}>
              <View style={styles.curriculumHeaderRow}>
                <Text style={styles.sectionHeader}>Curriculum</Text>
                <TouchableOpacity
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  onPress={() => alert('View full curriculum')}
                >
                  <Text style={styles.viewAllLink}>View all ›</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.curriculumSubtitle}>
                3 modules · 12 lessons
              </Text>
            </View>
          </Animated.View>
        </ScrollView>

        {/* Bottom Floating Action Bar: Live Price & Edit Course Button */}
        <View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 14) },
          ]}
        >
          <View style={styles.bottomBarContent}>
            {/* Price Info on Left */}
            <View style={styles.priceContainer}>
              <Text style={styles.priceTitle}>Live · {price}</Text>
              <Text style={styles.accessSubtitle}>6 months access</Text>
            </View>

            {/* Edit Course Button following ContinueButton 3D Tactile Design */}
            <View style={styles.editButtonWrapper}>
              <EditCourseButton
                title="Edit course"
                onPress={onEditCourse || (() => alert('Edit course details'))}
              />
            </View>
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
    paddingTop: Platform.OS === 'android' ? 12 : 6,
    paddingBottom: 10,
    backgroundColor: '#ffffff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.3,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 8,
  },
  responsiveWrapper: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  bannerImageContainer: {
    width: '100%',
    height: 190,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#e6f7ef',
    position: 'relative',
  },
  liveTag: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: 'rgba(239, 68, 68, 0.92)',
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    borderRadius: 8,
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 4,
    elevation: 3,
  },
  liveTagText: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  courseTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.4,
    marginBottom: 16,
  },
  metaItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  metaTextContainer: {
    flex: 1,
  },
  metaMainTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 2,
  },
  metaSubtitle: {
    fontSize: 13,
    color: '#64748b',
  },
  itemDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 4,
  },
  teacherCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 18,
    padding: 14,
    marginVertical: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  teacherAvatarContainer: {
    width: 46,
    height: 46,
    borderRadius: 23,
    overflow: 'hidden',
    backgroundColor: '#fed7aa',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  teacherAvatar: {
    width: 46,
    height: 46,
  },
  teacherInfo: {
    flex: 1,
  },
  teacherName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 2,
  },
  teacherSubtitle: {
    fontSize: 12.5,
    color: '#64748b',
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
    letterSpacing: -0.2,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#475569',
  },
  curriculumHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  curriculumSubtitle: {
    fontSize: 13,
    color: '#64748b',
  },
  viewAllLink: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#059669',
  },
  bottomBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  bottomBarContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  priceContainer: {
    flex: 1,
    marginRight: 16,
  },
  priceTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.2,
  },
  accessSubtitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  editButtonWrapper: {
    minWidth: 150,
  },
});
