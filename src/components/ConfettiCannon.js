import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated, Easing, useWindowDimensions, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const CONFETTI_COLORS = [
  '#F59E0B', // Bright Amber / Gold
  '#FBBF24', // Yellow Gold
  '#10B981', // Emerald Green
  '#059669', // Deep Emerald
  '#34D399', // Mint Green
  '#0284C7', // Vivid Sky Blue
  '#38BDF8', // Light Cyan
  '#F43F5E', // Coral Rose
  '#EC4899', // Bright Pink
  '#8B5CF6', // Purple
  '#FB923C', // Tangerine Orange
  '#EAB308', // Radiant Gold
];

const PARTICLE_COUNT = 65;

// Precompute deterministic random properties for smooth native performance
function createParticles() {
  const particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const isWave2 = i % 2 === 1;
    const isWave3 = i % 3 === 2;
    const baseDelay = isWave3 ? 450 : isWave2 ? 200 : 0;
    const jitterDelay = Math.random() * 150;

    // Angle of explosion: spread upwards and outwards (-160 deg to -20 deg)
    const angleRad = (-160 + Math.random() * 140) * (Math.PI / 180);
    const speed = 180 + Math.random() * 260; // initial burst impulse

    const burstX = Math.cos(angleRad) * speed * 1.1;
    const burstUpY = Math.sin(angleRad) * speed * 0.9; // negative value (upwards)

    const fallDistance = SCREEN_HEIGHT * 0.75 + Math.random() * 100;
    const swayAmp = (Math.random() - 0.5) * 60;

    const rotZ = (Math.random() > 0.5 ? 1 : -1) * (720 + Math.random() * 1080);
    const rotX = (Math.random() > 0.5 ? 1 : -1) * (540 + Math.random() * 720);

    const shapeType = i % 4; // 0: rectangle, 1: square, 2: circle, 3: ribbon
    let width = 9;
    let height = 14;
    let borderRadius = 2;

    if (shapeType === 0) {
      width = 8 + Math.random() * 4;
      height = 12 + Math.random() * 6;
      borderRadius = 2.5;
    } else if (shapeType === 1) {
      width = 8 + Math.random() * 4;
      height = width;
      borderRadius = 2;
    } else if (shapeType === 2) {
      width = 7 + Math.random() * 5;
      height = width;
      borderRadius = width / 2;
    } else {
      width = 5 + Math.random() * 3;
      height = 16 + Math.random() * 8;
      borderRadius = 2;
    }

    particles.push({
      id: i,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      width,
      height,
      borderRadius,
      burstX,
      burstUpY,
      fallDistance,
      swayAmp,
      rotZ,
      rotX,
      delay: baseDelay + jitterDelay,
      duration: 2600 + Math.random() * 800,
    });
  }
  return particles;
}

export default function ConfettiCannon({ active = true }) {
  const particles = useRef(createParticles()).current;
  const animValues = useRef(
    particles.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    if (!active) {
      animValues.forEach((val) => val.setValue(0));
      return;
    }

    const animations = particles.map((p, index) => {
      const animVal = animValues[index];

      const runCycle = () => {
        animVal.setValue(0);
        Animated.sequence([
          Animated.delay(p.delay),
          Animated.timing(animVal, {
            toValue: 1,
            duration: p.duration,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
            useNativeDriver: true,
          }),
        ]).start(({ finished }) => {
          if (finished && active) {
            // Loop with staggered re-burst for continuous festive shower
            animVal.setValue(0);
            Animated.sequence([
              Animated.delay(Math.random() * 400),
              Animated.timing(animVal, {
                toValue: 1,
                duration: p.duration,
                easing: Easing.bezier(0.25, 0.1, 0.25, 1),
                useNativeDriver: true,
              }),
            ]).start(() => {
              if (active) runCycle();
            });
          }
        });
      };

      return { run: runCycle };
    });

    animations.forEach((anim) => anim.run());

    return () => {
      animValues.forEach((val) => val.stopAnimation());
    };
  }, [active]);

  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  if (!active) return null;

  // Origin point of burst (roughly center-top of celebration modal card)
  const originX = windowWidth / 2;
  const originY = windowHeight * 0.38;

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {particles.map((p, index) => {
        const anim = animValues[index];

        // Horizontal trajectory: initial burst outward + flutter sway
        const translateX = anim.interpolate({
          inputRange: [0, 0.2, 0.55, 0.85, 1],
          outputRange: [
            0,
            p.burstX * 0.65,
            p.burstX + p.swayAmp,
            p.burstX - p.swayAmp * 0.7,
            p.burstX + p.swayAmp * 0.4,
          ],
        });

        // Vertical trajectory: shoots upwards first against gravity, then arcs down
        const translateY = anim.interpolate({
          inputRange: [0, 0.22, 1],
          outputRange: [0, p.burstUpY, p.fallDistance],
        });

        // 3D rotations for tumbling paper physics
        const rotateZ = anim.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', `${p.rotZ}deg`],
        });

        const rotateX = anim.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', `${p.rotX}deg`],
        });

        // Opacity: quick flash in, stay solid, then fade out near the bottom
        const opacity = anim.interpolate({
          inputRange: [0, 0.08, 0.82, 1],
          outputRange: [0, 1, 0.95, 0],
        });

        // Scale: burst out pop, then subtle size pulsing
        const scale = anim.interpolate({
          inputRange: [0, 0.15, 0.6, 1],
          outputRange: [0.3, 1.15, 1.0, 0.85],
        });

        return (
          <Animated.View
            key={p.id}
            style={[
              styles.particle,
              {
                left: originX,
                top: originY,
                width: p.width,
                height: p.height,
                borderRadius: p.borderRadius,
                backgroundColor: p.color,
                opacity,
                transform: [
                  { translateX },
                  { translateY },
                  { rotateZ },
                  { rotateX },
                  { scale },
                ],
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  particle: {
    position: 'absolute',
    // Hardware acceleration optimization
    backfaceVisibility: 'hidden',
  },
});
