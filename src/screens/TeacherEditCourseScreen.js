import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  useWindowDimensions,
  Modal,
  Pressable,
  Animated,
  Image,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, {
  Path,
  Circle,
  Rect,
  Polygon,
  G,
  Defs,
  LinearGradient as SvgGradient,
  Stop,
  Ellipse,
} from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';
import ContinueButton from '../components/ContinueButton';

// Thumbnail SVG for the course banner
function BannerThumbnailSvg() {
  return (
    <Svg width={110} height={75} viewBox="0 0 110 75">
      <Defs>
        <SvgGradient id="thumbBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#d1fae5" />
          <Stop offset="100%" stopColor="#bbf7d0" />
        </SvgGradient>
      </Defs>
      <Rect width={110} height={75} rx={8} fill="url(#thumbBg)" />
      {/* 3D sphere */}
      <Circle cx="35" cy="28" r="10" fill="#10b981" opacity="0.6" />
      <Circle cx="32" cy="25" r="3.5" fill="#ffffff" opacity="0.5" />
      {/* Cube */}
      <Polygon points="18,18 30,12 30,26 18,32" fill="#6ee7b7" opacity="0.7" />
      {/* Cone */}
      <Polygon points="85,15 72,42 98,42" fill="#34d399" opacity="0.6" />
      {/* Open notebook */}
      <Polygon points="25,40 55,42 50,68 20,65" fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.8} />
      <Polygon points="55,42 85,40 90,65 60,68" fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.8} />
      {/* Parabola curve */}
      <Path d="M 32 60 Q 42 48 50 60" stroke="#059669" strokeWidth={1.2} fill="none" />
      {/* Ruler */}
      <Polygon points="65,60 95,54 97,59 67,65" fill="#fde68a" stroke="#f59e0b" strokeWidth={0.6} />
    </Svg>
  );
}

// 3D Isometric Glowing Live Cube with Floating Levitation Animation
function CourseLiveIllustration({ hoverAnim, scaleAnim }) {
  return (
    <View style={styles.liveIllustrationContainer}>
      <Svg width={240} height={200} viewBox="0 0 240 200" style={styles.platformSvg}>
        <Defs>
          <SvgGradient id="haloGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#10b981" stopOpacity="0.0" />
            <Stop offset="60%" stopColor="#10b981" stopOpacity="0.12" />
            <Stop offset="100%" stopColor="#10b981" stopOpacity="0.35" />
          </SvgGradient>
          <SvgGradient id="cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#15803d" />
            <Stop offset="100%" stopColor="#16a34a" />
          </SvgGradient>
          <SvgGradient id="cubeLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#14532d" />
            <Stop offset="100%" stopColor="#166534" />
          </SvgGradient>
          <SvgGradient id="cubeRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#166534" />
            <Stop offset="100%" stopColor="#15803d" />
          </SvgGradient>
          <SvgGradient id="glowRings" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor="#059669" stopOpacity="0.8" />
            <Stop offset="50%" stopColor="#34d399" stopOpacity="0.9" />
            <Stop offset="100%" stopColor="#059669" stopOpacity="0.8" />
          </SvgGradient>
        </Defs>

        {/* Halo Cone of light */}
        <Polygon points="120,40 40,165 200,165" fill="url(#haloGrad)" />

        {/* Floating Holographic Platform Rings */}
        <Ellipse cx="120" cy="165" rx="72" ry="18" fill="#dcfce7" opacity="0.6" />
        <Ellipse cx="120" cy="165" rx="66" ry="15" fill="none" stroke="url(#glowRings)" strokeWidth="3" />
        <Ellipse cx="120" cy="165" rx="42" ry="9" fill="none" stroke="#10b981" strokeWidth="2.5" opacity="0.8" />
        <Ellipse cx="120" cy="165" rx="18" ry="4.5" fill="#a7f3d0" />
      </Svg>

      {/* Floating 3D Cube Animated Container */}
      <Animated.View
        style={[
          styles.floatingCubeWrap,
          {
            transform: [
              { translateY: hoverAnim || 0 },
              { scale: scaleAnim || 1 },
            ],
          },
        ]}
      >
        <Svg width={110} height={110} viewBox="0 0 110 110">
          <Defs>
            <SvgGradient id="cubeTop2" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#15803d" />
              <Stop offset="100%" stopColor="#16a34a" />
            </SvgGradient>
            <SvgGradient id="cubeLeft2" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#14532d" />
              <Stop offset="100%" stopColor="#166534" />
            </SvgGradient>
            <SvgGradient id="cubeRight2" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#166534" />
              <Stop offset="100%" stopColor="#15803d" />
            </SvgGradient>
          </Defs>
          <G transform="translate(55, 42)">
            {/* Top Face */}
            <Polygon points="0,-32 38,-12 0,8 -38,-12" fill="url(#cubeTop2)" />
            {/* Top accent highlights */}
            <Polygon points="0,-28 32,-11 0,6 -32,-11" fill="#22c55e" opacity="0.45" />

            {/* Left Face */}
            <Polygon points="-38,-12 0,8 0,52 -38,32" fill="url(#cubeLeft2)" />
            {/* Right Face */}
            <Polygon points="0,8 38,-12 38,32 0,52" fill="url(#cubeRight2)" />

            {/* Cube face details / eyes or emblem */}
            <Circle cx="-12" cy="2" r="3.2" fill="#052e16" />
            <Circle cx="12" cy="2" r="3.2" fill="#052e16" />
            <Path d="M 0 8 L 0 32" stroke="#052e16" strokeWidth={3} strokeLinecap="round" />
          </G>
        </Svg>
      </Animated.View>
    </View>
  );
}

export default function TeacherEditCourseScreen({
  course = {},
  initialStep = 1,
  totalSteps = 3,
  title,
  onBack,
  onSave,
  onViewCourse,
  onRegisterBackHandler,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const isSmallScreen = windowWidth < 360;
  const isTablet = windowWidth >= 600;

  const startingStep = course.initialStep || initialStep || 1;
  const actualTotalSteps = course.totalSteps || totalSteps || 3;
  const headerText =
    course.screenTitle ||
    title ||
    (course.isCourse ? 'Create Course' : 'Create Coaching');

  // Flow step: 1 | 2 | 3 | 4 | 'success'
  const [currentStep, setCurrentStep] = useState(startingStep);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;
  const scaleAnim = useRef(new Animated.Value(0.97)).current;
  const progressAnim = useRef(
    new Animated.Value(
      startingStep === 1
        ? 0.32
        : startingStep === 2
        ? 0.65
        : 1.0
    )
  ).current;
  const hoverAnim = useRef(new Animated.Value(0)).current;
  const successScale = useRef(new Animated.Value(0.85)).current;

  // Step 1: Course Basics
  const [courseTitle, setCourseTitle] = useState(course.title || 'Algebra Essentials');
  const [subject, setSubject] = useState(course.subject || 'Mathematics');
  const [targetClass, setTargetClass] = useState(course.targetClass || 'Class 9');
  const [board, setBoard] = useState(course.board || 'CBSE');
  const [teachingLanguage, setTeachingLanguage] = useState(course.language || 'English');
  const [courseFormat, setCourseFormat] = useState('video'); // 'video' | 'notes'

  // Step 2: Course Content
  const [learnGoal, setLearnGoal] = useState(
    course.learnGoal || 'Solve equations and apply algebra with confidence.'
  );
  const [duration, setDuration] = useState(course.duration || '120 hours');

  // Step 3: Modules & Lessons
  const [modules, setModules] = useState([
    {
      id: 'm1',
      moduleNumber: '01',
      title: 'Foundations of algebra',
      lessons: [
        '01  Variables and expressions',
        '02  Simplifying expressions',
        '03  Practice: the basics',
      ],
    },
    {
      id: 'm2',
      moduleNumber: '02',
      title: 'Linear equations',
      lessonCount: 4,
    },
  ]);

  // Step 4: Price & Access
  const [price, setPrice] = useState('799');
  const [accessDuration, setAccessDuration] = useState('6 months'); // '3 months' | '6 months' | '12 months' | '2 years'

  // Modal selector for dropdown fields
  const [pickerConfig, setPickerConfig] = useState(null);

  // Screen Mount Animation
  useEffect(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(20);
    scaleAnim.setValue(0.98);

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
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 80,
        friction: 9,
        useNativeDriver: true,
      }),
    ]).start();

    // Subtle 3D floating animation loop for the cube on success screen
    const hoverLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(hoverAnim, {
          toValue: -9,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(hoverAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );
    hoverLoop.start();

    return () => hoverLoop.stop();
  }, []);

  // Smooth Animated Step Transition
  const transitionToStep = (nextStep, direction = 1) => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 110,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: direction > 0 ? -22 : 22,
        duration: 110,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.96,
        duration: 110,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setCurrentStep(nextStep);

      // Animate progress bar width smoothly
      let targetProgress = 0.32;
      if (nextStep === 2) targetProgress = 0.65;
      else if (nextStep >= 3 || nextStep === 'success') targetProgress = 1.0;

      Animated.timing(progressAnim, {
        toValue: targetProgress,
        duration: 320,
        useNativeDriver: false,
      }).start();

      // Reset slide to come from incoming direction and spring in
      slideAnim.setValue(direction > 0 ? 24 : -24);
      scaleAnim.setValue(0.97);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 230,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 75,
          friction: 9,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 75,
          friction: 9,
          useNativeDriver: true,
        }),
      ]).start();

      if (nextStep === 'success') {
        successScale.setValue(0.8);
        Animated.spring(successScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }).start();
      }
    });
  };

  const handleBack = () => {
    if (currentStep === 'success') {
      if (onViewCourse) onViewCourse();
      else if (onBack) onBack();
    } else if (currentStep === 4) {
      transitionToStep(3, -1);
    } else if (currentStep === 3) {
      transitionToStep(2, -1);
    } else if (currentStep === 2) {
      transitionToStep(1, -1);
    } else {
      if (onBack) onBack();
    }
  };

  const handleBackRef = useRef(handleBack);
  handleBackRef.current = handleBack;

  useEffect(() => {
    if (!onRegisterBackHandler) return undefined;
    return onRegisterBackHandler(() => {
      if (currentStep === 2 || currentStep === 3 || currentStep === 4) {
        handleBackRef.current();
        return true;
      }
      return false;
    });
  }, [onRegisterBackHandler, currentStep]);

  const handleContinue = () => {
    if (currentStep === 1) transitionToStep(2, 1);
    else if (currentStep === 2) transitionToStep(3, 1);
    else if (currentStep === 3) transitionToStep(4, 1);
    else if (currentStep === 4) transitionToStep('success', 1);
  };

  const handlePublishLive = () => {
    if (onSave) {
      onSave({
        title: courseTitle,
        subject,
        targetClass,
        board,
        teachingLanguage,
        courseFormat,
        learnGoal,
        duration,
        price: `₹${price}`,
        accessDuration,
      });
    }
    transitionToStep('success', 1);
  };

  const handleSaveDraft = () => {
    alert('Course draft saved successfully!');
    if (onBack) onBack();
  };

  // Interpolate animated progress bar width
  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Atmospheric Cloud & Sky Header Background with White Gradient Fade */}
      <View
        style={[
          styles.backgroundContainer,
          { height: Math.max(180, 140 + insets.top) },
        ]}
        pointerEvents="none"
      >
        <Image
          source={require('../../assets/Dreamy Blue Sky Gradient.png')}
          style={styles.backgroundImage}
          resizeMode="cover"
        />
        <LinearGradient
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          colors={[
            'rgba(255, 255, 255, 0.0)',
            'rgba(255, 255, 255, 0.35)',
            'rgba(255, 255, 255, 0.85)',
            '#ffffff',
          ]}
          locations={[0.0, 0.35, 0.75, 1.0]}
          style={styles.backgroundFade}
        />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Header Bar (Shown on Steps 1 to 4) */}
        {currentStep !== 'success' && (
          <View
            style={[
              styles.topBar,
              { paddingHorizontal: isSmallScreen ? 14 : 20 },
            ]}
          >
            <View style={styles.topBarLeft}>
              <BackButton onPress={handleBack} size={isSmallScreen ? 34 : 36} />
              <Text
                style={[
                  styles.headerTitle,
                  isSmallScreen && { fontSize: 18 },
                ]}
                numberOfLines={1}
              >
                {headerText}
              </Text>
            </View>
            <NotificationButton
              onPress={() => alert('No new notifications')}
              size={isSmallScreen ? 34 : 36}
            />
          </View>
        )}

        {/* Step Progress Bar & Dots (Shown on Steps 1 to 4) */}
        {currentStep !== 'success' && (
          <View
            style={[
              styles.progressRowContainer,
              { paddingHorizontal: isSmallScreen ? 14 : 20 },
            ]}
          >
            <View style={styles.responsiveWrapper}>
              <View style={styles.progressRow}>
                {/* Visual Animated Progress Bar Track + Dots */}
                <View style={styles.progressTrackWrapper}>
                  <View style={styles.progressBarTrack}>
                    <Animated.View
                      style={[
                        styles.progressBarFill,
                        { width: progressWidth },
                      ]}
                    />
                  </View>
                  {/* Subtle dots next to the progress track */}
                  <View style={styles.remainingDotsRow}>
                    <View style={styles.dotInactive} />
                    <View style={styles.dotInactive} />
                  </View>
                </View>

                {/* Step Pill Badge on Right */}
                <View style={styles.stepBadge}>
                  <Text style={styles.stepBadgeText}>
                    STEP {currentStep} OF {actualTotalSteps}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Scrollable Content for Each Step with Keyboard Avoidance */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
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
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.responsiveWrapper}>
            <Animated.View
              style={[
                styles.animatedStepContainer,
                {
                  opacity: fadeAnim,
                  transform: [
                    { translateX: slideAnim },
                    { scale: scaleAnim },
                  ],
                },
              ]}
            >
              {/* ======================================================== */}
              {/* STEP 1: Course Basics                                   */}
              {/* ======================================================== */}
              {currentStep === 1 && (
                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>Course basics</Text>
                  <Text style={styles.stepSubtitle}>
                    Tell students what this course covers.
                  </Text>

                  {/* Field 1: Course title */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Course title</Text>
                    <TextInput
                      style={styles.inputBox}
                      value={courseTitle}
                      onChangeText={setCourseTitle}
                      placeholder="e.g. Algebra Essentials"
                      placeholderTextColor="#94a3b8"
                    />
                  </View>

                  {/* Field 2: Subject */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Subject · Choose one</Text>
                    <TouchableOpacity
                      style={styles.selectBox}
                      activeOpacity={0.75}
                      onPress={() =>
                        setPickerConfig({
                          title: 'Select Subject',
                          options: ['Mathematics', 'Science', 'English', 'Social Studies'],
                          onSelect: setSubject,
                        })
                      }
                    >
                      <Text style={styles.selectText}>{subject}</Text>
                      <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M6 9l6 6 6-6"
                          stroke="#0f172a"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </TouchableOpacity>
                  </View>

                  {/* Field 3: Class */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Class</Text>
                    <TouchableOpacity
                      style={styles.selectBox}
                      activeOpacity={0.75}
                      onPress={() =>
                        setPickerConfig({
                          title: 'Select Class',
                          options: [
                            'Class 8',
                            'Class 9',
                            'Class 10',
                            'Class 11',
                            'Class 12',
                          ],
                          onSelect: setTargetClass,
                        })
                      }
                    >
                      <Text style={styles.selectText}>{targetClass}</Text>
                      <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M6 9l6 6 6-6"
                          stroke="#0f172a"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </TouchableOpacity>
                  </View>

                  {/* Field 4: Board */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Board</Text>
                    <TouchableOpacity
                      style={styles.selectBox}
                      activeOpacity={0.75}
                      onPress={() =>
                        setPickerConfig({
                          title: 'Select Board',
                          options: ['CBSE', 'ICSE', 'State Board', 'IB'],
                          onSelect: setBoard,
                        })
                      }
                    >
                      <Text style={styles.selectText}>{board}</Text>
                      <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M6 9l6 6 6-6"
                          stroke="#0f172a"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </TouchableOpacity>
                  </View>

                  {/* Field 5: Teaching Language */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Teaching language</Text>
                    <TouchableOpacity
                      style={styles.selectBox}
                      activeOpacity={0.75}
                      onPress={() =>
                        setPickerConfig({
                          title: 'Select Language',
                          options: ['English', 'Hindi', 'Hinglish', 'Regional'],
                          onSelect: setTeachingLanguage,
                        })
                      }
                    >
                      <Text style={styles.selectText}>{teachingLanguage}</Text>
                      <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M6 9l6 6 6-6"
                          stroke="#0f172a"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </TouchableOpacity>
                  </View>

                  {/* Field 6: Course format */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Course format</Text>
                    <View style={styles.formatSegmentContainer}>
                      {/* Option 1: Recorded Video */}
                      <TouchableOpacity
                        style={[
                          styles.formatSegment,
                          courseFormat === 'video' && styles.formatSegmentActive,
                        ]}
                        onPress={() => setCourseFormat('video')}
                        activeOpacity={0.75}
                      >
                        <Svg width={16} height={16} viewBox="0 0 24 24" fill={courseFormat === 'video' ? '#059669' : '#64748b'}>
                          <Path d="M8 5v14l11-7z" />
                        </Svg>
                        <Text
                          style={[
                            styles.formatSegmentText,
                            courseFormat === 'video' && styles.formatSegmentTextActive,
                          ]}
                        >
                          Recorded video
                        </Text>
                      </TouchableOpacity>

                      {/* Option 2: Notes */}
                      <TouchableOpacity
                        style={[
                          styles.formatSegment,
                          courseFormat === 'notes' && styles.formatSegmentActive,
                        ]}
                        onPress={() => setCourseFormat('notes')}
                        activeOpacity={0.75}
                      >
                        <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                          <Path
                            d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM9 7h6M9 11h6M9 15h4"
                            stroke={courseFormat === 'notes' ? '#059669' : '#64748b'}
                            strokeWidth={2}
                            strokeLinecap="round"
                          />
                        </Svg>
                        <Text
                          style={[
                            styles.formatSegmentText,
                            courseFormat === 'notes' && styles.formatSegmentTextActive,
                          ]}
                        >
                          Notes
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              )}

              {/* ======================================================== */}
              {/* STEP 2: Course Content                                  */}
              {/* ======================================================== */}
              {currentStep === 2 && (
                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>Course content</Text>
                  <Text style={styles.stepSubtitle}>
                    Help students know what to expect.
                  </Text>

                  {/* Course Banner Card */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Course banner</Text>
                    <View style={styles.bannerPickerCard}>
                      <View style={styles.bannerThumbWrapper}>
                        <BannerThumbnailSvg />
                      </View>
                      <View style={styles.bannerPickerInfo}>
                        <Text style={styles.bannerPickerTitle}>
                          Add a course banner
                        </Text>
                        <Text style={styles.bannerPickerSubtitle}>
                          Choose a photo from your phone
                        </Text>
                        <TouchableOpacity
                          style={styles.changePhotoBtn}
                          activeOpacity={0.7}
                          onPress={() => alert('Select banner photo from library')}
                        >
                          <Text style={styles.changePhotoText}>Change photo</Text>
                          <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                            <Path
                              d="M7 17L17 7M17 7H7M17 7V17"
                              stroke="#059669"
                              strokeWidth={2.4}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </Svg>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>

                  {/* What will students learn? */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>What will students learn?</Text>
                    <TextInput
                      style={[styles.inputBox, styles.textAreaBox]}
                      value={learnGoal}
                      onChangeText={setLearnGoal}
                      placeholder="Describe key learning outcomes..."
                      placeholderTextColor="#94a3b8"
                      multiline
                      numberOfLines={4}
                    />
                  </View>

                  {/* Total course duration */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Total course duration</Text>
                    <TextInput
                      style={styles.inputBox}
                      value={duration}
                      onChangeText={setDuration}
                      placeholder="e.g. 120 hours"
                      placeholderTextColor="#94a3b8"
                    />
                    <Text style={styles.fieldHelperNote}>
                      Students will see this on your course page.
                    </Text>
                  </View>
                </View>
              )}

              {/* ======================================================== */}
              {/* STEP 3: Modules & Lessons                               */}
              {/* ======================================================== */}
              {currentStep === 3 && (
                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>Modules & lessons</Text>
                  <Text style={styles.stepSubtitle}>
                    Organize the course to suit your board.
                  </Text>

                  {/* Module 01 Card */}
                  <View style={styles.moduleCard}>
                    <View style={styles.moduleCardHeader}>
                      <View>
                        <Text style={styles.moduleTag}>MODULE 01</Text>
                        <Text style={styles.moduleTitle}>
                          Foundations of algebra
                        </Text>
                      </View>
                      <TouchableOpacity
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                        onPress={() => alert('Edit module')}
                      >
                        <Text style={styles.editModuleLink}>Edit module ›</Text>
                      </TouchableOpacity>
                    </View>

                    <View style={styles.moduleDivider} />

                    {/* Lessons list */}
                    <View style={styles.lessonsList}>
                      {modules[0].lessons.map((lesson, idx) => (
                        <View key={idx} style={styles.lessonItemRow}>
                          <Text style={styles.lessonItemText}>{lesson}</Text>
                        </View>
                      ))}
                    </View>

                    {/* Add lesson button */}
                    <TouchableOpacity
                      style={styles.addLessonBtn}
                      activeOpacity={0.7}
                      onPress={() => alert('Add lesson to Module 01')}
                    >
                      <Text style={styles.addLessonText}>+ Add lesson</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Module 02 Card */}
                  <TouchableOpacity
                    style={styles.moduleCollapsedCard}
                    activeOpacity={0.75}
                    onPress={() => alert('Expand Module 02')}
                  >
                    <View>
                      <Text style={styles.moduleTag}>MODULE 02</Text>
                      <Text style={styles.moduleCollapsedTitle}>
                        Linear equations · 4 lessons
                      </Text>
                    </View>
                    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M9 18l6-6-6-6"
                        stroke="#475569"
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </TouchableOpacity>

                  {/* Add Module Action Button */}
                  <TouchableOpacity
                    style={styles.addModuleBtn}
                    activeOpacity={0.75}
                    onPress={() => alert('Add new module')}
                  >
                    <Text style={styles.addModuleText}>+ Add module</Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* ======================================================== */}
              {/* STEP 4: Price & Access                                  */}
              {/* ======================================================== */}
              {currentStep === 4 && (
                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>Price & access</Text>
                  <Text style={styles.stepSubtitle}>
                    Choose the price and how long access lasts.
                  </Text>

                  {/* Course price field */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Course price</Text>
                    <View style={styles.priceInputWrapper}>
                      <Text style={styles.currencyPrefix}>₹</Text>
                      <TextInput
                        style={styles.priceInput}
                        value={price}
                        onChangeText={setPrice}
                        keyboardType="numeric"
                        placeholder="799"
                        placeholderTextColor="#94a3b8"
                      />
                    </View>
                  </View>

                  {/* Access duration options */}
                  <View style={styles.fieldGroup}>
                    <Text style={styles.fieldLabel}>Access duration</Text>
                    <View style={styles.durationGrid}>
                      {['3 months', '6 months', '12 months', '2 years'].map(
                        (dur) => {
                          const isSelected = accessDuration === dur;
                          return (
                            <TouchableOpacity
                              key={dur}
                              style={[
                                styles.durationPill,
                                isSelected && styles.durationPillSelected,
                              ]}
                              onPress={() => setAccessDuration(dur)}
                              activeOpacity={0.75}
                            >
                              <Text
                                style={[
                                  styles.durationPillText,
                                  isSelected && styles.durationPillTextSelected,
                                ]}
                              >
                                {dur}
                              </Text>
                            </TouchableOpacity>
                          );
                        }
                      )}
                    </View>
                  </View>

                  {/* Ready to share preview card */}
                  <View style={styles.readyCard}>
                    <Text style={styles.readyTitle}>Ready to share?</Text>
                    <Text style={styles.readyCourseName}>{courseTitle}</Text>
                    <Text style={styles.readySubtitle}>
                      Recorded video · {board} · {targetClass}
                    </Text>
                    <Text style={styles.readyPriceHighlight}>
                      ₹{price} · {accessDuration} access
                    </Text>
                  </View>

                  <Text style={styles.walletExampleNote}>
                    Example wallet: 100 – 59 = 41 coins remaining
                  </Text>
                </View>
              )}

              {/* ======================================================== */}
              {/* SUCCESS SCREEN: Course is live!                          */}
              {/* ======================================================== */}
              {currentStep === 'success' && (
                <View style={styles.successContent}>
                  {/* 3D Glowing Cube & Hologram with Animated Hover & Scale */}
                  <CourseLiveIllustration
                    hoverAnim={hoverAnim}
                    scaleAnim={successScale}
                  />

                  <Text style={styles.liveTitle}>Course is live!</Text>
                  <Text style={styles.liveSubtitle}>
                    {courseTitle} is now available to students.
                  </Text>

                  {/* Wallet Balance Card matching CoinsSpentScreen */}
                  <View style={styles.walletCard}>
                    <View style={styles.walletHeaderRow}>
                      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                        <Circle cx="12" cy="12" r="10" fill="#f59e0b" />
                        <Circle cx="12" cy="12" r="7.5" fill="#fbbf24" stroke="#d97706" strokeWidth={1} />
                      </Svg>
                      <Text style={styles.walletCardTitle}>Wallet balance</Text>
                    </View>

                    <View style={styles.walletStatsRow}>
                      <View style={styles.walletCol}>
                        <Text style={styles.walletColLabel}>Before</Text>
                        <Text style={styles.walletColValue}>100</Text>
                      </View>
                      <View style={styles.walletCol}>
                        <Text style={styles.walletColLabel}>Spent</Text>
                        <Text style={styles.walletColValue}>-59</Text>
                      </View>
                      <View style={styles.walletCol}>
                        <Text style={styles.walletColLabel}>Remaining</Text>
                        <Text style={[styles.walletColValue, styles.walletRemainingValue]}>
                          41
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              )}
            </Animated.View>
          </View>
        </ScrollView>
        </KeyboardAvoidingView>

        {/* Bottom Action Floating Bar */}
        <View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 14) },
          ]}
        >
          <View style={styles.responsiveWrapper}>
            {/* Steps 1, 2, 3: Standard Continue Button */}
            {(currentStep === 1 || currentStep === 2 || currentStep === 3) && (
              <ContinueButton title="Continue" onPress={handleContinue} />
            )}

            {/* Step 4: Dual Action Buttons (Save as draft | Publish live) */}
            {currentStep === 4 && (
              <View style={styles.dualButtonsRow}>
                <TouchableOpacity
                  style={styles.draftButtonOuter}
                  activeOpacity={0.8}
                  onPress={handleSaveDraft}
                >
                  <View style={styles.draftButtonInner}>
                    <Text style={styles.draftButtonText}>Save as draft</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.publishButtonOuter}
                  activeOpacity={0.85}
                  onPress={handlePublishLive}
                >
                  <View style={styles.publishButtonInner}>
                    <Text style={styles.publishButtonText}>Publish live 59</Text>
                    <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                      <Circle cx="12" cy="12" r="10" fill="#f59e0b" />
                      <Circle cx="12" cy="12" r="7.5" fill="#fbbf24" stroke="#d97706" strokeWidth={1} />
                    </Svg>
                  </View>
                </TouchableOpacity>
              </View>
            )}

            {/* Success Step: View Course Button */}
            {currentStep === 'success' && (
              <ContinueButton
                title="View course"
                hasArrow={true}
                onPress={() => {
                  if (onViewCourse) onViewCourse();
                  else if (onBack) onBack();
                }}
              />
            )}
          </View>
        </View>
      </SafeAreaView>

      {/* Dropdown Options Bottom Sheet Modal */}
      {pickerConfig && (
        <Modal
          transparent
          animationType="fade"
          visible={!!pickerConfig}
          onRequestClose={() => setPickerConfig(null)}
        >
          <Pressable
            style={styles.modalBackdrop}
            onPress={() => setPickerConfig(null)}
          >
            <View style={styles.modalSheet}>
              <Text style={styles.modalSheetTitle}>{pickerConfig.title}</Text>
              {pickerConfig.options.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.modalOptionItem}
                  onPress={() => {
                    pickerConfig.onSelect(option);
                    setPickerConfig(null);
                  }}
                >
                  <Text style={styles.modalOptionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Pressable>
        </Modal>
      )}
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
    paddingTop: Platform.OS === 'android' ? 12 : 6,
    paddingBottom: 10,
    backgroundColor: 'transparent',
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0d281e',
    letterSpacing: -0.3,
  },
  progressRowContainer: {
    paddingVertical: 10,
    backgroundColor: 'transparent',
  },
  responsiveWrapper: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
  animatedStepContainer: {
    width: '100%',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressTrackWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  progressBarTrack: {
    flex: 1,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#e5e7eb',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#00a86b',
    borderRadius: 4,
  },
  remainingDotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginLeft: 9,
  },
  dotInactive: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#e5e7eb',
  },
  stepBadge: {
    backgroundColor: '#dcfce7',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4.5,
  },
  stepBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#059669',
    letterSpacing: 0.4,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 10,
  },
  stepContent: {
    width: '100%',
  },
  stepTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.4,
    marginBottom: 4,
  },
  stepSubtitle: {
    fontSize: 13.5,
    color: '#64748b',
    marginBottom: 20,
  },
  fieldGroup: {
    marginBottom: 18,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
  },
  inputBox: {
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0f172a',
  },
  textAreaBox: {
    minHeight: 86,
    textAlignVertical: 'top',
  },
  fieldHelperNote: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 6,
  },
  selectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  selectText: {
    fontSize: 15,
    color: '#0f172a',
    fontWeight: '500',
  },
  formatSegmentContainer: {
    flexDirection: 'row',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 4,
    gap: 6,
  },
  formatSegment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    borderRadius: 8,
  },
  formatSegmentActive: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
  },
  formatSegmentText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#64748b',
  },
  formatSegmentTextActive: {
    color: '#059669',
    fontWeight: '700',
  },
  bannerPickerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#dcfce7',
    borderRadius: 16,
    padding: 12,
    gap: 14,
  },
  bannerThumbWrapper: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  bannerPickerInfo: {
    flex: 1,
  },
  bannerPickerTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 2,
  },
  bannerPickerSubtitle: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 8,
  },
  changePhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  changePhotoText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#059669',
  },
  moduleCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  moduleCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  moduleTag: {
    fontSize: 11,
    fontWeight: '800',
    color: '#059669',
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  editModuleLink: {
    fontSize: 13,
    fontWeight: '700',
    color: '#059669',
  },
  moduleDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 14,
  },
  lessonsList: {
    gap: 12,
    marginBottom: 16,
  },
  lessonItemRow: {
    paddingVertical: 2,
  },
  lessonItemText: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '500',
  },
  addLessonBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  addLessonText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#059669',
  },
  moduleCollapsedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  moduleCollapsedTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  addModuleBtn: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1.2,
    borderColor: '#bbf7d0',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  addModuleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#059669',
  },
  priceInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 14,
  },
  currencyPrefix: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginRight: 6,
  },
  priceInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    paddingVertical: 12,
  },
  durationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  durationPill: {
    width: '48%',
    backgroundColor: '#f8fafc',
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationPillSelected: {
    backgroundColor: '#ecfdf5',
    borderColor: '#059669',
  },
  durationPillText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#475569',
  },
  durationPillTextSelected: {
    color: '#059669',
    fontWeight: '700',
  },
  readyCard: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#dcfce7',
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    marginBottom: 8,
  },
  readyTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  readyCourseName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 2,
  },
  readySubtitle: {
    fontSize: 12.5,
    color: '#64748b',
    marginBottom: 8,
  },
  readyPriceHighlight: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#059669',
  },
  walletExampleNote: {
    fontSize: 11.5,
    color: '#64748b',
    paddingHorizontal: 2,
    marginBottom: 20,
  },
  successContent: {
    alignItems: 'center',
    paddingTop: 10,
  },
  liveIllustrationContainer: {
    width: 240,
    height: 190,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
    position: 'relative',
  },
  platformSvg: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  floatingCubeWrap: {
    position: 'absolute',
    top: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.4,
    marginBottom: 6,
    textAlign: 'center',
  },
  liveSubtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    maxWidth: 280,
    marginBottom: 28,
  },
  walletCard: {
    width: '100%',
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#dcfce7',
    borderRadius: 16,
    padding: 16,
  },
  walletHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  walletCardTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0f172a',
  },
  walletStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  walletCol: {
    flex: 1,
  },
  walletColLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },
  walletColValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  walletRemainingValue: {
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
    paddingHorizontal: 20,
  },
  dualButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  draftButtonOuter: {
    flex: 1,
    backgroundColor: '#10131a',
    borderRadius: 16,
    paddingHorizontal: 2,
    paddingTop: 2,
    paddingBottom: 6,
  },
  draftButtonInner: {
    backgroundColor: '#ffffff',
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    borderRadius: 13,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  draftButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  publishButtonOuter: {
    flex: 1.2,
    backgroundColor: '#10131a',
    borderRadius: 16,
    paddingHorizontal: 2,
    paddingTop: 2,
    paddingBottom: 6,
  },
  publishButtonInner: {
    backgroundColor: '#0a9863',
    borderRadius: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  publishButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#ffffff',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 36,
  },
  modalSheetTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalOptionItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalOptionText: {
    fontSize: 15.5,
    fontWeight: '600',
    color: '#1e293b',
    textAlign: 'center',
  },
});
