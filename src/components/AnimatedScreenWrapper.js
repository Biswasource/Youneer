import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  Animated,
  PanResponder,
  Platform,
  useWindowDimensions,
} from 'react-native';

/**
 * AnimatedScreenWrapper
 * Provides fluid push/pop transitions and an interactive left-edge
 * swipe-back gesture on iOS so back navigation behaves consistently
 * across platforms.
 */
export default function AnimatedScreenWrapper({
  children,
  style,
  direction = 'push',
  canGoBack = false,
  onSwipeBack,
}) {
  const { width: windowWidth } = useWindowDimensions();

  const initialTranslateX =
    direction === 'pop'
      ? -Math.round(windowWidth * 0.16)
      : direction === 'push' && Platform.OS === 'ios'
        ? Math.round(windowWidth * 0.24)
        : 0;

  const initialTranslateY =
    direction === 'push' && Platform.OS !== 'ios' ? 18 : 0;

  const fadeAnim = useRef(new Animated.Value(direction === 'fade' ? 0.4 : 0)).current;
  const enterX = useRef(new Animated.Value(initialTranslateX)).current;
  const enterY = useRef(new Animated.Value(initialTranslateY)).current;
  const scaleAnim = useRef(
    new Animated.Value(direction === 'push' && Platform.OS !== 'ios' ? 0.985 : 1)
  ).current;
  const swipeX = useRef(new Animated.Value(0)).current;

  const canGoBackRef = useRef(canGoBack);
  canGoBackRef.current = canGoBack;

  const onSwipeBackRef = useRef(onSwipeBack);
  onSwipeBackRef.current = onSwipeBack;

  const windowWidthRef = useRef(windowWidth);
  windowWidthRef.current = windowWidth;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: direction === 'fade' ? 180 : 220,
        useNativeDriver: true,
      }),
      Animated.spring(enterX, {
        toValue: 0,
        tension: 90,
        friction: 11,
        useNativeDriver: true,
      }),
      Animated.spring(enterY, {
        toValue: 0,
        tension: 90,
        friction: 10,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 90,
        friction: 10,
        useNativeDriver: true,
      }),
    ]).start();
  }, [direction, enterX, enterY, fadeAnim, scaleAnim]);

  const edgePanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponderCapture: (_, gs) => {
        if (Platform.OS !== 'ios' || !canGoBackRef.current || !onSwipeBackRef.current) {
          return false;
        }
        return (
          gs.x0 <= 28 &&
          gs.dx > 14 &&
          Math.abs(gs.dx) > Math.abs(gs.dy) * 1.6
        );
      },
      onMoveShouldSetPanResponder: (_, gs) => {
        if (Platform.OS !== 'ios' || !canGoBackRef.current || !onSwipeBackRef.current) {
          return false;
        }
        return (
          gs.x0 <= 36 &&
          gs.dx > 12 &&
          Math.abs(gs.dx) > Math.abs(gs.dy) * 1.4
        );
      },
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_, gs) => {
        swipeX.setValue(Math.max(0, gs.dx));
      },
      onPanResponderRelease: (_, gs) => {
        const w = windowWidthRef.current || 375;
        const shouldGoBack =
          gs.dx > w * 0.3 || (gs.vx > 0.45 && gs.dx > 28);

        if (shouldGoBack && onSwipeBackRef.current) {
          Animated.timing(swipeX, {
            toValue: w,
            duration: 150,
            useNativeDriver: true,
          }).start(() => {
            const cb = onSwipeBackRef.current;
            if (cb) cb();
            // Reset in case an internal sub-step handled back without unmounting
            swipeX.setValue(0);
          });
        } else {
          Animated.spring(swipeX, {
            toValue: 0,
            tension: 110,
            friction: 12,
            useNativeDriver: true,
          }).start();
        }
      },
      onPanResponderTerminate: () => {
        Animated.spring(swipeX, {
          toValue: 0,
          tension: 110,
          friction: 12,
          useNativeDriver: true,
        }).start();
      },
    })
  ).current;

  const translateX = Animated.add(enterX, swipeX);

  return (
    <Animated.View
      {...(Platform.OS === 'ios' ? edgePanResponder.panHandlers : {})}
      style={[
        styles.wrapper,
        Platform.OS === 'ios' && canGoBack ? styles.iosEdgeShadow : null,
        {
          opacity: fadeAnim,
          transform: [
            { translateX },
            { translateY: enterY },
            { scale: scaleAnim },
          ],
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  iosEdgeShadow: {
    shadowColor: '#000000',
    shadowOffset: { width: -4, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
});
