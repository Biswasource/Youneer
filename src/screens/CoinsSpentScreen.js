import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import ContinueButton from '../components/ContinueButton';

export default function CoinsSpentScreen({
  student = {},
  spentAmount = 59,
  beforeBalance = 100,
  onContinueToChat,
}) {
  const insets = useSafeAreaInsets();

  const studentName = student.name || 'Zain Ahmed';
  const remaining = beforeBalance - spentAmount;

  // Space above the glow/coin area (matches the design)
  const topPadding = Math.max(20, 135 - insets.top);

  // ---------- Animation values ----------
  // Glow + coin: scale 0 -> 1
  const glowScale = useRef(new Animated.Value(0)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;
  const coinScale = useRef(new Animated.Value(0)).current;

  // Text blocks (fade + slide up)
  const amountAnim = useRef(new Animated.Value(0)).current;
  const labelAnim = useRef(new Animated.Value(0)).current;
  const connectedAnim = useRef(new Animated.Value(0)).current;

  // Wallet card pieces
  const walletAnim = useRef(new Animated.Value(0)).current;
  const walletHeaderAnim = useRef(new Animated.Value(0)).current;
  const beforeAnim = useRef(new Animated.Value(0)).current;
  const spentAnim = useRef(new Animated.Value(0)).current;
  const remainingAnim = useRef(new Animated.Value(0)).current;

  // Button
  const buttonAnim = useRef(new Animated.Value(0)).current;

  // Count progress (0 -> 1)
  const countAnim = useRef(new Animated.Value(0)).current;
  const walletCountAnim = useRef(new Animated.Value(0)).current;

  const [displayAmount, setDisplayAmount] = useState(0);
  const [displaySpent, setDisplaySpent] = useState(0);
  const [displayRemaining, setDisplayRemaining] = useState(beforeBalance);

  useEffect(() => {
    const countId = countAnim.addListener(({ value }) =>
      setDisplayAmount(Math.round(value * spentAmount))
    );
    const walletId = walletCountAnim.addListener(({ value }) => {
      setDisplaySpent(Math.round(value * spentAmount));
      setDisplayRemaining(Math.round(beforeBalance - value * spentAmount));
    });

    const reveal = (val, delay, duration = 450) =>
      Animated.timing(val, {
        toValue: 1,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      });

    Animated.parallel([
      // Glow image: soft scale + fade in
      Animated.timing(glowScale, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(glowOpacity, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),

      // Coin: scale from 0 to normal size (small overshoot, then settles)
      Animated.spring(coinScale, {
        toValue: 1,
        friction: 5,
        tension: 70,
        useNativeDriver: true,
      }),

      // Main text
      reveal(amountAnim, 500),
      reveal(labelAnim, 650),
      reveal(connectedAnim, 800),

      // Big number counts 0 -> spentAmount
      Animated.timing(countAnim, {
        toValue: 1,
        duration: 900,
        delay: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),

      // Wallet card
      reveal(walletAnim, 950),
      reveal(walletHeaderAnim, 1050),
      reveal(beforeAnim, 1150),
      reveal(spentAnim, 1250),
      reveal(remainingAnim, 1350),

      // Spent counts up, Remaining counts down
      Animated.timing(walletCountAnim, {
        toValue: 1,
        duration: 900,
        delay: 1250,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),

      // Button
      reveal(buttonAnim, 1600),
    ]).start();

    return () => {
      countAnim.removeListener(countId);
      walletCountAnim.removeListener(walletId);
    };
  }, []);

  const slideUp = (val, distance = 18) => ({
    opacity: val,
    transform: [
      {
        translateY: val.interpolate({
          inputRange: [0, 1],
          outputRange: [distance, 0],
        }),
      },
    ],
  });

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Background image */}
      <View style={styles.backgroundContainer} pointerEvents="none">
        <Image
          source={require('../../assets/warm.png')}
          style={styles.backgroundImage}
          resizeMode="cover"
        />
        {/* Fade into white towards the bottom */}
        <LinearGradient
          colors={[
            'rgba(255,255,255,0)',
            'rgba(255,255,255,0.55)',
            '#ffffff',
          ]}
          locations={[0.5, 0.8, 1]}
          style={StyleSheet.absoluteFillObject}
        />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: topPadding, paddingBottom: 110 + insets.bottom },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Glow image + coin */}
          <View style={styles.coinGraphicContainer}>
            {/* Glow image (put your glow PNG here) */}
            <Animated.Image
              source={require('../../assets/coin-glow.png')}
              style={[
                styles.glowImage,
                {
                  opacity: glowOpacity,
                  transform: [{ scale: glowScale }],
                },
              ]}
              resizeMode="contain"
            />

            {/* Coin: scale 0 -> normal */}
            <Animated.View
              style={[
                styles.coinCircle,
                { transform: [{ scale: coinScale }] },
              ]}
            >
              <Image
                source={require('../../assets/coin1.png')}
                style={styles.largeCoinImage}
                resizeMode="contain"
              />
            </Animated.View>
          </View>

          {/* Amount + confirmation text */}
          <Animated.Text style={[styles.amountNumber, slideUp(amountAnim)]}>
            {displayAmount}
          </Animated.Text>
          <Animated.Text style={[styles.amountLabel, slideUp(labelAnim)]}>
            coins spent
          </Animated.Text>
          <Animated.Text style={[styles.connectedText, slideUp(connectedAnim)]}>
            You're connected with {studentName}.
          </Animated.Text>

          {/* Wallet balance card */}
          <Animated.View style={[styles.walletCard, slideUp(walletAnim, 24)]}>
            <Animated.View
              style={[styles.walletHeaderRow, slideUp(walletHeaderAnim, 12)]}
            >
              <Image
                source={require('../../assets/coin1.png')}
                style={styles.cardCoinIcon}
                resizeMode="contain"
              />
              <Text style={styles.walletHeaderTitle}>Wallet balance</Text>
            </Animated.View>

            <View style={styles.walletStatsRow}>
              <Animated.View style={[styles.walletCol, slideUp(beforeAnim, 14)]}>
                <Text style={styles.colLabel}>Before</Text>
                <Text style={styles.colValue}>{beforeBalance}</Text>
              </Animated.View>

              <Animated.View style={[styles.walletCol, slideUp(spentAnim, 14)]}>
                <Text style={styles.colLabel}>Spent</Text>
                <Text style={styles.colValue}>–{displaySpent}</Text>
              </Animated.View>

              <Animated.View
                style={[styles.walletCol, slideUp(remainingAnim, 14)]}
              >
                <Text style={styles.colLabel}>Remaining</Text>
                <Text style={[styles.colValue, styles.remainingValue]}>
                  {displayRemaining}
                </Text>
              </Animated.View>
            </View>
          </Animated.View>
        </ScrollView>

        {/* Bottom action button */}
        <Animated.View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
            slideUp(buttonAnim, 24),
          ]}
        >
          <ContinueButton title="Continue to chat" onPress={onContinueToChat} />
        </Animated.View>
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
    height: 400,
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
  safeArea: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  coinGraphicContainer: {
    width: 240,
    height: 240,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 44,
  },
  glowImage: {
    position: 'absolute',
    width: 240,
    height: 240,
  },
  coinCircle: {
    width: 124,
    height: 124,
    borderRadius: 62,
    alignItems: 'center',
    justifyContent: 'center',
    // shadowColor: '#d97706',
    // shadowOffset: { width: 0, height: 10 },
    // shadowOpacity: 0.28,
    // shadowRadius: 18,
    // elevation: 8,
  },
  largeCoinImage: {
    width: 118,
    height: 118,
  },
  amountNumber: {
    fontSize: 44,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.5,
  },
  amountLabel: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 12,
  },
  connectedText: {
    fontSize: 14.5,
    color: '#64748b',
    marginTop: 14,
    marginBottom: 34,
  },
  walletCard: {
    width: '100%',
    backgroundColor: '#f0fdf4',
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: '#dcfce7',
    padding: 18,
  },
  walletHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardCoinIcon: {
    width: 16,
    height: 16,
    marginRight: 8,
  },
  walletHeaderTitle: {
    fontSize: 14,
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
  colLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },
  colValue: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0f172a',
  },
  remainingValue: {
    color: '#15803d',
  },
  bottomBarContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: '#ffffff',
  },
});