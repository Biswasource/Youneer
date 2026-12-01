import React, { useRef } from 'react';
import { StyleSheet, Animated, TouchableWithoutFeedback, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';


const REF = 262;

// Chevron geometry in REF units. The bounding box (incl. stroke) is centred at (131, 131).
// If it still looks slightly off to your eye, tweak NUDGE_X / NUDGE_Y (REF units;
// positive = right / down). Try 4 to 8 for X.
const NUDGE_X = 0;
const NUDGE_Y = 0;

export default function BackButton({
  onPress,
  size = 32,
  disabled = false,
  style,
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const k = size / REF;

  const animateTo = (toValue, duration) => {
    if (disabled) return;
    Animated.timing(scale, {
      toValue,
      duration,
      useNativeDriver: true,
    }).start();
  };

  const border = Math.max(1, Math.round(3 * k * 10) / 10);
  const highlight = Math.max(1, Math.round(5 * k * 10) / 10);

  return (
    <TouchableWithoutFeedback
      onPressIn={() => animateTo(0.92, 80)}
      onPressOut={() => animateTo(1, 120)}
      onPress={onPress}
      disabled={disabled}
      hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
    >
      <Animated.View
        style={[
          styles.shadowWrap,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            shadowOffset: { width: 0, height: Math.max(1, Math.round(12 * k)) },
            shadowRadius: Math.max(2, Math.round(18 * k)),
            opacity: disabled ? 0.5 : 1,
            transform: [{ scale }],
          },
          style,
        ]}
      >
        {/* Clipping circle: NO border here, so children get the full size x size box */}
        <View style={[styles.circle, { borderRadius: size / 2 }]}>
          {/* Fill */}
          <LinearGradient
            colors={['#dbe4ea', '#e9f1f6', '#f6fafe']}
            locations={[0, 0.5, 1]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={StyleSheet.absoluteFill}
          />

          {/* Bright inner highlight, inset so it sits just inside the rim */}
          <View
            pointerEvents="none"
            style={[
              styles.innerHighlight,
              {
                top: border,
                left: border,
                right: border,
                bottom: border,
                borderRadius: size / 2 - border,
                borderTopWidth: highlight,
              },
            ]}
          />

          {/* Chevron: full-size SVG, centred on the circle's exact centre */}
          <Svg
            width={size}
            height={size}
            viewBox={`0 0 ${REF} ${REF}`}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          >
            <Path
              d="M156 81 L106 131 L156 181"
              transform={`translate(${NUDGE_X} ${NUDGE_Y})`}
              stroke="#16191d"
              strokeWidth={17}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </Svg>

          {/* Rim drawn last, as an overlay, so it never affects layout */}
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              styles.rim,
              { borderRadius: size / 2, borderWidth: border },
            ]}
          />
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  shadowWrap: {
    backgroundColor: '#e8f0f5',
    shadowColor: '#3d5261',
    shadowOpacity: 0.22,
    elevation: 2.5,
  },
  circle: {
    flex: 1,
    overflow: 'hidden',
  },
  innerHighlight: {
    position: 'absolute',
    borderColor: 'transparent',
    borderTopColor: 'rgba(255, 255, 255, 0.95)',
  },
  rim: {
    borderColor: '#93a7b2', // grey-blue rim
  },
});