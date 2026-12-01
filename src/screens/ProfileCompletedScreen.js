import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Animated,
  PanResponder,
  Platform,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import BackButton from '../components/BackButton';
import ProgressBar from '../components/ProgressBar';
import ContinueButton from '../components/ContinueButton';

const MENTORS = [
  {
    id: 'm1',
    name: 'Elise Perry',
    bio: 'Harvard math, Stanford PhD, International Math Olympiad two-time medalist',
    uri: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500',
    fallback: require('../../assets/girl.png'),
    bgTint: '#ebe3d5',
  },
  {
    id: 'm2',
    name: 'Dr. Marcus Vance',
    bio: 'MIT Physics PhD, 12+ years Olympiad mentoring & adaptive learning',
    uri: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500',
    fallback: require('../../assets/teacher.png'),
    bgTint: '#dce6ec',
  },
  {
    id: 'm3',
    name: 'Prof. Ananya Rao',
    bio: 'Oxford Education Fellow, Cognitive Science & Curriculum Architect',
    uri: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=500',
    fallback: require('../../assets/avatar_teacher_hd.png'),
    bgTint: '#e3e8e0',
  },
];

export default function ProfileCompletedScreen({
  userProfile = {},
  onBack,
  onContinue,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const isSmallScreen = windowWidth < 360 || windowHeight < 680;

  const [activeIndex, setActiveIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState({});
  const slideAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const prevIndex = (activeIndex - 1 + MENTORS.length) % MENTORS.length;
  const nextIndex = (activeIndex + 1) % MENTORS.length;

  const cycleMentor = (direction) => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: direction * -26,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.94,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setActiveIndex((prev) => (prev + direction + MENTORS.length) % MENTORS.length);
      slideAnim.setValue(direction * 26);
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 0,
          friction: 7,
          tension: 85,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 7,
          tension: 85,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderRelease: (_, g) => {
        if (g.dx < -22 || g.vx < -0.3) cycleMentor(1);
        else if (g.dx > 22 || g.vx > 0.3) cycleMentor(-1);
      },
    })
  ).current;

  const centerCardWidth = Math.min(208, Math.round(windowWidth * 0.56));
  const centerCardHeight = isSmallScreen ? 236 : 278;
  const sideCardWidth = Math.round(centerCardWidth * 0.72);
  const sideCardHeight = Math.round(centerCardHeight * 0.78);
  const sideInset = Math.max(
    4,
    Math.round((windowWidth - 48 - centerCardWidth) / 2 - sideCardWidth * 0.46)
  );

  const getMentorSource = (mentor) =>
    imageErrors[mentor.id] ? mentor.fallback : { uri: mentor.uri };

  const activeMentor = MENTORS[activeIndex];
  const leftMentor = MENTORS[prevIndex];
  const rightMentor = MENTORS[nextIndex];

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Atmospheric Cloud & Sky Header Background */}
      <View
        style={[
          styles.skyBgWrap,
          { height: Math.max(150, 115 + insets.top) },
        ]}
        pointerEvents="none"
      >
        <Image
          source={require('../../assets/Dreamy Blue Sky Gradient.png')}
          style={styles.skyBgImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.55)', '#ffffff']}
          locations={[0, 0.55, 1]}
          style={StyleSheet.absoluteFill}
        />
      </View>

      {/* Faint Orb Watermark in Bottom Right */}
      <Image
        source={require('../../assets/Logo.png')}
        style={styles.watermarkOrb}
        resizeMode="contain"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Bar: Back Button + All-Green 3-Step Completed Progress Bar */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={32} />
          <ProgressBar step={4} totalSteps={3} style={styles.progressContainer} />
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.mainBody}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Centered Completion Headings */}
          <View style={styles.headingBlock}>
            <Text style={[styles.title, isSmallScreen && { fontSize: 18 }]}>
              Your Profile has Been Completed
            </Text>
            <Text style={styles.subtitle}>
              Built by the best minds in education
            </Text>
          </View>

          {/* 3-Card Layered Mentor Carousel */}
          <View style={styles.carouselStage} {...panResponder.panHandlers}>
            {/* Left Peeking Card */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => cycleMentor(-1)}
              style={[
                styles.sideCard,
                {
                  left: sideInset,
                  width: sideCardWidth,
                  height: sideCardHeight,
                  backgroundColor: leftMentor.bgTint,
                },
              ]}
            >
              <Image
                source={getMentorSource(leftMentor)}
                onError={() =>
                  setImageErrors((prev) => ({ ...prev, [leftMentor.id]: true }))
                }
                style={styles.cardImage}
                resizeMode="cover"
              />
              <View style={styles.sideCardDimOverlay} />
            </TouchableOpacity>

            {/* Right Peeking Card */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => cycleMentor(1)}
              style={[
                styles.sideCard,
                {
                  right: sideInset,
                  width: sideCardWidth,
                  height: sideCardHeight,
                  backgroundColor: rightMentor.bgTint,
                },
              ]}
            >
              <Image
                source={getMentorSource(rightMentor)}
                onError={() =>
                  setImageErrors((prev) => ({ ...prev, [rightMentor.id]: true }))
                }
                style={styles.cardImage}
                resizeMode="cover"
              />
              <View style={styles.sideCardDimOverlay} />
            </TouchableOpacity>

            {/* Center Featured Mentor Card */}
            <Animated.View
              style={[
                styles.centerCard,
                {
                  width: centerCardWidth,
                  height: centerCardHeight,
                  backgroundColor: activeMentor.bgTint,
                  transform: [{ translateX: slideAnim }, { scale: scaleAnim }],
                },
              ]}
            >
              <Image
                source={getMentorSource(activeMentor)}
                onError={() =>
                  setImageErrors((prev) => ({ ...prev, [activeMentor.id]: true }))
                }
                style={styles.cardImage}
                resizeMode="cover"
              />
              <LinearGradient
                colors={[
                  'transparent',
                  'rgba(225, 215, 200, 0.38)',
                  'rgba(24, 24, 27, 0.82)',
                ]}
                locations={[0.38, 0.62, 1.0]}
                style={styles.centerOverlay}
              >
                <Text style={styles.mentorName}>{activeMentor.name}</Text>
                <Text style={styles.mentorBio} numberOfLines={3}>
                  {activeMentor.bio}
                </Text>
              </LinearGradient>
            </Animated.View>
          </View>

          {/* Bottom Message Section */}
          <View style={styles.footerCopy}>
            <Text style={[styles.footerHeading, isSmallScreen && { fontSize: 18 }]}>
              Find out what we think about{'\n'}you 🔮
            </Text>
            <Text style={styles.footerSubtext}>
              Get set to embark on your journey! You’re all set and ready to take off.
            </Text>
          </View>
        </ScrollView>

        {/* Bottom Fixed Continue Button */}
        <View
          style={[
            styles.bottomContainer,
            { paddingBottom: Math.max(insets.bottom, 22) },
          ]}
        >
          <ContinueButton
            title="Continue"
            hasArrow={true}
            onPress={() => (onContinue ? onContinue() : onBack && onBack())}
          />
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
  skyBgWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
  skyBgImage: {
    width: '100%',
    height: '100%',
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
  mainBody: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 28,
  },
  headingBlock: {
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  title: {
    fontSize: 21,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    letterSpacing: -0.35,
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: '#3f3f46',
    textAlign: 'center',
  },
  carouselStage: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginTop: 18,
    marginBottom: 16,
  },
  sideCard: {
    position: 'absolute',
    borderRadius: 12,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.14,
        shadowRadius: 10,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  sideCardDimOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.12)',
  },
  centerCard: {
    borderRadius: 16,
    overflow: 'hidden',
    zIndex: 5,
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.22,
        shadowRadius: 18,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  centerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 52,
    alignItems: 'center',
  },
  mentorName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 4,
  },
  mentorBio: {
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.94)',
    textAlign: 'center',
  },
  footerCopy: {
    paddingHorizontal: 2,
    marginTop: 8,
  },
  footerHeading: {
    fontSize: 22,
    lineHeight: 29,
    fontWeight: '700',
    color: '#18181b',
    letterSpacing: -0.35,
    marginBottom: 10,
  },
  footerSubtext: {
    fontSize: 14.5,
    lineHeight: 21,
    fontWeight: '400',
    color: '#52525b',
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    backgroundColor: 'transparent',
  },
});

