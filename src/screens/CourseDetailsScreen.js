import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
  useWindowDimensions,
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
        {/* Sphere */}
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

export default function CourseDetailsScreen({
  course = {},
  onBack,
  onEditCourse,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const title = course.title || 'Algebra Essentials';
  const price = course.price || '₹799';
  const duration = course.duration || '120 hours';
  const targetClass = course.targetClass || 'CBSE · Class 9';
  const teacherName = course.teacherName || 'Meera Sharma';

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Header Bar: Back Button, Title, Notification Bell */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={34} />
          <Text style={styles.headerTitle}>Course details</Text>
          <NotificationButton onPress={() => alert('No new notifications')} size={34} />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: 110 + insets.bottom },
          ]}
          showsVerticalScrollIndicator={false}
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  bannerImageContainer: {
    width: '100%',
    height: 190,
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#e6f7ef',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
  },
  liveTag: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  liveTagText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#15803d',
    letterSpacing: 0.5,
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.4,
    marginTop: 18,
    marginBottom: 16,
  },
  metaItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  metaTextContainer: {
    flex: 1,
  },
  metaMainTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  metaSubtitle: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
  },
  itemDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 10,
  },
  teacherCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 16,
    padding: 14,
    marginTop: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  teacherAvatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    overflow: 'hidden',
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
  },
  teacherAvatar: {
    width: 44,
    height: 44,
  },
  teacherInfo: {
    flex: 1,
  },
  teacherName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#0f172a',
  },
  teacherSubtitle: {
    fontSize: 12.5,
    color: '#64748b',
    marginTop: 2,
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  aboutText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 21,
  },
  curriculumHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  viewAllLink: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#059669',
  },
  curriculumSubtitle: {
    fontSize: 13,
    color: '#64748b',
  },
  bottomBarContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  bottomBarContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceContainer: {
    flex: 1,
  },
  priceTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0f172a',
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

