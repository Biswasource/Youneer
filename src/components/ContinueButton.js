import React, { useRef } from 'react';
import {
  StyleSheet,
  Text,
  Animated,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path } from 'react-native-svg';

const DIMENSIONS = {
  trayRadius: 16,
  traySide: 3,
  trayTop: 2,
  trayBottom: 8,
  bevelRadius: 14,
  bevelLip: 6,
  faceHeight: 42,
  faceRadius: 13,
  press: 4,
};

const COLORS = {
  trayBg: '#10131a',
  trayBorder: '#232a37',
  bevel: '#07805a',
  faceTop: '#0a9863',
  faceBottom: '#10b67b',
  rim: 'rgba(255, 255, 255, 0.30)',
  text: '#ffffff',
};

export default function ContinueButton({
  title = 'Continue',
  onPress,
  disabled = false,
  hasArrow = title.toLowerCase().includes('continue'),
  showOuterTray = true,
  style,
}) {
  const pressAnim = useRef(new Animated.Value(0)).current;

  const animateTo = (toValue, duration) => {
    if (disabled) return;
    Animated.timing(pressAnim, {
      toValue,
      duration,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableWithoutFeedback
      onPressIn={() => animateTo(DIMENSIONS.press, 75)}
      onPressOut={() => animateTo(0, 110)}
      onPress={onPress}
      disabled={disabled}
    >
      <View
        style={[
          styles.tray,
          disabled && styles.trayDisabled,
          !showOuterTray && styles.trayHidden,
          style,
        ]}
      >
        <View style={[styles.bevel, disabled && styles.bevelDisabled]}>
          <Animated.View
            style={[
              styles.faceClip,
              { transform: [{ translateY: pressAnim }] },
            ]}
          >
            <LinearGradient
              colors={
                disabled
                  ? ['#9ca3af', '#6b7280']
                  : [COLORS.faceTop, COLORS.faceBottom]
              }
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={styles.face}
            >
              <View style={[styles.rim, disabled && styles.rimDisabled]} />

              <Text
                style={styles.label}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.82}
              >
                {title}
              </Text>

              {hasArrow && (
                <Svg width={17} height={17} viewBox="0 0 24 24" fill="none">
                  <Circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke={COLORS.text}
                    strokeWidth={2}
                  />
                  <Path
                    d="M8.5 12h7M12.5 8.5l3.5 3.5-3.5 3.5"
                    stroke={COLORS.text}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              )}
            </LinearGradient>
          </Animated.View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const D = DIMENSIONS;

const styles = StyleSheet.create({
  tray: {
    width: '100%',
    backgroundColor: COLORS.trayBg,
    borderWidth: 1,
    borderColor: COLORS.trayBorder,
    borderRadius: D.trayRadius,
    paddingHorizontal: D.traySide,
    paddingTop: D.trayTop,
    paddingBottom: D.trayBottom,
  },
  trayHidden: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    paddingHorizontal: 0,
    paddingTop: 0,
    paddingBottom: 0,
  },
  trayDisabled: {
    backgroundColor: '#1e293b',
    borderColor: '#334155',
  },
  bevel: {
    width: '100%',
    backgroundColor: COLORS.bevel,
    borderRadius: D.bevelRadius,
    paddingBottom: D.bevelLip,
  },
  bevelDisabled: {
    backgroundColor: '#475569',
  },
  faceClip: {
    borderRadius: D.faceRadius,
    overflow: 'hidden',
  },
  face: {
    minHeight: D.faceHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  rim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1.5,
    backgroundColor: COLORS.rim,
  },
  rimDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  label: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.2,
    includeFontPadding: false,
  },
});