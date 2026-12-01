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
import { LinearGradient } from 'expo-linear-gradient';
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
  Text as SvgText,
} from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';
import RewardModal from '../components/RewardModal';
import ConnectTeacherModal from '../components/ConnectTeacherModal';

const UNITS_BY_SUBJECT = {
  Mathematics: [
    'Unit 1: Number system',
    'Unit 2: Algebra',
    'Unit 3: Coordinate geometry',
    'Unit 4: Geometry',
    'Unit 5: Mensuration',
    'Unit 6: Statistics',
  ],
  'Science and Technology': [
    'Unit 1: Matter & Its Nature',
    'Unit 2: Organization in Living World',
    'Unit 3: Motion, Force & Work',
    'Unit 4: Our Environment',
    'Unit 5: Food Production',
  ],
  'Social Science': [
    'Unit 1: India & Contemporary World',
    'Unit 2: Contemporary Geography',
    'Unit 3: Democratic Politics',
    'Unit 4: Economics Basics',
  ],
};

const PERFORMANCE_BAR_HEIGHTS = [
  1, 2, 3, 2, 4, 5, 6, 4, 7, 8, 10, 6, 8, 9, 8, 6, 7, 5, 6, 5,
];
const PERFORMANCE_HIGHLIGHT_COL = 10;

const SUBJECT_MENTORS = [
  {
    id: 'sm1',
    name: 'Khalid Yusuf',
    rating: '4.75',
    subjects: 'Physics, Maths',
    extra: '+1',
    languages: 'Arabic, English',
    exp: '14 yrs',
    students: '310+',
    rate: '21$',
    connectCoins: 55,
    uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    fallback: require('../../assets/avatar_teacher_hd.png'),
  },
  {
    id: 'sm2',
    name: 'Omar Khan',
    rating: '4.9',
    subjects: 'Maths, Physics',
    extra: '+2',
    languages: 'Urdu, Arabic, English',
    exp: '15 yrs',
    students: '350+',
    rate: '25$',
    connectCoins: 63,
    uri: null,
    fallback: require('../../assets/avatar_student_hd.png'),
  },
  {
    id: 'sm3',
    name: 'Zain Ahmed',
    rating: '4.8',
    subjects: 'Physics, Chemistry',
    extra: '+3',
    languages: 'English, Arabic',
    exp: '13 yrs',
    students: '320+',
    rate: '22$',
    connectCoins: 52,
    uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    fallback: require('../../assets/teacher.png'),
  },
];

const TOP_COURSES = [
  {
    id: 'tc1',
    title: 'Physics Essentials',
    rating: '4.7',
    badge: 'New release',
    tags: ['Physics', 'Hindi'],
    board: 'CBSE Board',
    chapters: '10 Chapters',
    hours: '180 hrs',
    priceText: '₹800/1000',
  },
  {
    id: 'tc2',
    title: 'Algebra & Geometry Foundation',
    rating: '4.8',
    badge: null,
    tags: ['Maths', 'English'],
    board: 'American Board',
    chapters: '12 Chapters',
    hours: '200 hrs',
    priceText: '₹950/1250',
  },
  {
    id: 'tc3',
    title: 'Advanced Problem Sets',
    rating: '4.9',
    badge: 'Top rated',
    tags: ['Maths', 'English'],
    board: 'Cambridge Board',
    chapters: '15 Chapters',
    hours: '220 hrs',
    priceText: '₹1100/1400',
  },
];

function CourseBookCover() {
  return (
    <LinearGradient
      colors={['#d5dce4', '#b4becb', '#939fae']}
      start={{ x: 0.15, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={StyleSheet.absoluteFill}
    >
      <Svg width="100%" height="100%" viewBox="0 0 180 120" preserveAspectRatio="xMidYMid slice">
        {/* Bottom stacked book shadow & spine */}
        <G transform="translate(86, 74) rotate(-21)">
          <Rect x="-58" y="-36" width="116" height="72" rx="4" fill="#16213c" opacity={0.35} />
          <Rect x="-60" y="-42" width="112" height="70" rx="4" fill="#1e2d52" />
          <Rect x="-60" y="18" width="112" height="9" rx="2" fill="#2a3d6b" />
        </G>

        {/* Top tilted navy hardcover book */}
        <G transform="translate(96, 56) rotate(-22)">
          {/* Page thickness bottom edge */}
          <Rect x="-54" y="-36" width="110" height="78" rx="4" fill="#131e3a" />
          <Rect x="-52" y="34" width="106" height="6" rx="2" fill="#e2e8f0" />
          {/* Main front cover */}
          <Rect x="-56" y="-42" width="110" height="76" rx="3.5" fill="#233763" />
          {/* Spine highlight */}
          <Rect x="-56" y="-42" width="9" height="76" rx="2" fill="#19294d" />

          {/* Title lines */}
          <SvgText x="-40" y="-26" fill="#cbd5e1" fontSize="6.5" fontWeight="bold">
            RIDDLES IN
          </SvgText>
          <SvgText x="-40" y="-17" fill="#e2e8f0" fontSize="7" fontWeight="bold">
            MATHEMATICS
          </SvgText>

          {/* ±1 graphic */}
          <SvgText x="-41" y="-1" fill="#38bdf8" fontSize="9.5" fontWeight="bold">
            ±1
          </SvgText>

          {/* Orange X mark */}
          <Path
            d="M28 -30 L38 -20 M38 -30 L28 -20"
            stroke="#f97316"
            strokeWidth={4}
            strokeLinecap="round"
          />

          {/* Gold circular geometry emblem */}
          <Circle cx="10" cy="4" r="19" stroke="#eab308" strokeWidth={2} fill="none" />
          <Circle cx="10" cy="4" r="13" stroke="#eab308" strokeWidth={1.1} fill="none" opacity={0.8} />
          <Polygon points="10,-12 22,12 -2,12" stroke="#eab308" strokeWidth={1.1} fill="none" />
          <Path d="M-2 4 H22 M10 -8 V16" stroke="#eab308" strokeWidth={0.9} opacity={0.85} />

          {/* Green 0÷ accents bottom-right */}
          <SvgText x="31" y="27" fill="#22c55e" fontSize="11" fontWeight="bold">
            0÷
          </SvgText>
        </G>
      </Svg>
    </LinearGradient>
  );
}

function PerformanceBanner({ onPress }) {
  const dotSize = 3.6;
  const colStep = 5.6;
  const rowStep = 5.2;
  const maxRows = 10;
  const chartWidth = PERFORMANCE_BAR_HEIGHTS.length * colStep;
  const chartHeight = maxRows * rowStep;

  return (
    <LinearGradient
      colors={['#f4fdf7', '#e3f9ec', '#eefcf3']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.perfBanner}
    >
      {/* Dot-matrix equalizer chart on bottom right */}
      <View style={styles.perfChartWrap} pointerEvents="none">
        <Svg width={chartWidth} height={chartHeight}>
          {PERFORMANCE_BAR_HEIGHTS.flatMap((heightCount, colIdx) => {
            const isHighlighted = colIdx === PERFORMANCE_HIGHLIGHT_COL;
            return Array.from({ length: heightCount }).map((_, rowIdx) => (
              <Rect
                key={`${colIdx}-${rowIdx}`}
                x={colIdx * colStep}
                y={chartHeight - (rowIdx + 1) * rowStep}
                width={dotSize}
                height={dotSize}
                rx={1}
                fill={isHighlighted ? '#111827' : '#cfd8d3'}
              />
            ));
          })}
        </Svg>
      </View>

      <View style={styles.perfTopRow}>
        <View style={styles.perfTagRow}>
          <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
            <Path
              d="M4 20l5-12 7 7-12 5z"
              fill="#7c3aed"
              stroke="#5b21b6"
              strokeWidth={1.2}
              strokeLinejoin="round"
            />
            <Path
              d="M14 5c1-1.5 2.5-1.5 3.5 0M18 9c1.5-.5 2.5.5 2 2M11 3v2"
              stroke="#10b981"
              strokeWidth={1.8}
              strokeLinecap="round"
            />
            <Circle cx="19" cy="5" r="1.3" fill="#f59e0b" />
          </Svg>
          <Text style={styles.perfGreatText}>You’re Doing Great</Text>
        </View>

        <View style={styles.perfDeltaPill}>
          <Text style={styles.perfDeltaText}>▲ +3.45%</Text>
        </View>
      </View>

      <Text style={styles.perfHeading}>Check Your Performance</Text>

      <TouchableOpacity
        style={styles.perfButton}
        activeOpacity={0.85}
        onPress={onPress}
      >
        <Text style={styles.perfButtonText}>Check now</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

function SubjectBookThumb({ accent = '#0284c7', bg = '#e0f2fe', badge = 'MATHEMATICS' }) {
  return (
    <View style={styles.subjectThumbWrap}>
      <Svg width={44} height={52} viewBox="0 0 44 54" fill="none">
        <Rect x="4" y="3" width="36" height="48" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth={1} />
        <Rect x="4" y="3" width="36" height="14" rx="3" fill={accent} />
        <SvgText x="22" y="12" textAnchor="middle" fill="#ffffff" fontSize="4.8" fontWeight="bold">
          {badge}
        </SvgText>
        <Polygon points="14,28 24,20 34,30 22,42" fill={bg} stroke={accent} strokeWidth={1.2} />
        <Circle cx="26" cy="36" r="6" fill={accent} opacity={0.28} />
        <Rect x="10" y="45" width="24" height="2" rx="1" fill="#cbd5e1" />
      </Svg>
    </View>
  );
}

function StudyMaterialFolderCard({
  id = 'card',
  title,
  subtitle,
  meta,
  progress = 0.35,
  isBlue = false,
  hasArrow = false,
  peekText = 'mitted to\nward on',
  onPress,
}) {
  const [box, setBox] = useState({ width: 168, height: 156 });

  const buildPocketPath = (w, h) => {
    const r = 18;
    const topY = 22;
    const dipY = 40;
    const sStart = Math.round(w * 0.24);
    const sEnd = Math.round(w * 0.56);
    return [
      `M ${r} ${topY}`,
      `L ${sStart} ${topY}`,
      `C ${sStart + 18} ${topY}, ${sEnd - 18} ${dipY}, ${sEnd} ${dipY}`,
      `L ${w - r} ${dipY}`,
      `Q ${w} ${dipY} ${w} ${dipY + r}`,
      `L ${w} ${h - r}`,
      `Q ${w} ${h} ${w - r} ${h}`,
      `L ${r} ${h}`,
      `Q 0 ${h} 0 ${h - r}`,
      `L 0 ${topY + r}`,
      `Q 0 ${topY} ${r} ${topY}`,
      'Z',
    ].join(' ');
  };

  const gradId = `pocketGrad_${id}`;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.folderCardOuter, isBlue && styles.folderCardOuterBlue]}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        if (Math.abs(width - box.width) > 1 || Math.abs(height - box.height) > 1) {
          setBox({ width, height });
        }
      }}
    >
      {/* Back Folder Shell Shading */}
      <LinearGradient
        colors={
          isBlue
            ? ['#9be7ff', '#62d1fc', '#3cc2fa']
            : ['#e8eaee', '#eef0f3', '#dfe2e7']
        }
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Peeking Mini White Paper Card Inside Back Pocket */}
      <View style={styles.peekPaperCard}>
        <Text style={styles.peekPaperText} numberOfLines={2}>
          {peekText}
        </Text>
      </View>

      {/* Curved S-Curve Front Folder Flap SVG */}
      <Svg
        width={box.width}
        height={box.height}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      >
        <Defs>
          <SvgGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={isBlue ? '#bcefff' : '#f5f6f8'} />
            <Stop offset={isBlue ? '45%' : '35%'} stopColor={isBlue ? '#75d9fd' : '#ffffff'} />
            <Stop offset="100%" stopColor={isBlue ? '#4cc9fb' : '#eceef2'} />
          </SvgGradient>
        </Defs>
        <Path
          d={buildPocketPath(box.width, box.height)}
          fill={`url(#${gradId})`}
          stroke={isBlue ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.95)'}
          strokeWidth={1.4}
        />
        {isBlue && (
          <Circle
            cx={box.width - 24}
            cy={box.height - 20}
            r={24}
            fill="rgba(14, 165, 233, 0.14)"
          />
        )}
      </Svg>

      {/* Front Pocket Content */}
      <View style={styles.folderPocketContent}>
        {isBlue ? (
          <>
            <View style={styles.folderBlueTopRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.folderCardTitle} numberOfLines={2}>
                  {title}
                </Text>
                <Text style={styles.folderCardSub}>{subtitle}</Text>
              </View>
              {hasArrow && (
                <View style={styles.folderWhiteArrowCircle}>
                  <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="#ffffff"
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </View>
              )}
            </View>
            <Text style={styles.folderCardMeta}>{meta}</Text>
          </>
        ) : (
          <>
            <View>
              <Text style={styles.folderCardTitle} numberOfLines={2}>
                {title}
              </Text>
              <Text style={styles.folderCardSub}>{subtitle}</Text>
            </View>

            <View>
              <View style={styles.folderProgressTrack}>
                <View
                  style={[
                    styles.folderProgressFill,
                    { width: `${Math.round(progress * 100)}%` },
                  ]}
                />
              </View>
              <Text style={styles.folderCardMeta}>{meta}</Text>
            </View>
          </>
        )}
      </View>
    </TouchableOpacity>
  );
}

export default function SubjectDetailScreen({
  subject = {},
  onBack,
  onNotifications,
  onSeeAllMentors,
  onSelectTutor,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const isSmallScreen = windowWidth < 360;

  const subjectTitle = subject.title || 'Mathematics';
  const subjectAuthor = subject.author || 'M L Aggrawal';
  const subjectMeta = subject.meta || '06 Units • 15 Chapter';
  const subjectUnits =
    UNITS_BY_SUBJECT[subjectTitle] || UNITS_BY_SUBJECT.Mathematics;

  const [searchQuery, setSearchQuery] = useState('');
  const [isBookAdded, setIsBookAdded] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [imgErrors, setImgErrors] = useState({});
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [connectTutor, setConnectTutor] = useState(null);
  const [availableCoins, setAvailableCoins] = useState(100);

  const filteredUnits = subjectUnits.filter((unit) => {
    if (!searchQuery.trim()) return true;
    return unit.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const quickTestTitle =
    subjectTitle === 'Mathematics'
      ? 'Quick Math Test'
      : `Quick ${subjectTitle.split(' ')[0]} Test`;

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Top Atmospheric Sky/Mint Gradient */}
      <LinearGradient
        colors={['#e6f5ee', '#f6fcf9', '#ffffff']}
        locations={[0, 0.22, 0.45]}
        style={styles.topGradient}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Header */}
        <View
          style={[
            styles.topBar,
            { paddingHorizontal: isSmallScreen ? 14 : 18 },
          ]}
        >
          <View style={styles.topBarLeft}>
            <BackButton onPress={onBack} size={34} />
            <Text style={styles.headerTitle}>Subject Detail</Text>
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
              paddingBottom: Math.max(insets.bottom + 24, 34),
            },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Floating Search Pill */}
          <View style={styles.searchPill}>
            <Svg width={17} height={17} viewBox="0 0 24 24" fill="none">
              <Circle cx="11" cy="11" r="7" stroke="#334155" strokeWidth={2} />
              <Path
                d="M20 20l-4-4"
                stroke="#334155"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </Svg>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search your subjects to begin studies!"
              placeholderTextColor="#334155"
              returnKeyType="search"
            />
          </View>

          {/* Subject All Chapters Heading + Add Book Pill */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeading} numberOfLines={1}>
              {subjectTitle} All Chapters
            </Text>
            <TouchableOpacity
              style={[styles.addBookBtn, isBookAdded && styles.addBookBtnAdded]}
              activeOpacity={0.75}
              onPress={() => setIsBookAdded((prev) => !prev)}
            >
              <Text
                style={[
                  styles.addBookText,
                  isBookAdded && styles.addBookTextAdded,
                ]}
              >
                {isBookAdded ? '✓ Added' : '+ Add Book'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Expandable Subject Book + Units Card */}
          <View style={styles.bookUnitsCard}>
            <TouchableOpacity
              style={styles.bookHeaderRow}
              activeOpacity={0.8}
              onPress={() => setIsExpanded((prev) => !prev)}
            >
              <SubjectBookThumb
                accent={subject.accent || '#0284c7'}
                bg={subject.bg || '#e0f2fe'}
                badge={subject.badge || subjectTitle.toUpperCase().slice(0, 11)}
              />

              <View style={styles.bookInfoCol}>
                <Text style={styles.bookTitle} numberOfLines={1}>
                  {subjectTitle}
                </Text>
                <Text style={styles.bookAuthor} numberOfLines={1}>
                  {subjectAuthor}
                </Text>
                <Text style={styles.bookMeta}>{subjectMeta}</Text>
              </View>

              <View style={styles.expandArrowBtn}>
                <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                  <Path
                    d={isExpanded ? 'M6 9l6 6 6-6' : 'M6 15l6-6 6 6'}
                    stroke="#111827"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>
            </TouchableOpacity>

            {isExpanded && (
              <View style={styles.unitsList}>
                {filteredUnits.map((unitText, idx) => (
                  <TouchableOpacity
                    key={unitText}
                    style={[
                      styles.unitRow,
                      idx === 0 && styles.unitRowFirst,
                      idx === filteredUnits.length - 1 && styles.unitRowLast,
                    ]}
                    activeOpacity={0.7}
                    onPress={() => alert(`Opening ${unitText}`)}
                  >
                    <Text
                      style={[
                        styles.unitTitle,
                        idx <= 2 && styles.unitTitleBold,
                      ]}
                      numberOfLines={1}
                    >
                      {unitText}
                    </Text>
                    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M7 17L17 7M17 7H8M17 7v9"
                        stroke="#111827"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Study Materials 2x2 Folder Grid */}
          <Text style={styles.studyMaterialsTitle}>Study Materials</Text>

          <View style={styles.materialsGrid}>
            <StudyMaterialFolderCard
              id="graded"
              title={'Graded Practice\nSets'}
              subtitle="400 Questions"
              meta="5 years backed • 100 MB"
              progress={0.34}
              peekText={'mitted to\nward on'}
              onPress={() => alert('Opening Graded Practice Sets')}
            />

            <StudyMaterialFolderCard
              id="notes"
              title="Notes with Examples"
              subtitle="Unit Notes"
              meta="5 years backed • 100 MB"
              progress={0.16}
              peekText={'rt notified'}
              onPress={() => alert('Opening Notes with Examples')}
            />

            <StudyMaterialFolderCard
              id="chapter"
              title="Chapter tests"
              subtitle="400 Questions"
              meta="5 years backed • 100 MB"
              progress={0.42}
              peekText={'itted to\nward on'}
              onPress={() => alert('Opening Chapter tests')}
            />

            <StudyMaterialFolderCard
              id="quick"
              title={quickTestTitle}
              subtitle="Chapter Notes"
              meta="5 years backed • 10 Mins"
              isBlue={true}
              hasArrow={true}
              peekText={'rt notified'}
              onPress={() => alert(`Starting ${quickTestTitle}`)}
            />
          </View>

          {/* Check Your Performance Banner */}
          <PerformanceBanner
            onPress={() =>
              alert(`${subjectTitle} Performance: +3.45% improvement!`)
            }
          />

          {/* Top Mentors Section */}
          <View style={styles.mentorsHeaderRow}>
            <Text style={styles.mentorsHeading}>Top Mentors</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() =>
                onSeeAllMentors
                  ? onSeeAllMentors()
                  : alert('Viewing all mentors')
              }
            >
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.mentorsHorizontalList}
          >
            {SUBJECT_MENTORS.map((mentor) => (
              <TouchableOpacity
                key={mentor.id}
                style={styles.mentorCard}
                activeOpacity={0.88}
                onPress={() => onSelectTutor && onSelectTutor(mentor)}
              >
                <View style={styles.mentorImgBox}>
                  <Image
                    source={
                      mentor.uri && !imgErrors[mentor.id]
                        ? { uri: mentor.uri }
                        : mentor.fallback
                    }
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [mentor.id]: true }))
                    }
                    style={styles.mentorCoverImg}
                    resizeMode="cover"
                  />
                  <View style={styles.mentorRatingPill}>
                    <Text style={styles.mentorRatingStar}>★</Text>
                    <Text style={styles.mentorRatingText}>{mentor.rating}</Text>
                  </View>
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.68)']}
                    style={styles.mentorNameOverlay}
                  >
                    <Text style={styles.mentorNameText} numberOfLines={1}>
                      {mentor.name}
                    </Text>
                  </LinearGradient>
                </View>

                <View style={styles.mentorCardBody}>
                  <View style={styles.mentorInfoLine}>
                    <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M4 19.5A2.5 2.5 0 016.5 17H20"
                        stroke="#374151"
                        strokeWidth={2}
                        strokeLinecap="round"
                      />
                      <Path
                        d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"
                        stroke="#374151"
                        strokeWidth={2}
                      />
                    </Svg>
                    <Text style={styles.mentorSubjectText} numberOfLines={1}>
                      {mentor.subjects}
                    </Text>
                    <View style={styles.extraBadge}>
                      <Text style={styles.extraBadgeText}>{mentor.extra}</Text>
                    </View>
                  </View>

                  <View style={styles.mentorLangRow}>
                    <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                      <Circle cx="12" cy="12" r="9" stroke="#6b7280" strokeWidth={1.8} />
                      <Path
                        d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 010 18M12 3a13 13 0 000 18"
                        stroke="#6b7280"
                        strokeWidth={1.5}
                      />
                    </Svg>
                    <Text style={styles.mentorLangText} numberOfLines={1}>
                      {mentor.languages}
                    </Text>
                  </View>

                  <View style={styles.mentorStatsRow}>
                    <View style={styles.mentorStatCol}>
                      <Text style={styles.mentorStatVal}>{mentor.exp}</Text>
                      <Text style={styles.mentorStatLbl}>exp</Text>
                    </View>
                    <View style={styles.mentorStatDiv} />
                    <View style={styles.mentorStatCol}>
                      <Text style={styles.mentorStatVal}>{mentor.students}</Text>
                      <Text style={styles.mentorStatLbl}>students</Text>
                    </View>
                    <View style={styles.mentorStatDiv} />
                    <View style={styles.mentorStatCol}>
                      <Text style={styles.mentorStatVal}>{mentor.rate}</Text>
                      <Text style={styles.mentorStatLbl}>per hour</Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.connectBtn}
                    activeOpacity={0.85}
                    onPress={() => setConnectTutor(mentor)}
                  >
                    <Text style={styles.connectBtnText}>
                      Connect for {mentor.connectCoins} 🪙
                    </Text>
                    <View style={styles.connectArrowCircle}>
                      <Svg width={10} height={10} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M5 12h14M12 5l7 7-7 7"
                          stroke="#0f172a"
                          strokeWidth={2.6}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </View>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Bottom Coins Banner */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setShowRewardModal(true)}
            style={styles.coinsBannerWrap}
          >
            <LinearGradient
              colors={['#075839', '#31b15a', '#a3e864']}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.coinsBanner}
            >
              <Image
                source={require('../../assets/coin.png')}
                style={styles.coinsImg}
                resizeMode="contain"
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.coinsTitle} numberOfLines={1}>
                  Congratulations you’re In already with 100 coins
                </Text>
                <Text style={styles.coinsSub}>How it works?</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Top Courses Section */}
          <View style={styles.coursesHeaderRow}>
            <Text style={styles.coursesHeading}>Top Courses</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => alert('Viewing all courses')}
            >
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.coursesHorizontalList}
          >
            {TOP_COURSES.map((course) => (
              <View key={course.id} style={styles.courseCard}>
                {/* Cover image + rating pill + optional status pill */}
                <View style={styles.courseCoverBox}>
                  <CourseBookCover />

                  <View style={styles.courseRatingPill}>
                    <Text style={styles.mentorRatingStar}>★</Text>
                    <Text style={styles.mentorRatingText}>{course.rating}</Text>
                  </View>

                  {course.badge && (
                    <View style={styles.courseBadgePill}>
                      <Text style={styles.courseBadgeText}>{course.badge}</Text>
                    </View>
                  )}
                </View>

                <View style={styles.courseBody}>
                  <Text style={styles.courseTitle} numberOfLines={2}>
                    {course.title}
                  </Text>

                  <View style={styles.courseTagsRow}>
                    {course.tags.map((tag) => (
                      <View key={tag} style={styles.courseTagChip}>
                        <Text style={styles.courseTagFx}>fx</Text>
                        <Text style={styles.courseTagLabel}>{tag}</Text>
                      </View>
                    ))}
                  </View>

                  <Text style={styles.courseBoardText} numberOfLines={1}>
                    {course.board}
                  </Text>

                  <View style={styles.courseMetaRow}>
                    <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M2 4.5A2.5 2.5 0 014.5 2H11v18H4.5A2.5 2.5 0 002 22V4.5zM22 4.5A2.5 2.5 0 0019.5 2H13v18h6.5a2.5 2.5 0 012.5 2V4.5z"
                        fill="#64748b"
                      />
                    </Svg>
                    <Text style={styles.courseMetaText}>{course.chapters}</Text>
                    <Text style={styles.courseMetaDot}>•</Text>
                    <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                      <Circle cx="12" cy="12" r="9" stroke="#64748b" strokeWidth={2} />
                      <Path
                        d="M12 7v5l3 2"
                        stroke="#64748b"
                        strokeWidth={2}
                        strokeLinecap="round"
                      />
                    </Svg>
                    <Text style={styles.courseMetaText}>{course.hours}</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.courseBuyBtn}
                    activeOpacity={0.85}
                    onPress={() =>
                      alert(`Buying ${course.title} at ${course.priceText} coins`)
                    }
                  >
                    <Text style={styles.courseBuyBtnText} numberOfLines={1}>
                      Buy at {course.priceText}🪙
                    </Text>
                    <View style={styles.connectArrowCircle}>
                      <Svg width={10} height={10} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M5 12h14M12 5l7 7-7 7"
                          stroke="#0f172a"
                          strokeWidth={2.6}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </ScrollView>

        <RewardModal
          visible={showRewardModal}
          onClose={() => setShowRewardModal(false)}
          onClaim={() => setShowRewardModal(false)}
          coins={100}
        />

        <ConnectTeacherModal
          visible={Boolean(connectTutor)}
          tutor={connectTutor || {}}
          availableCoins={availableCoins}
          onClose={() => setConnectTutor(null)}
          onConfirm={({ tutor: target, coinsSpent }) => {
            setAvailableCoins((prev) => Math.max(0, prev - coinsSpent));
            setConnectTutor(null);
            alert(`Connected with ${target?.name || 'mentor'}! (${coinsSpent} coins spent)`);
          }}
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
    paddingTop: 4,
  },
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 26,
    height: 48,
    paddingHorizontal: 18,
    marginBottom: 18,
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
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14.5,
    color: '#111827',
    includeFontPadding: false,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  sectionHeading: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: '700',
    color: '#111827',
  },
  addBookBtn: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  addBookBtnAdded: {
    backgroundColor: '#dcfce7',
  },
  addBookText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
  addBookTextAdded: {
    color: '#059669',
  },
  bookUnitsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 22,
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  bookHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  subjectThumbWrap: {
    width: 56,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookInfoCol: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  bookAuthor: {
    fontSize: 13,
    color: '#374151',
    marginTop: 1,
  },
  bookMeta: {
    fontSize: 11.5,
    color: '#6b7280',
    marginTop: 4,
  },
  expandArrowBtn: {
    padding: 4,
  },
  unitsList: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#f8fafc',
  },
  unitRowFirst: {
    paddingTop: 10,
  },
  unitRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 2,
  },
  unitTitle: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '400',
    color: '#374151',
    marginRight: 8,
  },
  unitTitleBold: {
    fontWeight: '600',
    color: '#111827',
  },
  studyMaterialsTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
  materialsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  folderCardOuter: {
    width: '48%',
    height: 156,
    backgroundColor: '#e9ecef',
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.09,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  folderCardOuterBlue: {
    backgroundColor: '#7dd3fc',
  },
  peekPaperCard: {
    position: 'absolute',
    top: 12,
    left: 16,
    right: 16,
    height: 46,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingTop: 7,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  peekPaperText: {
    fontSize: 8.5,
    lineHeight: 11,
    color: '#64748b',
    textAlign: 'right',
  },
  folderPocketContent: {
    flex: 1,
    paddingTop: 46,
    paddingHorizontal: 13,
    paddingBottom: 13,
    justifyContent: 'space-between',
    zIndex: 2,
  },
  folderBlueTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  folderCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1f2937',
    lineHeight: 18,
  },
  folderCardSub: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#374151',
    marginTop: 2,
  },
  folderWhiteArrowCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.4,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  folderProgressTrack: {
    height: 6.5,
    borderRadius: 3.5,
    backgroundColor: '#e5e7eb',
    overflow: 'hidden',
    marginBottom: 8,
  },
  folderProgressFill: {
    height: '100%',
    borderRadius: 3.5,
    backgroundColor: '#0ec466',
  },
  folderCardMeta: {
    fontSize: 10.5,
    color: '#4b5563',
    fontWeight: '500',
  },
  // Performance Banner
  perfBanner: {
    marginTop: 18,
    marginBottom: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#56b981',
    paddingHorizontal: 16,
    paddingVertical: 14,
    overflow: 'hidden',
    position: 'relative',
  },
  perfChartWrap: {
    position: 'absolute',
    right: 16,
    bottom: 10,
  },
  perfTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  perfTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  perfGreatText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#0b5e36',
  },
  perfDeltaPill: {
    backgroundColor: '#3cb371',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  perfDeltaText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#ffffff',
  },
  perfHeading: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  perfButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#111827',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8.5,
  },
  perfButtonText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#ffffff',
  },
  // Top Mentors Section
  mentorsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  mentorsHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  mentorsHorizontalList: {
    paddingRight: 16,
    gap: 12,
  },
  mentorCard: {
    width: 176,
    backgroundColor: '#ffffff',
    borderRadius: 22,
    padding: 10,
    borderWidth: 1.2,
    borderColor: '#e5e7eb',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  mentorImgBox: {
    height: 148,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#e2e8f0',
    position: 'relative',
  },
  mentorCoverImg: {
    width: '100%',
    height: '100%',
  },
  mentorRatingPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  mentorRatingStar: {
    fontSize: 10,
    color: '#facc15',
  },
  mentorRatingText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#ffffff',
  },
  mentorNameOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 48,
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    paddingBottom: 8,
  },
  mentorNameText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },
  mentorCardBody: {
    paddingTop: 10,
    paddingHorizontal: 2,
  },
  mentorInfoLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 4,
  },
  mentorSubjectText: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: '600',
    color: '#111827',
  },
  extraBadge: {
    backgroundColor: '#f0fdf4',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 1.5,
  },
  extraBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#059669',
  },
  mentorLangRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 8,
  },
  mentorLangText: {
    flex: 1,
    fontSize: 11,
    color: '#6b7280',
  },
  mentorStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 6,
    marginBottom: 10,
  },
  mentorStatCol: {
    alignItems: 'center',
  },
  mentorStatVal: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#111827',
  },
  mentorStatLbl: {
    fontSize: 9,
    color: '#94a3b8',
  },
  mentorStatDiv: {
    width: 1,
    height: 16,
    backgroundColor: '#e2e8f0',
  },
  connectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#162b32',
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 11,
  },
  connectBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
  },
  connectArrowCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Coins Banner
  coinsBannerWrap: {
    marginTop: 18,
  },
  coinsBanner: {
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#059669',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.18,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  coinsImg: {
    width: 48,
    height: 36,
  },
  coinsTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#ffffff',
  },
  coinsSub: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#d9f99d',
    marginTop: 2,
  },
  // Top Courses Section
  coursesHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 12,
  },
  coursesHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  coursesHorizontalList: {
    paddingRight: 16,
    gap: 12,
  },
  courseCard: {
    width: 176,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: '#e5e7eb',
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  courseCoverBox: {
    height: 112,
    position: 'relative',
    backgroundColor: '#cbd5e1',
  },
  courseRatingPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(55, 65, 81, 0.72)',
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  courseBadgePill: {
    position: 'absolute',
    left: 8,
    bottom: 8,
    backgroundColor: '#a7f3d0',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  courseBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#065f46',
  },
  courseBody: {
    padding: 11,
    flex: 1,
    justifyContent: 'space-between',
  },
  courseTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 18,
    minHeight: 36,
    marginBottom: 6,
  },
  courseTagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
    marginBottom: 6,
  },
  courseTagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    backgroundColor: '#ffffff',
  },
  courseTagFx: {
    fontSize: 10,
    fontStyle: 'italic',
    fontWeight: '600',
    color: '#334155',
  },
  courseTagLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: '#334155',
  },
  courseBoardText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#6b7280',
    marginBottom: 6,
  },
  courseMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 10,
  },
  courseMetaText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#6b7280',
  },
  courseMetaDot: {
    fontSize: 10,
    color: '#6b7280',
    marginHorizontal: 1,
  },
  courseBuyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#162b32',
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 10,
  },
  courseBuyBtnText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#ffffff',
    flexShrink: 1,
    marginRight: 4,
  },
});

