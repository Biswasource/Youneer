import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  Animated,
  Easing,
  Platform,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SplashScreen({ onContinue }) {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(20)).current;
  const pulseScale = useRef(new Animated.Value(1)).current;

  const logoWidth = Math.min(windowWidth * 0.62, 235);
  const logoHeight = Math.round(logoWidth / (235 / 46));
  const orbSize = Math.min(windowWidth * 0.68, Math.min(windowHeight * 0.32, 255));

  useEffect(() => {

    Animated.parallel([
      Animated.timing(fadeIn, {
        toValue: 1,
        duration: 850,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideUp, {
        toValue: 0,
        duration: 850,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    const breathingAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseScale, {
          toValue: 1.025,
          duration: 2400,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulseScale, {
          toValue: 0.985,
          duration: 2400,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );

    breathingAnimation.start();

    const timer = setTimeout(() => {
      if (onContinue) {
        onContinue();
      }
    }, 2800);

    return () => {
      breathingAnimation.stop();
      clearTimeout(timer);
    };
  }, [fadeIn, slideUp, pulseScale, onContinue]);

  return (
    <TouchableOpacity
      activeOpacity={0.98}
      onPress={onContinue}
      style={styles.touchable}
    >
      <LinearGradient
        colors={[
          '#19b27a',
          '#15a36f',
          '#129667',
          '#0e7d55',
          '#0a6846',
          '#065236',
          '#02422b',
        ]}
        locations={[0.0, 0.15, 0.3, 0.48, 0.65, 0.82, 1.0]}
        style={styles.container}
      >
        <StatusBar style="light" translucent backgroundColor="transparent" />

        <SafeAreaView style={styles.safeArea}>
          {/* Top Section: Logo & Tagline */}
          <View style={[styles.topContainer, { paddingTop: Math.max(16, Math.min(windowHeight * 0.12, 100)) }]}>
            <Animated.View
              style={[
                styles.headerSection,
                {
                  opacity: fadeIn,
                  transform: [{ translateY: slideUp }],
                },
              ]}
            >
              <Image
                source={require('../../assets/mainlogo.png')}
                style={[styles.logo, { width: logoWidth, height: logoHeight }]}
                resizeMode="contain"
              />
              <Text
                style={styles.tagline}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
              >
                A guiding light toward a brighter tomorrow.
              </Text>
            </Animated.View>
          </View>

          {/* Center Section: 3D Glowing Orb */}
          <View style={[styles.orbContainer, { marginBottom: Math.max(16, Math.min(windowHeight * 0.09, 70)) }]}>
            <Animated.Image
              source={require('../../assets/Logo.png')}
              style={[
                styles.orb,
                {
                  width: orbSize,
                  height: orbSize,
                  opacity: fadeIn,
                  transform: [{ scale: pulseScale }],
                },
              ]}
              resizeMode="contain"
            />
          </View>

          <View style={styles.bottomSpacer} />
        </SafeAreaView>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touchable: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  topContainer: {
    width: '100%',
    alignItems: 'center',
  },
  headerSection: {
    alignItems: 'center',
    width: '100%',
  },
  logo: {
    marginBottom: 20,
  },
  tagline: {
    color: '#ffffff',
    fontSize: 15.5,
    lineHeight: 22,
    fontWeight: '400',
    textAlign: 'center',
    letterSpacing: 0.15,
    opacity: 0.96,
  },
  orbContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  orb: {
    shadowColor: '#5effb9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
  },
  bottomSpacer: {
    height: 10,
  },
});

