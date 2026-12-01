import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  Animated,
  TouchableOpacity,
  TextInput,
  Platform,
  ScrollView,
  Modal,
  FlatList,
  KeyboardAvoidingView,
  PanResponder,
  LayoutAnimation,
  UIManager,
  Easing,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect, Polygon, Circle } from 'react-native-svg';
import ContinueButton from '../components/ContinueButton';
import ProgressBar from '../components/ProgressBar';
import BackButton from '../components/BackButton';

// Available choices for pickers
const INSTITUTION_TYPES = ['School', 'College'];
const CLASSES = ['9th', '10th', '11th', '12th'];
const STREAMS = [
  'Science',
  'Commerce',
  'Arts & Humanities',
  'Engineering & Technology',
  'Computer Science & IT',
  'Medicine & Health',
  'Business & Management',
  'Law',
];
const DEGREES = [
  'B.Sc.',
  'B.Tech / B.E.',
  'BCA',
  'B.Com',
  'B.A.',
  'BBA',
  'LL.B.',
  'MBBS',
  'M.Sc.',
  'M.Tech',
  'MCA',
  'MBA',
];

// Schools matching Jordan / Regional curriculum
const SCHOOL_OPTIONS = [
  'Amman Academy',
  'King’s Academy (Madaba)',
  'American Community School (ACS)',
  'Amman Baccalaureate School',
  'Mashrek International School',
  'International Community School',
];

// Colleges matching Jordan / Regional higher education
const COLLEGE_OPTIONS = [
  'University of Jordan',
  'German Jordanian University (GJU)',
  'American University of Madaba (AUM)',
  'Princess Sumaya University for Technology (PSUT)',
  'Middle East University',
];

const COUNTRIES = [
  { name: 'Jordan', flag: '🇯🇴', code: 'JO', dialCode: '+962' },
  { name: 'United Arab Emirates', flag: '🇦🇪', code: 'AE', dialCode: '+971' },
  { name: 'Saudi Arabia', flag: '🇸🇦', code: 'SA', dialCode: '+966' },
  { name: 'Qatar', flag: '🇶🇦', code: 'QA', dialCode: '+974' },
  { name: 'Kuwait', flag: '🇰🇼', code: 'KW', dialCode: '+965' },
  { name: 'Egypt', flag: '🇪🇬', code: 'EG', dialCode: '+20' },
  { name: 'United States', flag: '🇺🇸', code: 'US', dialCode: '+1' },
  { name: 'India', flag: '🇮🇳', code: 'IN', dialCode: '+91' },
];
const BOARDS = ['IGCSE', 'American Board', 'French Bac', 'CBSE', 'IB'];
const EDUCATION_SYSTEMS = [
  'National System (Public)',
  'British System (IG / IGCSE / A-Levels)',
  'American System (American Diploma)',
  'International Baccalaureate (IB)',
  'French System',
  'German System',
  'BTEC System (British Vocational)',
];

const TEACHER_ROLES = [
  'Teacher',
  'Head of Department',
  'Principal / Vice Principal',
  'Counselor',
  'Lecturer / Professor',
  'Other',
];

const TEACHER_LOCATIONS = [
  'Amman, Jordan',
  'Zarqa, Jordan',
  'Irbid, Jordan',
  'Aqaba, Jordan',
  'Dubai, United Arab Emirates',
  'Abu Dhabi, United Arab Emirates',
  'Riyadh, Saudi Arabia',
  'Jeddah, Saudi Arabia',
  'Doha, Qatar',
  'Kuwait City, Kuwait',
  'Cairo, Egypt',
  'New York, United States',
  'New Delhi, India',
];

// Clean vector Jordan Flag
function JordanFlag({ width = 22, height = 14 }) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 60 30"
      style={{ borderRadius: 2, overflow: 'hidden' }}
    >
      <Rect width="60" height="10" y="0" fill="#000000" />
      <Rect width="60" height="10" y="10" fill="#ffffff" />
      <Rect width="60" height="10" y="20" fill="#007a3d" />
      <Polygon points="0,0 26,15 0,30" fill="#ce1126" />
      <Circle cx="8.5" cy="15" r="2.2" fill="#ffffff" />
    </Svg>
  );
}

// Small reusable icons
function Chevron({ size = 14 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 9l6 6 6-6"
        stroke="#1E293B"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function CheckIcon({ size = 18, color = '#10b981' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 6L9 17l-5-5"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default function CreateAccountScreen({ onBack, onContinue, initialProfileType = 'student' }) {
  const insets = useSafeAreaInsets();
  // Profile type: 'student' | 'teacher'
  const [profileType, setProfileType] = useState(initialProfileType);
  const [studentAvatarIndex, setStudentAvatarIndex] = useState(0);
  const avatarSlide = useRef(new Animated.Value(0)).current;
  const avatarOpacity = useRef(new Animated.Value(1)).current;
  const avatarScale = useRef(new Animated.Value(1)).current;
  const isAnimatingAvatar = useRef(false);

  const switchAvatar = (direction = 1) => {
    if (isAnimatingAvatar.current) return;
    isAnimatingAvatar.current = true;

    Animated.parallel([
      Animated.timing(avatarSlide, {
        toValue: direction === 1 ? -46 : 46,
        duration: 130,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(avatarOpacity, {
        toValue: 0,
        duration: 110,
        useNativeDriver: true,
      }),
      Animated.timing(avatarScale, {
        toValue: 0.84,
        duration: 130,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setStudentAvatarIndex((prev) => (prev === 0 ? 1 : 0));
      avatarSlide.setValue(direction === 1 ? 46 : -46);
      avatarScale.setValue(0.84);

      Animated.parallel([
        Animated.spring(avatarSlide, {
          toValue: 0,
          friction: 8,
          tension: 95,
          useNativeDriver: true,
        }),
        Animated.timing(avatarOpacity, {
          toValue: 1,
          duration: 160,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(avatarScale, {
          toValue: 1,
          friction: 8,
          tension: 95,
          useNativeDriver: true,
        }),
      ]).start(() => {
        isAnimatingAvatar.current = false;
      });
    });
  };

  const springBackAvatar = () => {
    Animated.parallel([
      Animated.spring(avatarSlide, {
        toValue: 0,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.timing(avatarOpacity, {
        toValue: 1,
        duration: 140,
        useNativeDriver: true,
      }),
      Animated.spring(avatarScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // PanResponder to allow horizontal finger sliding left <-> right across the Student card
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return (
          Math.abs(gestureState.dx) > 5 &&
          Math.abs(gestureState.dx) > Math.abs(gestureState.dy) * 1.1
        );
      },
      onMoveShouldSetPanResponderCapture: (_, gestureState) => {
        return (
          Math.abs(gestureState.dx) > 5 &&
          Math.abs(gestureState.dx) > Math.abs(gestureState.dy) * 1.1
        );
      },
      onPanResponderTerminationRequest: () => false,
      onShouldBlockNativeResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        if (isAnimatingAvatar.current) return;
        const clampedDx = Math.max(-55, Math.min(55, gestureState.dx * 0.85));
        avatarSlide.setValue(clampedDx);
        const dragDist = Math.abs(gestureState.dx);
        avatarOpacity.setValue(Math.max(0.35, 1 - dragDist / 85));
        avatarScale.setValue(Math.max(0.84, 1 - dragDist / 220));
      },
      onPanResponderRelease: (_, gestureState) => {
        if (isAnimatingAvatar.current) return;
        const SWIPE_THRESHOLD = 16;
        if (gestureState.dx < -SWIPE_THRESHOLD || gestureState.vx < -0.25) {
          switchAvatar(1); // Finger slid right-to-left -> next avatar
        } else if (gestureState.dx > SWIPE_THRESHOLD || gestureState.vx > 0.25) {
          switchAvatar(-1); // Finger slid left-to-right -> previous avatar
        } else {
          springBackAvatar();
        }
      },
      onPanResponderTerminate: springBackAvatar,
    })
  ).current;

  // Form selections (empty by default showing 'Select' / placeholder)
  const [institutionType, setInstitutionType] = useState('School');
  const [schoolName, setSchoolName] = useState('');
  const [schoolSearchText, setSchoolSearchText] = useState('');
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedStream, setSelectedStream] = useState(null);
  const [selectedDegree, setSelectedDegree] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [parentOnboard, setParentOnboard] = useState(false);
  const [teacherRole, setTeacherRole] = useState('Teacher');
  const [teacherLocation, setTeacherLocation] = useState('Amman, Jordan');

  // Inline dropdown state: 'institution' | 'schoolName' | null
  const [openDropdown, setOpenDropdown] = useState(null);
  const [dropdownPos, setDropdownPos] = useState(null); // { top, left, width }
  const screenRef = useRef(null);
  const schoolFieldRef = useRef(null);

  const handleSelectProfileType = (type) => {
    setOpenDropdown(null);
    setProfileType(type);
    if (type === 'teacher') {
      if (!institutionType) setInstitutionType('School');
      if (!selectedCountry) setSelectedCountry(COUNTRIES[0]);
      if (!teacherRole) setTeacherRole('Teacher');
      if (!teacherLocation) setTeacherLocation('Amman, Jordan');
    }
  };

  // Whether the user has entered the school/college name
  const hasSchoolName = schoolName.trim().length > 0;

  // Gentle pulse animation for skeleton placeholders
  const skeletonPulse = useRef(new Animated.Value(0.55)).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(skeletonPulse, {
          toValue: 1,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(skeletonPulse, {
          toValue: 0.55,
          duration: 850,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [skeletonPulse]);

  const animateSchoolNameLayout = (nextValue) => {
    const wasEmpty = !schoolName.trim();
    const isNowEmpty = !nextValue.trim();
    if (wasEmpty !== isNowEmpty) {
      if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
      }
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
  };

  const handleSelectSchool = (name) => {
    animateSchoolNameLayout(name);
    setSchoolName(name);
    setSchoolSearchText('');
  };

  // ---------- Inline dropdown helpers (School/College + School name) ----------
  const getSchoolList = () => {
    const list = institutionType === 'College' ? COLLEGE_OPTIONS : SCHOOL_OPTIONS;
    const q = schoolSearchText.trim();
    if (!q) return list;
    const filtered = list.filter((i) => i.toLowerCase().includes(q.toLowerCase()));
    if (!filtered.some((i) => i.toLowerCase() === q.toLowerCase())) {
      return [...filtered, `+ Use "${q}"`];
    }
    return filtered;
  };

  const toggleDropdown = (type) => {
    setSchoolSearchText('');
    if (openDropdown === type) {
      setOpenDropdown(null);
      return;
    }
    // Measure the field relative to the screen so the list can float over everything below it
    if (schoolFieldRef.current && screenRef.current) {
      schoolFieldRef.current.measureLayout(
        screenRef.current,
        (x, y, width, height) => {
          setDropdownPos({ top: y + height + 6, left: x, width });
          setOpenDropdown(type);
        },
        () => setOpenDropdown(type)
      );
    } else {
      setOpenDropdown(type);
    }
  };

  const selectInstitutionInline = (item) => {
    if (item !== institutionType) {
      handleSelectSchool(''); // clear school when type changes
      setSelectedClass(null);
      setSelectedStream(null);
      setSelectedDegree(null);
      setSelectedBoard(null);
      if (item === 'College' && !selectedCountry) {
        setSelectedCountry(COUNTRIES[0]);
      }
    }
    setInstitutionType(item);
    setOpenDropdown(null);
  };

  const selectSchoolInline = (item) => {
    const clean = item.startsWith('+ Use "') ? item.slice(7, -1) : item;
    handleSelectSchool(clean);
    setOpenDropdown(null);
  };

  const renderInlineDropdown = () => {
    if (!openDropdown || !dropdownPos) return null;
    const floatingPos = {
      top: dropdownPos.top,
      left: dropdownPos.left,
      width: dropdownPos.width,
    };

    if (openDropdown === 'institution') {
      return (
        <View style={[styles.dropdownCard, styles.dropdownFloating, floatingPos]}>
          {INSTITUTION_TYPES.map((item, idx) => {
            const selected = institutionType === item;
            return (
              <TouchableOpacity
                key={item}
                style={[
                  styles.dropdownItem,
                  idx === INSTITUTION_TYPES.length - 1 && styles.dropdownItemLast,
                ]}
                onPress={() => selectInstitutionInline(item)}
              >
                <Text
                  style={[
                    styles.dropdownItemText,
                    selected && styles.dropdownItemTextSelected,
                  ]}
                >
                  {item}
                </Text>
                {selected && <CheckIcon />}
              </TouchableOpacity>
            );
          })}
        </View>
      );
    }

    const data = getSchoolList();
    return (
      <View style={[styles.dropdownCard, styles.dropdownFloating, floatingPos]}>
        <View style={styles.dropdownSearchRow}>
          <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
            <Circle cx="11" cy="11" r="7" stroke="#94A3B8" strokeWidth={2.2} />
            <Path
              d="M21 21l-4.3-4.3"
              stroke="#94A3B8"
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          </Svg>
          <TextInput
            style={styles.dropdownSearchInput}
            placeholder={
              institutionType === 'College' ? 'Search college' : 'Search school'
            }
            placeholderTextColor="#94a3b8"
            value={schoolSearchText}
            onChangeText={setSchoolSearchText}
            autoCorrect={false}
          />
        </View>
        <ScrollView
          style={styles.dropdownScroll}
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled"
        >
          {data.map((item, idx) => {
            const isCustom = item.startsWith('+ Use "');
            const selected = schoolName === item;
            return (
              <TouchableOpacity
                key={item}
                style={[
                  styles.dropdownItem,
                  idx === data.length - 1 && styles.dropdownItemLast,
                ]}
                onPress={() => selectSchoolInline(item)}
              >
                <Text
                  style={[
                    styles.dropdownItemText,
                    isCustom && styles.dropdownCustomText,
                    selected && styles.dropdownItemTextSelected,
                  ]}
                >
                  {item}
                </Text>
                {selected && <CheckIcon />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  };

  // Shared "School / College + Institution name" field (used by teacher and student)
  const renderSchoolSelectors = (emptySchoolPlaceholder) => (
    <View ref={schoolFieldRef} collapsable={false} style={styles.splitInputContainer}>
      {/* Left Selector: School / College */}
      <TouchableOpacity
        style={styles.splitLeftSelector}
        activeOpacity={0.7}
        onPress={() => toggleDropdown('institution')}
      >
        <Text
          style={[styles.splitLeftText, !institutionType && styles.placeholderText]}
          numberOfLines={1}
        >
          {institutionType || 'School'}
        </Text>
        <Chevron />
      </TouchableOpacity>

      <View style={styles.inputDivider} />

      {/* Right Selector: School / College name */}
      <TouchableOpacity
        style={styles.splitRightDropdown}
        activeOpacity={0.7}
        onPress={() => toggleDropdown('schoolName')}
      >
        <Text
          style={[styles.splitRightText, !schoolName && styles.placeholderText]}
          numberOfLines={1}
        >
          {schoolName ||
            (institutionType === 'College'
              ? 'Select college'
              : emptySchoolPlaceholder)}
        </Text>
        <Chevron />
      </TouchableOpacity>
    </View>
  );

  // ---------- Modal Dropdown State (class, stream, degree, country, board, role, location) ----------
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState(null); // 'class' | 'stream' | 'degree' | 'country' | 'board' | 'role' | 'location'

  const openModal = (type) => {
    setOpenDropdown(null);
    setModalType(type);
    setModalVisible(true);
  };

  const handleSelectOption = (item) => {
    switch (modalType) {
      case 'class':
        setSelectedClass(item);
        break;
      case 'stream':
        setSelectedStream(item);
        break;
      case 'degree':
        setSelectedDegree(item);
        break;
      case 'country':
        setSelectedCountry(item);
        if (profileType === 'teacher') {
          if (item.code === 'JO') setTeacherLocation('Amman, Jordan');
          else if (item.code === 'AE') setTeacherLocation('Dubai, United Arab Emirates');
          else if (item.code === 'SA') setTeacherLocation('Riyadh, Saudi Arabia');
          else if (item.code === 'QA') setTeacherLocation('Doha, Qatar');
          else if (item.code === 'KW') setTeacherLocation('Kuwait City, Kuwait');
          else if (item.code === 'EG') setTeacherLocation('Cairo, Egypt');
          else if (item.code === 'US') setTeacherLocation('New York, United States');
          else if (item.code === 'IN') setTeacherLocation('New Delhi, India');
        }
        break;
      case 'board':
        setSelectedBoard(item);
        break;
      case 'role':
        setTeacherRole(item);
        break;
      case 'location':
        setTeacherLocation(item);
        break;
      default:
        break;
    }
    setModalVisible(false);
  };

  const getModalData = () => {
    if (modalType === 'class') return CLASSES;
    if (modalType === 'stream') return STREAMS;
    if (modalType === 'degree') return DEGREES;
    if (modalType === 'country') return COUNTRIES;
    if (modalType === 'board') {
      return institutionType === 'College' ? EDUCATION_SYSTEMS : BOARDS;
    }
    if (modalType === 'role') return TEACHER_ROLES;
    if (modalType === 'location') return TEACHER_LOCATIONS;
    return [];
  };

  const isTeacherValid =
    schoolName.trim().length > 0 &&
    Boolean(institutionType || 'School') &&
    Boolean(teacherRole);

  const isCollegeStudent = institutionType === 'College';
  const isStudentValid =
    Boolean(institutionType) &&
    schoolName.trim().length > 0 &&
    (isCollegeStudent
      ? Boolean(selectedStream) && Boolean(selectedDegree)
      : Boolean(selectedClass)) &&
    Boolean(selectedCountry) &&
    Boolean(selectedBoard) &&
    Boolean(parentOnboard);

  const isFormValid = profileType === 'teacher' ? isTeacherValid : isStudentValid;

  return (
    <View ref={screenRef} collapsable={false} style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Atmospheric sky gradient at the top */}
      <LinearGradient
        colors={['#ccebfa', '#e8f6fe', '#f8fcff', '#ffffff']}
        locations={[0.0, 0.16, 0.35, 0.55]}
        style={styles.backgroundGradient}
      />

      {/* Faint orb watermark in the bottom-right background */}
      <Image
        source={require('../../assets/Logo.png')}
        style={styles.watermarkOrb}
        resizeMode="contain"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Navigation Bar: Back Button & 3-Step Progress */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={32} />
          <ProgressBar step={2} style={styles.progressContainer} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            onScrollBeginDrag={() => setOpenDropdown(null)}
          >
            {/* Main Title & Subtitle */}
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              {profileType === 'teacher'
                ? 'Tell us where you teach'
                : 'Select your profile type to begin\nyour journey'}
            </Text>

            {/* Profile Type Cards (Student vs Teacher) */}
            <View style={styles.profileCardsRow}>
              {/* Student Card */}
              <View
                style={[
                  styles.profileCard,
                  profileType === 'student'
                    ? styles.profileCardActive
                    : styles.profileCardInactive,
                ]}
                {...(profileType === 'student' ? panResponder.panHandlers : {})}
              >
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => handleSelectProfileType('student')}
                  style={styles.studentCardInner}
                >
                  <View style={styles.avatarStage}>
                    {profileType === 'student' && (
                      <TouchableOpacity
                        style={styles.avatarArrowLeft}
                        activeOpacity={0.6}
                        hitSlop={{ top: 14, bottom: 14, left: 10, right: 14 }}
                        onPress={() => switchAvatar(-1)}
                      >
                        <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                          <Path
                            d="M15 18l-6-6 6-6"
                            stroke={studentAvatarIndex === 0 ? '#94A3B8' : '#18181B'}
                            strokeWidth={2.6}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </Svg>
                      </TouchableOpacity>
                    )}

                    <View style={styles.avatarWrapper}>
                      <Animated.Image
                        source={
                          studentAvatarIndex === 1
                            ? require('../../assets/girl.png')
                            : require('../../assets/avatar_student_hd.png')
                        }
                        style={[
                          styles.avatarImage,
                          {
                            opacity: avatarOpacity,
                            transform: [{ translateX: avatarSlide }, { scale: avatarScale }],
                          },
                        ]}
                        resizeMode="contain"
                      />
                    </View>

                    {profileType === 'student' && (
                      <TouchableOpacity
                        style={styles.avatarArrowRight}
                        activeOpacity={0.6}
                        hitSlop={{ top: 14, bottom: 14, left: 14, right: 10 }}
                        onPress={() => switchAvatar(1)}
                      >
                        <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                          <Path
                            d="M9 18l6-6-6-6"
                            stroke={studentAvatarIndex === 1 ? '#94A3B8' : '#18181B'}
                            strokeWidth={2.6}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </Svg>
                      </TouchableOpacity>
                    )}
                  </View>

                  <Text
                    style={[
                      styles.profileRoleText,
                      profileType === 'student' && styles.profileRoleTextActive,
                    ]}
                  >
                    A Student
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Teacher Card */}
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => handleSelectProfileType('teacher')}
                style={[
                  styles.profileCard,
                  profileType === 'teacher'
                    ? styles.profileCardActive
                    : styles.profileCardInactive,
                ]}
              >
                <View style={styles.avatarStage}>
                  <View style={styles.avatarWrapper}>
                    <Image
                      source={require('../../assets/teacher.png')}
                      style={styles.avatarImage}
                      resizeMode="contain"
                    />
                  </View>
                </View>

                <Text
                  style={[
                    styles.profileRoleText,
                    profileType === 'teacher' && styles.profileRoleTextActive,
                  ]}
                >
                  A Teacher
                </Text>
              </TouchableOpacity>
            </View>

            {/* Form Fields Section */}
            <View style={styles.formSection}>
              {profileType === 'teacher' ? (
                <>
                  {/* Field 1: Where do you currently teach? */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>
                      Where do you currently teach?{' '}
                      <Text style={styles.requiredAsterisk}>*</Text>
                    </Text>

                    {renderSchoolSelectors('Select school')}

                    {/* School confirmation pending note (only shown once school is selected) */}
                    {hasSchoolName && (
                      <Text style={styles.pendingNoticeText}>
                        School confirmation pending. You can continue.
                      </Text>
                    )}
                  </View>

                  {/* Skeletons until the school/institution name is provided */}
                  {!hasSchoolName ? (
                    <>
                      <View style={styles.fieldGroup}>
                        <Animated.View
                          style={[styles.skeletonLabel, { opacity: skeletonPulse }]}
                        />
                        <Animated.View
                          style={[styles.skeletonBox, { opacity: skeletonPulse }]}
                        />
                      </View>

                      <View style={styles.fieldGroup}>
                        <Animated.View
                          style={[styles.skeletonLabel, { opacity: skeletonPulse }]}
                        />
                        <Animated.View
                          style={[styles.skeletonBox, { opacity: skeletonPulse }]}
                        />
                      </View>
                    </>
                  ) : (
                    <>
                      {/* Field 2: What is your current role? */}
                      <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>
                          What is your current role?{' '}
                          <Text style={styles.requiredAsterisk}>*</Text>
                        </Text>

                        <TouchableOpacity
                          style={styles.fullDropdownContainer}
                          activeOpacity={0.7}
                          onPress={() => openModal('role')}
                        >
                          <Text
                            style={[
                              styles.fullDropdownText,
                              !teacherRole && styles.placeholderText,
                            ]}
                          >
                            {teacherRole || 'Teacher'}
                          </Text>
                          <Chevron />
                        </TouchableOpacity>
                      </View>

                      {/* Field 3: Where is your school located? */}
                      <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>
                          Where is your school located?{' '}
                          <Text style={styles.requiredAsterisk}>*</Text>
                        </Text>

                        <View style={styles.splitInputContainer}>
                          {/* Left Selector: Country Flag + Code */}
                          <TouchableOpacity
                            style={styles.countryCodeSelector}
                            activeOpacity={0.7}
                            onPress={() => openModal('country')}
                          >
                            {(selectedCountry?.code || 'JO') === 'JO' ? (
                              <JordanFlag width={22} height={14} />
                            ) : (
                              <Text style={{ fontSize: 17 }}>
                                {selectedCountry?.flag || '🇯🇴'}
                              </Text>
                            )}
                            <Text style={styles.countryCodeText}>
                              {selectedCountry?.code || 'JO'}
                            </Text>
                            <Chevron size={12} />
                          </TouchableOpacity>

                          <View style={styles.inputDivider} />

                          {/* Right Selector: Location / City */}
                          <TouchableOpacity
                            style={styles.locationSelector}
                            activeOpacity={0.7}
                            onPress={() => openModal('location')}
                          >
                            <Text
                              style={[
                                styles.locationText,
                                !teacherLocation && styles.placeholderText,
                              ]}
                              numberOfLines={1}
                            >
                              {teacherLocation || 'Amman, Jordan'}
                            </Text>
                            <Chevron />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </>
                  )}
                </>
              ) : (
                <>
                  {/* Field 1: School / College + Institution Name */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>
                      Please specify your school or college name.{' '}
                      <Text style={styles.requiredAsterisk}>*</Text>
                    </Text>

                    {renderSchoolSelectors('Select school')}
                  </View>

                  {/* Skeletons until the school/college name is provided */}
                  {!hasSchoolName ? (
                    <>
                      <View style={styles.fieldGroup}>
                        <Animated.View
                          style={[styles.skeletonLabel, { opacity: skeletonPulse }]}
                        />
                        <Animated.View
                          style={[styles.skeletonBox, { opacity: skeletonPulse }]}
                        />
                      </View>

                      <View style={styles.fieldGroup}>
                        <Animated.View
                          style={[styles.skeletonLabel, { opacity: skeletonPulse }]}
                        />
                        <Animated.View
                          style={[styles.skeletonBox, { opacity: skeletonPulse }]}
                        />
                      </View>
                    </>
                  ) : isCollegeStudent ? (
                    <>
                      {/* Field 2 (College): Stream + Degree Selection */}
                      <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>
                          Please specify your stream and degree.{' '}
                          <Text style={styles.requiredAsterisk}>*</Text>
                        </Text>

                        <View
                          style={[
                            styles.splitInputContainer,
                            !selectedStream && !selectedDegree && styles.splitInputSoftBg,
                          ]}
                        >
                          {/* Left Selector: Stream */}
                          <TouchableOpacity
                            style={styles.splitLeftSelector}
                            activeOpacity={0.7}
                            onPress={() => openModal('stream')}
                          >
                            <Text
                              style={[
                                styles.splitLeftText,
                                !selectedStream && styles.placeholderText,
                              ]}
                              numberOfLines={1}
                            >
                              {selectedStream || 'Stream'}
                            </Text>
                            <Chevron />
                          </TouchableOpacity>

                          <View style={styles.inputDivider} />

                          {/* Right Selector: Degree Name */}
                          <TouchableOpacity
                            style={styles.splitRightDropdown}
                            activeOpacity={0.7}
                            onPress={() => openModal('degree')}
                          >
                            <Text
                              style={[
                                styles.splitRightText,
                                !selectedDegree && styles.placeholderItalicText,
                              ]}
                              numberOfLines={1}
                            >
                              {selectedDegree || 'degree name'}
                            </Text>
                            <Chevron />
                          </TouchableOpacity>
                        </View>
                      </View>

                      {/* Field 3 (College): Country Flag + Dial Code + Education System */}
                      <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>
                          Please specify your country and education system.{' '}
                          <Text style={styles.requiredAsterisk}>*</Text>
                        </Text>

                        <View
                          style={[
                            styles.splitInputContainer,
                            !selectedBoard && styles.splitInputSoftBg,
                          ]}
                        >
                          {/* Left Selector: Country Flag + Dial Code */}
                          <TouchableOpacity
                            style={styles.countryDialSelector}
                            activeOpacity={0.7}
                            onPress={() => openModal('country')}
                          >
                            {(selectedCountry?.code || 'JO') === 'JO' ? (
                              <JordanFlag width={24} height={15} />
                            ) : (
                              <Text style={{ fontSize: 18 }}>
                                {selectedCountry?.flag || '🇯🇴'}
                              </Text>
                            )}
                            <Text style={styles.countryDialText}>
                              {selectedCountry?.dialCode || '+962'}
                            </Text>
                            <Chevron size={12} />
                          </TouchableOpacity>

                          <View style={styles.inputDivider} />

                          {/* Right Selector: Education System */}
                          <TouchableOpacity
                            style={styles.boardSelector}
                            activeOpacity={0.7}
                            onPress={() => openModal('board')}
                          >
                            <Text
                              style={[
                                styles.boardText,
                                !selectedBoard && styles.placeholderItalicText,
                              ]}
                              numberOfLines={1}
                            >
                              {selectedBoard || 'Select education system'}
                            </Text>
                            <Chevron />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </>
                  ) : (
                    <>
                      {/* Field 2 (School): Class / Grade Selection */}
                      <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>
                          Which class you’re currently in?{' '}
                          <Text style={styles.requiredAsterisk}>*</Text>
                        </Text>

                        <TouchableOpacity
                          style={styles.fullDropdownContainer}
                          activeOpacity={0.7}
                          onPress={() => openModal('class')}
                        >
                          <Text
                            style={[
                              styles.fullDropdownText,
                              !selectedClass && styles.placeholderText,
                            ]}
                          >
                            {selectedClass || 'Select'}
                          </Text>
                          <Chevron />
                        </TouchableOpacity>
                      </View>

                      {/* Field 3 (School): Country Flag + Board Selection */}
                      <View style={styles.fieldGroup}>
                        <Text style={styles.fieldLabel}>
                          Please specify your country and board.{' '}
                          <Text style={styles.requiredAsterisk}>*</Text>
                        </Text>

                        <View style={styles.splitInputContainer}>
                          {/* Left Selector: Country Flag */}
                          <TouchableOpacity
                            style={styles.flagSelector}
                            activeOpacity={0.7}
                            onPress={() => openModal('country')}
                          >
                            {selectedCountry ? (
                              selectedCountry.code === 'JO' ? (
                                <JordanFlag width={24} height={15} />
                              ) : (
                                <Text style={{ fontSize: 18 }}>{selectedCountry.flag}</Text>
                              )
                            ) : (
                              <Text style={styles.placeholderText}>Select</Text>
                            )}
                            <View style={{ marginLeft: 6 }}>
                              <Chevron size={12} />
                            </View>
                          </TouchableOpacity>

                          <View style={styles.inputDivider} />

                          {/* Right Selector: Board */}
                          <TouchableOpacity
                            style={styles.boardSelector}
                            activeOpacity={0.7}
                            onPress={() => openModal('board')}
                          >
                            <Text
                              style={[
                                styles.boardText,
                                !selectedBoard && styles.placeholderItalicText,
                              ]}
                            >
                              {selectedBoard || 'select'}
                            </Text>
                            <Chevron />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </>
                  )}
                </>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Bottom Section: Checkbox & Continue Button */}
        <View
          style={[
            styles.bottomContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          {/* Checkbox Row (Student only) */}
          {profileType === 'student' && (
            <TouchableOpacity
              style={styles.checkboxRow}
              activeOpacity={0.8}
              onPress={() => setParentOnboard(!parentOnboard)}
            >
              <View style={[styles.checkbox, parentOnboard && styles.checkboxActive]}>
                {parentOnboard && (
                  <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M20 6L9 17l-5-5"
                      stroke="#ffffff"
                      strokeWidth={3.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                )}
              </View>

              <Text style={styles.checkboxLabel}>
                Is your parent also on this learning journey?
              </Text>
            </TouchableOpacity>
          )}

          {/* Continue Button */}
          <ContinueButton
            title="Continue"
            disabled={!isFormValid}
            onPress={() => {
              if (onContinue) {
                onContinue({
                  profileType,
                  studentAvatarIndex,
                  studentGender: studentAvatarIndex === 1 ? 'girl' : 'boy',
                  institutionType:
                    institutionType || (profileType === 'teacher' ? 'School' : ''),
                  schoolName,
                  class:
                    profileType === 'teacher'
                      ? teacherRole || 'Teacher'
                      : isCollegeStudent
                        ? `${selectedStream} · ${selectedDegree}`
                        : selectedClass,
                  stream: isCollegeStudent ? selectedStream : null,
                  degree: isCollegeStudent ? selectedDegree : null,
                  country:
                    selectedCountry?.name || (profileType === 'teacher' ? 'Jordan' : ''),
                  board:
                    profileType === 'teacher'
                      ? teacherLocation || 'Amman, Jordan'
                      : selectedBoard,
                  teacherRole: profileType === 'teacher' ? teacherRole || 'Teacher' : null,
                  teacherLocation:
                    profileType === 'teacher' ? teacherLocation || 'Amman, Jordan' : null,
                  parentOnboard: profileType === 'teacher' ? false : parentOnboard,
                });
              } else {
                alert(
                  `Account Created Successfully!\n` +
                  `Role: ${profileType}\n` +
                  `Institution: ${schoolName}\n` +
                  (profileType === 'teacher'
                    ? `Role: ${teacherRole || 'Teacher'}\nLocation: ${teacherLocation || 'Amman, Jordan'
                    }`
                    : isCollegeStudent
                      ? `Stream: ${selectedStream}\nDegree: ${selectedDegree}\nCountry: ${selectedCountry?.name || ''}\nBoard: ${selectedBoard}`
                      : `Class: ${selectedClass}\nCountry: ${selectedCountry?.name || ''
                      }\nBoard: ${selectedBoard}`)
                );
              }
            }}
          />

        </View>
      </SafeAreaView>

      {/* Floating dropdown: sits on top of the fields below it, tap outside to close */}
      {openDropdown && dropdownPos && (
        <>
          <TouchableOpacity
            activeOpacity={1}
            style={StyleSheet.absoluteFill}
            onPress={() => setOpenDropdown(null)}
          />
          {renderInlineDropdown()}
        </>
      )}

      {/* Modal Dropdown Picker (class, country, board, role, location) */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {modalType === 'class' && 'Select Class'}
              {modalType === 'stream' && 'Select Stream'}
              {modalType === 'degree' && 'Select Degree'}
              {modalType === 'country' && 'Select Country'}
              {modalType === 'board' &&
                (isCollegeStudent ? 'Select education system' : 'Select Board')}
              {modalType === 'role' && 'Select Role'}
              {modalType === 'location' && 'Select School Location'}
            </Text>

            <FlatList
              data={getModalData()}
              keyExtractor={(item) => (typeof item === 'string' ? item : item.name)}
              renderItem={({ item }) => {
                const label =
                  typeof item === 'string'
                    ? item
                    : `${item.flag}  ${item.name}${isCollegeStudent ? ` (${item.dialCode})` : ''}`;
                const isSelected =
                  (modalType === 'class' && selectedClass === item) ||
                  (modalType === 'stream' && selectedStream === item) ||
                  (modalType === 'degree' && selectedDegree === item) ||
                  (modalType === 'country' &&
                    (selectedCountry?.name ||
                      (profileType === 'teacher' ? 'Jordan' : null)) === item.name) ||
                  (modalType === 'board' && selectedBoard === item) ||
                  (modalType === 'role' && (teacherRole || 'Teacher') === item) ||
                  (modalType === 'location' &&
                    (teacherLocation || 'Amman, Jordan') === item);

                return (
                  <TouchableOpacity
                    style={styles.modalItem}
                    onPress={() => handleSelectOption(item)}
                  >
                    <Text
                      style={[
                        styles.modalItemText,
                        isSelected && styles.modalItemTextSelected,
                      ]}
                    >
                      {label}
                    </Text>
                    {isSelected && <CheckIcon />}
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '38%',
  },
  watermarkOrb: {
    position: 'absolute',
    bottom: -40,
    right: -40,
    width: 280,
    height: 280,
    opacity: 0.05,
  },
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 10,
  },
  progressContainer: {
    marginLeft: 14,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: '700',
    color: '#18181b',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 23,
    fontWeight: '400',
    color: '#71717a',
    marginBottom: 20,
  },
  profileCardsRow: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 20,
  },
  profileCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  studentCardInner: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCardActive: {
    borderWidth: 2,
    borderColor: '#10b981',
  },
  profileCardInactive: {
    borderWidth: 1.5,
    borderColor: '#e4e4e7',
  },
  avatarStage: {
    width: '100%',
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  avatarWrapper: {
    width: 72,
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: 62,
    height: 62,
  },
  avatarArrowLeft: {
    position: 'absolute',
    left: -2,
    top: '50%',
    marginTop: -14,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  avatarArrowRight: {
    position: 'absolute',
    right: -2,
    top: '50%',
    marginTop: -14,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  profileRoleText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#71717a',
  },
  profileRoleTextActive: {
    color: '#18181b',
    fontWeight: '700',
  },
  formSection: {
    marginTop: 2,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#52525b',
    marginBottom: 8,
  },
  requiredAsterisk: {
    color: '#ef4444',
  },
  splitInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    minHeight: 48,
    paddingHorizontal: 12,
    paddingVertical: 2,
  },
  splitLeftSelector: {
    minWidth: 92,
    maxWidth: 116,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 8,
  },
  splitLeftText: {
    marginRight: 4,
    fontSize: 14,
    fontWeight: '500',
    color: '#1e293b',
    includeFontPadding: false,
  },
  inputDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#e2e8f0',
  },
  splitRightDropdown: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 12,
    paddingRight: 4,
    paddingVertical: 10,
  },
  splitRightText: {
    flex: 1,
    marginRight: 6,
    fontSize: 14.5,
    fontWeight: '500',
    color: '#1e293b',
    includeFontPadding: false,
  },
  dropdownCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  dropdownFloating: {
    position: 'absolute',
    zIndex: 100,
  },
  dropdownSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    backgroundColor: '#f8fafc',
    gap: 8,
  },
  dropdownSearchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1e293b',
    paddingVertical: 2,
    includeFontPadding: false,
  },
  dropdownScroll: {
    maxHeight: 250,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    backgroundColor: '#ffffff',
  },
  dropdownItemLast: {
    borderBottomWidth: 0,
  },
  dropdownItemText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#1e293b',
    flex: 1,
    marginRight: 8,
  },
  dropdownItemTextSelected: {
    color: '#10b981',
    fontWeight: '700',
  },
  dropdownCustomText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#059669',
  },
  fullDropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 2,
  },
  fullDropdownText: {
    flex: 1,
    marginRight: 6,
    fontSize: 14.5,
    fontWeight: '500',
    color: '#1e293b',
    includeFontPadding: false,
  },
  splitInputSoftBg: {
    backgroundColor: '#f3f4f6',
    borderColor: '#f3f4f6',
  },
  flagSelector: {
    flex: 0.6,
    minWidth: 70,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
  },
  countryDialSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: 10,
    minWidth: 96,
  },
  countryDialText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#64748b',
    marginLeft: 6,
    marginRight: 4,
    includeFontPadding: false,
  },
  boardSelector: {
    flex: 1.4,
    minWidth: 100,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 12,
  },
  boardText: {
    flex: 1,
    marginRight: 4,
    fontSize: 14.5,
    fontWeight: '500',
    color: '#1e293b',
    includeFontPadding: false,
  },
  pendingNoticeText: {
    fontSize: 12.5,
    color: '#52796f',
    marginTop: 6,
    marginBottom: 4,
    fontWeight: '400',
  },
  countryCodeSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
    minWidth: 76,
  },
  countryCodeText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#1e293b',
    marginLeft: 6,
    marginRight: 4,
  },
  locationSelector: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 12,
  },
  locationText: {
    flex: 1,
    marginRight: 4,
    fontSize: 14.5,
    fontWeight: '500',
    color: '#1e293b',
    includeFontPadding: false,
  },
  placeholderText: {
    fontSize: 14.5,
    fontWeight: '400',
    color: '#94a3b8',
  },
  placeholderItalicText: {
    fontSize: 14.5,
    fontWeight: '400',
    fontStyle: 'italic',
    color: '#94a3b8',
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 10 : 18,
    backgroundColor: '#ffffff',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.8,
    borderColor: '#059669',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  checkboxActive: {
    backgroundColor: '#059669',
  },
  checkboxLabel: {
    fontSize: 12.5,
    color: '#64748b',
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '80%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 14,
    textAlign: 'center',
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalItemText: {
    fontSize: 15,
    color: '#334155',
    fontWeight: '500',
  },
  modalItemTextSelected: {
    color: '#10b981',
    fontWeight: '700',
  },
  skeletonLabel: {
    height: 13,
    width: '68%',
    backgroundColor: '#EEF0F2',
    borderRadius: 4,
    marginBottom: 8,
  },
  skeletonBox: {
    height: 48,
    width: '100%',
    backgroundColor: '#EEF0F2',
    borderRadius: 12,
  },
});
