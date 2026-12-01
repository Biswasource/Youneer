import React, { useRef } from 'react';
import { StyleSheet, Animated, TouchableWithoutFeedback, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path } from 'react-native-svg';

/**
 * Glassy circular Notification Bell Button.
 * Same size, rim, fill and icon scale as BackButton.
 */
const REF = 262;
const DEFAULT_SIZE = 32;   // same as BackButton
const ICON_SCALE = 0.52;   // same as BackButton

// Optical centring (in icon units of 24). 0 = pure geometric centre.
const OPTICAL_Y = 1;

export default function NotificationButton({
  onPress,
  size = DEFAULT_SIZE,
  hasUnread = false,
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

  const iconSize = size * ICON_SCALE;
  const iconOffset = (size - iconSize) / 2;

  const dot = Math.max(5, Math.round(size * 0.19));
  const dotInset = Math.round(size * 0.15);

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
        <View style={[styles.circle, { borderRadius: size / 2 }]}>
          <LinearGradient
            colors={['#dbe4ea', '#e9f1f6', '#f6fafe']}
            locations={[0, 0.5, 1]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={StyleSheet.absoluteFill}
          />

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

          {/* Bell placed at the exact middle of the circle */}
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              left: iconOffset,
              top: iconOffset,
              width: iconSize,
              height: iconSize,
            }}
          >
            <Svg
              width={iconSize}
              height={iconSize}
              viewBox={`0 ${-OPTICAL_Y} 24 24`}
              fill="none"
            >
              <Path
                d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"
                stroke="#16191d"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Path
                d="M13.73 21a2 2 0 01-3.46 0"
                stroke="#16191d"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>

          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              styles.rim,
              { borderRadius: size / 2, borderWidth: border },
            ]}
          />

          {hasUnread && (
            <View
              pointerEvents="none"
              style={[
                styles.unreadDot,
                {
                  top: dotInset,
                  right: dotInset,
                  width: dot,
                  height: dot,
                  borderRadius: dot / 2,
                },
              ]}
            />
          )}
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
    borderColor: '#93a7b2',
  },
  unreadDot: {
    position: 'absolute',
    backgroundColor: '#ef4444',
  },
});