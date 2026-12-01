import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  Platform,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect, Line, Polygon, Text as SvgText } from 'react-native-svg';
import RewardModal from '../components/RewardModal';
import ConnectTeacherModal from '../components/ConnectTeacherModal';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';

const TOP_SUBJECTS = [
  { id: 'ts1', label: 'Maths', pct: 64, color: '#089e5a' },
  { id: 'ts2', label: 'Computer\nScience', pct: 52, color: '#15c070' },
  { id: 'ts3', label: 'Art', pct: 32, color: '#48cd8c' },
];

const ALL_SUBJECTS = [
  {
    id: 'sub1',
    title: 'Mathematics',
    author: 'M L Aggrawal',
    meta: '06 Units • 15 Chapter',
    accent: '#0284c7',
    bg: '#e0f2fe',
    badge: 'MATHEMATICS',
    image: require('../../assets/math.png'),
  },
  {
    id: 'sub2',
    title: 'Science and Technology',
    author: 'Anandita Sharma',
    meta: '09 Units • 22 Chapter',
    accent: '#0ea5e9',
    bg: '#ecfeff',
    badge: 'SCIENCE',
    image: require('../../assets/math.png'),
  },
  {
    id: 'sub3',
    title: 'Social Science',
    author: 'M L Aggrawal',
    meta: '08 Units • 18 Chapter',
    accent: '#2563eb',
    bg: '#eff6ff',
    badge: 'SOCIAL',
    image: require('../../assets/math.png'),
  },
];

const HATCH_OFFSETS = Array.from({ length: 30 }, (_, i) => i * 9 - 90);

const TOP_MENTORS = [
  {
    id: 'tm1',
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
    fallback: require('../../assets/avatar_teacher_hd.png'),
  },
  {
    id: 'tm2',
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
    id: 'tm3',
    name: 'Khaled Tariq',
    rating: '4.7',
    subjects: 'Physics, Maths',
    extra: '+2',
    languages: 'Arabic, English',
    exp: '14 yrs',
    students: '290+',
    rate: '20$',
    connectCoins: 48,
    uri: null,
    fallback: require('../../assets/teacher.png'),
  },
];

const MATCHED_UNIVERSITIES = [
  {
    id: 'u1',
    name: 'Westbridge University',
    status: 'Fall Intake Open',
    rating: '4.6',
    reviews: '(720)',
    location: 'Victoria, Canada',
    students: '9,100 Students',
    colleges: '7 Colleges',
    coins: 30,
    uri: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400',
  },
  {
    id: 'u2',
    name: 'Lakeview University',
    status: 'Applications Open',
    rating: '4.8',
    reviews: '(860)',
    location: 'Ottawa, Canada',
    students: '8,200 Students',
    colleges: '6 Colleges',
    coins: 30,
    uri: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400',
  },
  {
    id: 'u3',
    name: 'Cedar Hill University',
    status: 'Accepting Applications',
    rating: '4.7',
    reviews: '(940)',
    location: 'Toronto, Canada',
    students: '10,400 Students',
    colleges: '8 Colleges',
    coins: 30,
    uri: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400',
  },
];

function SubjectBookThumb({ accent, bg, badge, image }) {
  return (
    <View style={[styles.subjectThumbWrap, { backgroundColor: '#f1f5f9' }]}>
      {image ? (
        <Image source={image} style={styles.subjectThumbImg} resizeMode="contain" />
      ) : (
        <Svg width={44} height={54} viewBox="0 0 44 54" fill="none">
          <Rect x="4" y="3" width="36" height="48" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth={1} />
          <Rect x="4" y="3" width="36" height="14" rx="3" fill={accent} />
          <SvgText x="22" y="12" textAnchor="middle" fill="#ffffff" fontSize="5" fontWeight="bold">
            {badge}
          </SvgText>
          <Polygon points="14,28 24,20 34,30 22,42" fill={bg} stroke={accent} strokeWidth={1.2} />
          <Circle cx="26" cy="36" r="6" fill={accent} opacity={0.28} />
          <Rect x="10" y="45" width="24" height="2" rx="1" fill="#cbd5e1" />
        </Svg>
      )}
    </View>
  );
}

export default function HomeScreen({
  userProfile = {},
  onBack,
  onNavigateTab,
  onPressEducation,
  onPressSkills,
  onPressGoals,
  onPressAI,
  onPressSubject,
  onSelectTutor,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  const bgImageHeight = Math.round(windowWidth * (1397 / 786));
  const bgTopOffset = -Math.round(windowWidth * 0.32);

  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'myStuff' | 'ai' | 'teacher' | 'profile'
  const [searchQuery, setSearchQuery] = useState('');
  const [addedBooks, setAddedBooks] = useState({});
  const [imgErrors, setImgErrors] = useState({});
  const [folderLayout, setFolderLayout] = useState({ width: 0, height: 0 });
  const [showRewardModal, setShowRewardModal] = useState(!userProfile.isProfileCompleted); // Popup shows first on account creation
  const [connectTutor, setConnectTutor] = useState(null);
  const [availableCoins, setAvailableCoins] = useState(100);

  // Extract actual inputted user data cleanly
  const fullName = userProfile.fullName?.trim() || 'Student';
  const firstName = fullName.split(' ')[0];

  const className =
    userProfile.class ||
    (userProfile.degree
      ? `${userProfile.stream ? `${userProfile.stream} · ` : ''}${userProfile.degree}`
      : '9th');
  const email = userProfile.email || 'Not provided';
  const mobileNumber = userProfile.mobileNumber || 'Not provided';
  const contactLabel = userProfile.email ? 'Email ID: ' : 'Mobile: ';
  const contactValue =
    userProfile.email || userProfile.mobileNumber || 'Not provided';
  const schoolName = userProfile.schoolName?.trim() || 'Not provided';
  const placeText = userProfile.country?.trim()
    ? userProfile.pinCode?.trim()
      ? `${userProfile.country.trim()} (${userProfile.pinCode.trim()})`
      : userProfile.country.trim()
    : 'Not provided';
  const boardName =
    userProfile.boardName || userProfile.board || 'Not provided';
  const subjectsText =
    userProfile.subject?.trim() || 'Maths, English, Science';

  const SKILL_COLORS = ['#9333ea', '#1ea7e1', '#eb5746', '#10b981', '#f59e0b'];
  const SKILL_PROGRESS =
    Array.isArray(userProfile.skills) && userProfile.skills.length > 0
      ? userProfile.skills.map((sk, idx) => {
          const scoreNum = Number(sk.score) || 0;
          const pctNum = Math.min(Math.max(Math.round((scoreNum / 10) * 100), 0), 100);
          return {
            id: sk.id || `usr_sk_${idx}`,
            name: sk.name,
            color: SKILL_COLORS[idx % SKILL_COLORS.length],
            flex: Math.max(scoreNum, 1),
            pct: `${String(pctNum).padStart(2, '0')}%`,
          };
        })
      : [
          { id: 's1', name: 'Maths', color: '#9333ea', flex: 0.95, pct: '00%' },
          { id: 's2', name: 'Creativity', color: '#1ea7e1', flex: 2.75, pct: '00%' },
          { id: 's3', name: 'Coding', color: '#eb5746', flex: 1.0, pct: '00%' },
          { id: 's4', name: 'Speaking', color: '#10b981', flex: 2.1, pct: '00%' },
        ];

  const parsedUserSubjects = userProfile.subject
    ? userProfile.subject
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const displayedSubjects =
    parsedUserSubjects.length > 0
      ? parsedUserSubjects.map((rawSub, idx) => {
          const lower = rawSub.toLowerCase();
          const matchedBase = ALL_SUBJECTS.find((base) => {
            const bl = base.title.toLowerCase();
            return (
              bl === lower ||
              (lower.includes('math') && bl.includes('math')) ||
              (lower.includes('sci') && bl.includes('science and')) ||
              ((lower.includes('sst') || lower.includes('social')) &&
                bl.includes('social'))
            );
          });
          if (matchedBase) {
            return {
              ...matchedBase,
              id: `u_sub_${idx}_${matchedBase.id}`,
              title: rawSub.length <= 5 ? matchedBase.title : rawSub,
            };
          }
          return {
            id: `u_sub_${idx}`,
            title: rawSub,
            author:
              boardName !== 'Not provided'
                ? `${boardName} Curriculum`
                : 'Course Textbook',
            meta: '06 Units • 12 Chapters',
            accent: '#0284c7',
            bg: '#e0f2fe',
            badge: rawSub.toUpperCase().slice(0, 11),
            image: require('../../assets/math.png'),
          };
        })
      : ALL_SUBJECTS;

  const topThreeSubjects =
    parsedUserSubjects.length > 0
      ? displayedSubjects.slice(0, 3).map((subj, idx) => {
          const defaultPcts = [64, 52, 32];
          const colors = ['#089e5a', '#15c070', '#48cd8c'];
          const rawScore = parseFloat(userProfile.academicScore);
          const pct =
            idx === 0 && !Number.isNaN(rawScore) && rawScore > 0 && rawScore <= 100
              ? Math.round(rawScore)
              : defaultPcts[idx % defaultPcts.length];
          return {
            id: `ts_usr_${idx}`,
            label: subj.title.replace(' ', '\n'),
            pct,
            color: colors[idx % colors.length],
            subjectObj: subj,
          };
        })
      : TOP_SUBJECTS;

  const profileCheckpoints = [
    Boolean(userProfile.dob?.trim()),
    Boolean(userProfile.pinCode?.trim()),
    Boolean(userProfile.country?.trim()),
    Boolean(userProfile.selectedEducationType),
    Boolean(userProfile.schoolName?.trim()),
    Boolean((userProfile.boardName || userProfile.board)?.trim()),
    Boolean(userProfile.subject?.trim()),
    Boolean(userProfile.academicScore?.trim()),
    Array.isArray(userProfile.skills) && userProfile.skills.length > 0,
    Array.isArray(userProfile.certificates) && userProfile.certificates.length > 0,
    Array.isArray(userProfile.careerGoals) && userProfile.careerGoals.length > 0,
    Boolean(userProfile.fiveYearVision?.trim()),
  ];
  const completedCount = profileCheckpoints.filter(Boolean).length;
  const completionPct =
    completedCount > 0
      ? Math.round((completedCount / profileCheckpoints.length) * 100)
      : 77;

  // Dynamic ring geometry
  const ringSize = 98;
  const ringStroke = 13;
  const ringRadius = (ringSize - ringStroke) / 2;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - completionPct / 100);

  const buildFolderCardPath = (w, h) => {
    const r = 18;
    const tabY = 38;
    const splitX = Math.round(w * 0.41);
    const curveW = 28;
    return [
      `M ${splitX + curveW} 0`,
      `L ${w - r} 0`,
      `Q ${w} 0 ${w} ${r}`,
      `L ${w} ${h - r}`,
      `Q ${w} ${h} ${w - r} ${h}`,
      `L ${r} ${h}`,
      `Q 0 ${h} 0 ${h - r}`,
      `L 0 ${tabY + r}`,
      `Q 0 ${tabY} ${r} ${tabY}`,
      `L ${splitX - 6} ${tabY}`,
      `C ${splitX + 10} ${tabY} ${splitX + 8} 0 ${splitX + curveW} 0`,
      'Z',
    ].join(' ');
  };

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

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {userProfile.isProfileCompleted ? (
          <>
            {/* Top Search Bar for Completed Profile Home */}
            <View style={styles.completedSearchWrap}>
              <View style={styles.completedSearchPill}>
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
                  style={styles.completedSearchInput}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder="Search your subjects to begin studies!"
                  placeholderTextColor="#334155"
                  returnKeyType="search"
                />
              </View>
            </View>

            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* Welcome Heading */}
              <View style={styles.welcomeHeader}>
                <Text style={styles.welcomeSub}>Welcome Back,</Text>
                <Text style={styles.welcomeName}>{firstName}!</Text>
              </View>

              {/* Folder-Styled Student Profile Card */}
              <View style={styles.folderOuterCard}>
                <View
                  style={styles.folderCanvas}
                  onLayout={(e) => {
                    const { width, height } = e.nativeEvent.layout;
                    if (
                      Math.abs(width - folderLayout.width) > 1 ||
                      Math.abs(height - folderLayout.height) > 1
                    ) {
                      setFolderLayout({ width, height });
                    }
                  }}
                >
                  {/* Seamless White Folder SVG Shape with Smooth S-Curve */}
                  {folderLayout.width > 0 && folderLayout.height > 0 && (
                    <Svg
                      width={folderLayout.width}
                      height={folderLayout.height}
                      style={StyleSheet.absoluteFill}
                      pointerEvents="none"
                    >
                      <Path
                        d={buildFolderCardPath(folderLayout.width, folderLayout.height)}
                        fill="#ffffff"
                        stroke="#e5e7eb"
                        strokeWidth={0.8}
                      />
                    </Svg>
                  )}

                  {/* Top Row: Left label over grey recess, Right pill inside white raised tab */}
                  <View style={styles.folderTopRow}>
                    <View style={styles.folderTabLeft}>
                      <Text style={styles.folderTabTitle}>Student Profile</Text>
                    </View>
                    <View style={styles.folderTabRightNotch}>
                      <View style={styles.pendingPill}>
                        <View style={styles.pendingDot} />
                        <Text style={styles.pendingPillText} numberOfLines={1}>
                          Ai Assesment is pending
                        </Text>
                      </View>
                    </View>
                  </View>

                  {/* Inner Profile Body */}
                  <View style={styles.folderInnerBody}>
                  <View style={styles.completedUserRow}>
                    <View style={styles.smallAvatarBox}>
                      <Image
                        source={
                          userProfile.studentGender === 'girl' ||
                          userProfile.studentAvatarIndex === 1
                            ? require('../../assets/girl.png')
                            : require('../../assets/avatar_student_hd.png')
                        }
                        style={styles.smallAvatarImg}
                        resizeMode="contain"
                      />
                    </View>
                    <Text style={styles.completedFullName} numberOfLines={1}>
                      {fullName}
                    </Text>
                  </View>

                  <View style={styles.completedDetailsBody}>
                    {/* Left Key-Value Details */}
                    <View style={styles.completedMetaCol}>
                      <View style={styles.metaLine}>
                        <Text style={styles.metaKey}>{contactLabel}</Text>
                        <Text style={styles.metaVal} numberOfLines={1}>
                          {contactValue}
                        </Text>
                      </View>
                      <View style={styles.metaLine}>
                        <Text style={styles.metaKey}>School Name: </Text>
                        <Text style={styles.metaVal} numberOfLines={1}>
                          {schoolName}
                        </Text>
                      </View>
                      <View style={styles.metaLine}>
                        <Text style={styles.metaKey}>Place: </Text>
                        <Text style={styles.metaVal} numberOfLines={1}>
                          {placeText}
                        </Text>
                      </View>
                      <View style={styles.metaLine}>
                        <Text style={styles.metaKey}>Class: </Text>
                        <Text style={styles.metaVal} numberOfLines={1}>
                          {className}
                        </Text>
                      </View>
                      <View style={styles.metaLine}>
                        <Text style={styles.metaKey}>Board: </Text>
                        <Text style={styles.metaVal} numberOfLines={1}>
                          {boardName}
                        </Text>
                      </View>
                      <View style={styles.metaLine}>
                        <Text style={styles.metaKey}>Subjects: </Text>
                        <Text style={[styles.metaVal, { flex: 1 }]} numberOfLines={2}>
                          {subjectsText}
                        </Text>
                      </View>
                    </View>

                    {/* Right 77% Emerald Progress Ring */}
                    <View style={styles.ringWrap}>
                      <Svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}>
                        <Circle
                          cx={ringSize / 2}
                          cy={ringSize / 2}
                          r={ringRadius}
                          stroke="#e5e7eb"
                          strokeWidth={ringStroke}
                          fill="none"
                        />
                        <Circle
                          cx={ringSize / 2}
                          cy={ringSize / 2}
                          r={ringRadius}
                          stroke="#00c46a"
                          strokeWidth={ringStroke}
                          strokeDasharray={`${ringCirc} ${ringCirc}`}
                          strokeDashoffset={ringOffset}
                          strokeLinecap="round"
                          rotation="-90"
                          origin={`${ringSize / 2}, ${ringSize / 2}`}
                          fill="none"
                        />
                      </Svg>
                      <View style={styles.ringCenterText}>
                        <Text style={styles.ringPercentText}>{completionPct}%</Text>
                      </View>
                    </View>
                  </View>
                </View>
                </View>
              </View>

              {/* AI Study Companion Lavender Banner */}
              <TouchableOpacity
                style={styles.aiCompanionCard}
                activeOpacity={0.85}
                onPress={() => (onPressAI ? onPressAI() : alert('AI Companion Activated!'))}
              >
                <Text style={styles.aiCardKicker}>AI STUDY COMPANION</Text>
                <View style={styles.aiCardMiddleRow}>
                  <Text style={styles.aiCardHeadline}>
                    Have a question? Ask{'\n'}Youneer.
                  </Text>
                  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="#0f3d3e"
                      strokeWidth={2.1}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </View>
                <Text style={styles.aiCardSub}>
                  Search a topic or make a practice set.
                </Text>
              </TouchableOpacity>

              {/* Skills Card */}
              <View style={styles.skillsCard}>
                <Text style={styles.skillsCardTitle}>Skills</Text>

                {/* Colored Segmented Bar */}
                <View style={styles.skillsBarRow}>
                  {SKILL_PROGRESS.map((sk) => (
                    <View
                      key={sk.id}
                      style={[
                        styles.skillsBarSegment,
                        { flex: sk.flex, backgroundColor: sk.color },
                      ]}
                    />
                  ))}
                </View>

                {/* Legend Rows */}
                <View style={styles.skillsLegendList}>
                  {SKILL_PROGRESS.map((sk) => (
                    <View key={sk.id} style={styles.skillsLegendRow}>
                      <View style={styles.skillsLegendLeft}>
                        <View
                          style={[styles.skillsDot, { backgroundColor: sk.color }]}
                        />
                        <Text style={styles.skillsLabel}>{sk.name}</Text>
                      </View>
                      <Text style={styles.skillsPct}>{sk.pct}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Your Top 3 Subjects Card */}
              <View style={styles.topSubjectsCard}>
                <Text style={styles.topSubjectsTitle}>Your Top 3 Subjects</Text>

                <View style={styles.topSubjectsBarsRow}>
                  {topThreeSubjects.map((subj) => (
                    <TouchableOpacity
                      key={subj.id}
                      style={styles.topSubjectCol}
                      activeOpacity={0.8}
                      onPress={() =>
                        onPressSubject &&
                        onPressSubject(
                          subj.subjectObj ||
                            (subj.label.includes('Maths')
                              ? ALL_SUBJECTS[0]
                              : { title: subj.label.replace('\n', ' ') })
                        )
                      }
                    >
                      <View style={styles.verticalTrack}>
                        {/* Crisp Explicit 45° Diagonal Hatch Lines */}
                        <Svg
                          width="100%"
                          height="100%"
                          viewBox="0 0 90 160"
                          preserveAspectRatio="xMidYMid slice"
                          style={StyleSheet.absoluteFill}
                          pointerEvents="none"
                        >
                          <Rect width="90" height="160" fill="#f3f4f6" />
                          {HATCH_OFFSETS.map((offset) => (
                            <Line
                              key={offset}
                              x1={offset}
                              y1="160"
                              x2={offset + 160}
                              y2="0"
                              stroke="#e5e7eb"
                              strokeWidth="2.2"
                            />
                          ))}
                        </Svg>

                        {/* Bottom-Up Filled Emerald Bar */}
                        <View
                          style={[
                            styles.verticalFill,
                            {
                              height: `${subj.pct}%`,
                              backgroundColor: subj.color,
                            },
                          ]}
                        >
                          <Text style={styles.verticalFillPct}>{subj.pct}%</Text>
                        </View>
                      </View>

                      <Text style={styles.topSubjectLabel}>{subj.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Start Your AI Assessment Banner */}
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => (onPressAI ? onPressAI() : alert('Starting AI Assessment...'))}
              >
                <LinearGradient
                  colors={['#087a4a', '#045534']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.aiAssessmentBanner}
                >
                  {/* Subtle Watermark Clock Ring on Right */}
                  <Svg
                    width={110}
                    height={110}
                    viewBox="0 0 110 110"
                    style={styles.assessmentWatermark}
                    pointerEvents="none"
                  >
                    <Circle
                      cx="55"
                      cy="55"
                      r="44"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="12"
                      fill="none"
                    />
                    <Path
                      d="M55 25v30l20 12"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </Svg>

                  <View style={styles.assessmentTopRow}>
                    <View style={styles.assessmentLeftCol}>
                      <View style={styles.assessmentTitleRow}>
                        <View style={styles.assessmentWhiteSquare}>
                          <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
                            <Circle
                              cx="12"
                              cy="12"
                              r="9.5"
                              stroke="#065f46"
                              strokeWidth={2}
                            />
                            <Path
                              d="M9.6 9.4a2.5 2.5 0 014.8.9c0 1.6-2.4 2.1-2.4 3.4M12 17h.01"
                              stroke="#065f46"
                              strokeWidth={2.2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </Svg>
                        </View>
                        <Text style={styles.assessmentGreenTitle} numberOfLines={1}>
                          Start Your AI Assessment
                        </Text>
                      </View>
                      <Text style={styles.assessmentSubtext}>
                        Let’s see what you know!
                      </Text>
                    </View>

                    <View style={styles.assessmentArrowCircle}>
                      <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M9 18l6-6-6-6"
                          stroke="#05331d"
                          strokeWidth={2.6}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* All Subjects Section */}
              <View style={styles.allSubjectsSection}>
                <Text style={styles.allSubjectsHeading}>All Subjects</Text>

                {displayedSubjects.filter((s) =>
                  !searchQuery.trim()
                    ? true
                    : s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      s.author.toLowerCase().includes(searchQuery.toLowerCase())
                ).map((subj) => {
                  const isAdded = Boolean(addedBooks[subj.id]);
                  return (
                    <TouchableOpacity
                      key={subj.id}
                      style={styles.subjectCard}
                      activeOpacity={0.82}
                      onPress={() => onPressSubject && onPressSubject(subj)}
                    >
                      <SubjectBookThumb
                        accent={subj.accent}
                        bg={subj.bg}
                        badge={subj.badge}
                        image={subj.image}
                      />

                      <View style={styles.subjectInfoCol}>
                        <View style={styles.subjectTopRow}>
                          <View style={{ flex: 1, marginRight: 8 }}>
                            <Text style={styles.subjectTitleText} numberOfLines={1}>
                              {subj.title}
                            </Text>
                            <Text style={styles.subjectAuthorText} numberOfLines={1}>
                              {subj.author}
                            </Text>
                          </View>

                          <TouchableOpacity
                            style={[
                              styles.addBookBtn,
                              isAdded && styles.addBookBtnAdded,
                            ]}
                            activeOpacity={0.75}
                            onPress={(e) => {
                              e.stopPropagation?.();
                              setAddedBooks((prev) => ({
                                ...prev,
                                [subj.id]: !prev[subj.id],
                              }));
                            }}
                          >
                            <Text
                              style={[
                                styles.addBookBtnText,
                                isAdded && styles.addBookBtnTextAdded,
                              ]}
                            >
                              {isAdded ? '✓ Added' : '+ Add Book'}
                            </Text>
                          </TouchableOpacity>
                        </View>

                        <Text style={styles.subjectMetaText}>{subj.meta}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Coins Banner (Completed Home) */}
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => setShowRewardModal(true)}
                style={{ marginTop: 10 }}
              >
                <LinearGradient
                  colors={['#045638', '#0e8250', '#8cd66d']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.completedCoinsBanner}
                >
                  <Image
                    source={require('../../assets/coin.png')}
                    style={styles.coinsImg}
                    resizeMode="contain"
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.completedCoinsTitle} numberOfLines={1}>
                      Congratulations you’re in already with 100 coins
                    </Text>
                    <Text style={styles.completedCoinsSub}>How it works?</Text>
                  </View>
                  <View style={styles.coinsBannerArrowCircle}>
                    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M9 18l6-6-6-6"
                        stroke="#05331d"
                        strokeWidth={2.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* Top Mentors Section */}
              <View style={styles.sectionHeaderRow}>
                <Text style={styles.sectionTitleText}>Top Mentors</Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    onNavigateTab ? onNavigateTab('teacher') : alert('Top Mentors')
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
                {TOP_MENTORS.map((mentor) => (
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
                        colors={['transparent', 'rgba(0,0,0,0.65)']}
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
                        <View style={styles.connectBtnLeft}>
                          <Text style={styles.connectBtnText} numberOfLines={1}>
                            Connect for {mentor.connectCoins}
                          </Text>
                          <Image
                            source={require('../../assets/coin1.png')}
                            style={styles.uniCtaCoinImg}
                            resizeMode="contain"
                          />
                        </View>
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

              {/* Matched Universities Section */}
              <View style={[styles.sectionHeaderRow, { marginTop: 22 }]}>
                <Text style={styles.sectionTitleText}>Matched Universities</Text>
              </View>

              {MATCHED_UNIVERSITIES.map((uni) => (
                <View key={uni.id} style={styles.uniCard}>
                  <View style={styles.uniImgBox}>
                    <Image
                      source={
                        !imgErrors[uni.id]
                          ? { uri: uni.uri }
                          : require('../../assets/homeback.png')
                      }
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [uni.id]: true }))
                      }
                      style={styles.uniImg}
                      resizeMode="cover"
                    />
                  </View>

                  <View style={styles.uniInfoCol}>
                    <View style={styles.uniTopRow}>
                      <View style={styles.uniStatusPill}>
                        <Text style={styles.uniStatusText} numberOfLines={1}>
                          {uni.status}
                        </Text>
                      </View>
                      <View style={styles.uniRatingRow}>
                        <Text style={styles.uniStar}>★</Text>
                        <Text style={styles.uniRatingVal}>{uni.rating}</Text>
                        <Text style={styles.uniRatingCount}>{uni.reviews}</Text>
                      </View>
                    </View>

                    <Text style={styles.uniName} numberOfLines={1}>
                      {uni.name}
                    </Text>

                    <View style={styles.uniIconRow}>
                      <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10z"
                          fill="#4b5563"
                        />
                        <Circle cx="12" cy="11" r="2.2" fill="#ffffff" />
                      </Svg>
                      <Text style={styles.uniLocation} numberOfLines={1}>
                        {uni.location}
                      </Text>
                    </View>

                    <View style={styles.uniMetaRow}>
                      <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M22 10L12 5 2 10l10 5 10-5z"
                          stroke="#4b5563"
                          strokeWidth={1.8}
                          strokeLinejoin="round"
                        />
                        <Path
                          d="M6 12v5c3 2 9 2 12 0v-5"
                          stroke="#4b5563"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                        />
                      </Svg>
                      <Text style={styles.uniMeta} numberOfLines={1}>
                        {uni.students}
                      </Text>
                      <Text style={styles.uniMetaDot}>•</Text>
                      <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                        <Rect
                          x="4"
                          y="3"
                          width="16"
                          height="18"
                          rx="1.5"
                          fill="#6b7280"
                        />
                        <Rect x="7" y="7" width="3" height="3" fill="#ffffff" />
                        <Rect x="14" y="7" width="3" height="3" fill="#ffffff" />
                        <Rect x="7" y="13" width="3" height="3" fill="#ffffff" />
                        <Rect x="14" y="13" width="3" height="3" fill="#ffffff" />
                      </Svg>
                      <Text style={styles.uniMeta} numberOfLines={1}>
                        {uni.colleges}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={styles.uniCtaBtn}
                      activeOpacity={0.85}
                      onPress={() =>
                        alert(`Checking eligibility for ${uni.name} (${uni.coins} coins)`)
                      }
                    >
                      <View style={styles.uniCtaLeft}>
                        <Text
                          style={styles.uniCtaText}
                          numberOfLines={1}
                          adjustsFontSizeToFit
                          minimumFontScale={0.82}
                        >
                          Check Eligibility for {uni.coins}
                        </Text>
                        <Image
                          source={require('../../assets/coin1.png')}
                          style={styles.uniCtaCoinImg}
                          resizeMode="contain"
                        />
                      </View>
                      <View style={styles.uniCtaArrowCircle}>
                        <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                          <Path
                            d="M5 12h14M13 6l6 6-6 6"
                            stroke="#162b32"
                            strokeWidth={2.4}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </Svg>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}

              <View style={{ height: 100 + insets.bottom }} />
            </ScrollView>
          </>
        ) : (
          <>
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
          </>
        )}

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
              onPress={() => {
                if (onNavigateTab) {
                  onNavigateTab('teacher');
                } else {
                  setActiveTab('teacher');
                }
              }}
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
    maxWidth: 460,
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
  // Completed Student Home Dashboard styles
  completedSearchWrap: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 6,
  },
  completedSearchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 26,
    height: 48,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  completedSearchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14.5,
    color: '#111827',
    includeFontPadding: false,
  },
  welcomeHeader: {
    marginTop: 4,
    marginBottom: 14,
  },
  welcomeSub: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 2,
  },
  welcomeName: {
    fontSize: 21,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: -0.3,
  },
  folderOuterCard: {
    backgroundColor: '#eef0f2',
    borderRadius: 24,
    padding: 10,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  folderCanvas: {
    position: 'relative',
  },
  folderTopRow: {
    height: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  folderTabLeft: {
    width: '41%',
    paddingLeft: 8,
    justifyContent: 'center',
  },
  folderTabTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  folderTabRightNotch: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 18,
    paddingRight: 8,
  },
  pendingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef0f2',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 5,
  },
  pendingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10b981',
  },
  pendingPillText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#6b7280',
  },
  folderInnerBody: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 14,
  },
  completedUserRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  smallAvatarBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  smallAvatarImg: {
    width: 30,
    height: 30,
  },
  completedFullName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  completedDetailsBody: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  completedMetaCol: {
    flex: 1,
    gap: 4.5,
  },
  metaLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  metaKey: {
    fontSize: 11.5,
    color: '#6b7280',
    fontWeight: '400',
  },
  metaVal: {
    fontSize: 11.5,
    color: '#111827',
    fontWeight: '500',
    flexShrink: 1,
  },
  ringWrap: {
    width: 98,
    height: 98,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  ringCenterText: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringPercentText: {
    fontSize: 18.5,
    fontWeight: '700',
    color: '#111827',
  },
  aiCompanionCard: {
    backgroundColor: '#ebe3ff',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 18,
    marginBottom: 16,
  },
  aiCardKicker: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#047857',
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  aiCardMiddleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  aiCardHeadline: {
    fontSize: 19,
    lineHeight: 24,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
    marginRight: 12,
  },
  aiCardSub: {
    fontSize: 12.5,
    color: '#4b5563',
    fontWeight: '400',
  },
  skillsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: '#e5e7eb',
    padding: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  skillsCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
  skillsBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 34,
    marginBottom: 16,
  },
  skillsBarSegment: {
    height: '100%',
    borderRadius: 8,
  },
  skillsLegendList: {
    gap: 10,
  },
  skillsLegendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skillsLegendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  skillsDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  skillsLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4b5563',
  },
  skillsPct: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  // Top 3 Subjects Card
  topSubjectsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: '#e5e7eb',
    padding: 16,
    marginTop: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  topSubjectsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  topSubjectsBarsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-around',
    gap: 12,
  },
  topSubjectCol: {
    flex: 1,
    alignItems: 'center',
  },
  verticalTrack: {
    width: '100%',
    maxWidth: 82,
    height: 152,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    overflow: 'hidden',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  verticalFill: {
    width: '100%',
    borderRadius: 12,
    paddingTop: 10,
    paddingLeft: 10,
  },
  verticalFillPct: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#ffffff',
  },
  topSubjectLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#111827',
    textAlign: 'center',
    lineHeight: 17,
  },
  // Start Your AI Assessment Banner
  aiAssessmentBanner: {
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginTop: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  assessmentWatermark: {
    position: 'absolute',
    right: 6,
    top: -10,
  },
  assessmentTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  assessmentLeftCol: {
    flex: 1,
  },
  assessmentTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  assessmentWhiteSquare: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  assessmentGreenTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#86efac',
    flexShrink: 1,
  },
  assessmentSubtext: {
    fontSize: 13.5,
    color: '#ffffff',
    fontWeight: '400',
  },
  assessmentArrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#b9f858',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // All Subjects Section
  allSubjectsSection: {
    marginTop: 18,
  },
  allSubjectsHeading: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  subjectCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: '#e5e7eb',
    padding: 12,
    marginBottom: 12,
    gap: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  subjectThumbWrap: {
    width: 56,
    height: 62,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  subjectThumbImg: {
    width: 44,
    height: 54,
    borderRadius: 4,
  },
  subjectInfoCol: {
    flex: 1,
    justifyContent: 'space-between',
    minHeight: 56,
  },
  subjectTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  subjectTitleText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  subjectAuthorText: {
    fontSize: 12.5,
    color: '#374151',
    marginTop: 1,
  },
  addBookBtn: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4.5,
  },
  addBookBtnAdded: {
    backgroundColor: '#dcfce7',
  },
  addBookBtnText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#111827',
  },
  addBookBtnTextAdded: {
    color: '#059669',
  },
  subjectMetaText: {
    fontSize: 11.5,
    color: '#6b7280',
    marginTop: 6,
  },
  completedCoinsBanner: {
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  completedCoinsTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#ffffff',
  },
  completedCoinsSub: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#d9f99d',
    marginTop: 2,
  },
  coinsBannerArrowCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitleText: {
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
    justifyContent: 'space-between',
    gap: 4,
    marginBottom: 3,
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
    gap: 4,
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
    backgroundColor: '#133134',
    borderRadius: 22,
    paddingVertical: 5.5,
    paddingLeft: 12,
    paddingRight: 5.5,
  },
  connectBtnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    gap: 3,
  },
  connectBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#ffffff',
  },
  connectArrowCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  uniCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 11,
    marginBottom: 12,
    gap: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  uniImgBox: {
    width: 106,
    height: 114,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#e2e8f0',
  },
  uniImg: {
    width: '100%',
    height: '100%',
  },
  uniInfoCol: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
    gap: 4.5,
  },
  uniTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  uniStatusPill: {
    backgroundColor: '#e6f4f7',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    flexShrink: 1,
  },
  uniStatusText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#2c5364',
  },
  uniRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2.5,
    flexShrink: 0,
  },
  uniStar: {
    fontSize: 12.5,
    color: '#facc15',
  },
  uniRatingVal: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#111827',
  },
  uniRatingCount: {
    fontSize: 11,
    color: '#6b7280',
  },
  uniName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  uniIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  uniLocation: {
    flex: 1,
    fontSize: 11.5,
    color: '#6b7280',
  },
  uniMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 3,
  },
  uniMeta: {
    fontSize: 11,
    color: '#4b5563',
    flexShrink: 1,
  },
  uniMetaDot: {
    fontSize: 11,
    color: '#6b7280',
    marginHorizontal: 3,
  },
  uniCtaBtn: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#133134',
    borderRadius: 22,
    paddingVertical: 5,
    paddingLeft: 12,
    paddingRight: 5,
    gap: 9,
  },
  uniCtaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    gap: 2,
  },
  uniCtaText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#ffffff',
    flexShrink: 1,
  },
  uniCtaCoinImg: {
    width: 15,
    height: 15,
  },
  uniCtaArrowCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
});

