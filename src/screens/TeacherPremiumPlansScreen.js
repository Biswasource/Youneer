import React, { useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';
import ContinueButton from '../components/ContinueButton';

// Layout is designed for this screen size and scaled for every other device
const BASE_WIDTH = 393;
const BASE_HEIGHT = 852;

// Change the brand name here
const BRAND = 'Youneer';

// Text follows the phone's font-size setting, but only up to 15% larger,
// so large system fonts can never break the table
const Txt = (props) => <Text maxFontSizeMultiplier={1.15} {...props} />;

const BENEFITS = [
  { label: 'No ads', free: 'Ads', premium: 'No ads' },
  { label: 'Student connections', free: 'Up to 2', premium: 'Unlimited' },
  { label: 'Learning', free: 'Limited', premium: 'Unlimited' },
  { label: 'Nir AI', free: '—', premium: 'Included' },
  { label: 'Coin refills', free: 'Standard', premium: 'Lower cost' },
];

export default function TeacherPremiumScreen({
  onBack,
  onExplorePlans,
  onMaybeLater,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  // One scale factor from BOTH width and height, so short phones and
  // tablets keep the same proportions (clamped to stay readable)
  const s = Math.min(
    Math.max(Math.min(windowWidth / BASE_WIDTH, windowHeight / BASE_HEIGHT), 0.82),
    1.15
  );
  const sz = (n) => Math.round(n * s);
  const isTablet = windowWidth >= 600;

  const styles = useMemo(
    () => createStyles(s, windowWidth, insets, isTablet),
    [s, windowWidth, insets, isTablet]
  );

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Sky header background, fading to white */}
      <View style={styles.backgroundContainer} pointerEvents="none">
        <Image
          source={require('../../assets/dream.png')}
          style={styles.backgroundImage}
          resizeMode="cover"
        />
        <LinearGradient
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          colors={[
            'rgba(255, 255, 255, 0.0)',
            'rgba(255, 255, 255, 0.20)',
            'rgba(255, 255, 255, 0.55)',
            'rgba(255, 255, 255, 0.90)',
            '#ffffff',
          ]}
          locations={[0.0, 0.4, 0.68, 0.88, 1.0]}
          style={styles.backgroundFade}
        />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top bar: Back + title on the left, bell on the right */}
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <BackButton onPress={onBack} size={sz(34)} />
            <Txt style={styles.headerTitle} numberOfLines={1}>
              Premium
            </Txt>
          </View>
          <NotificationButton
            onPress={() => alert('No new notifications')}
            size={sz(34)}
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
        >
          <View style={styles.responsiveWrapper}>
            {/* Title */}
            <Txt style={styles.mainTitle} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
              Do more with
            </Txt>
            <Txt
              style={[styles.mainTitle, styles.brandTitle]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
            >
              {BRAND} Premium
            </Txt>
            <Txt style={styles.subtitleText}>
              Teach, connect and learn with fewer limits.
            </Txt>

            {/* Comparison table */}
            <View style={styles.table}>
              {/* Column backgrounds (behind the rows, exact pixel positions) */}
              <View style={styles.freePanel} pointerEvents="none" />
              <View style={styles.premiumPanel} pointerEvents="none" />

              {/* Header row */}
              <View style={styles.row}>
                <View style={[styles.benefitCell, styles.headerCell, styles.rowDivider]}>
                  <Txt style={styles.headerBenefit} numberOfLines={1}>
                    Benefits
                  </Txt>
                </View>
                <View style={[styles.freeCell, styles.headerCell]}>
                  <Txt style={styles.headerFree} numberOfLines={1}>
                    Free
                  </Txt>
                </View>
                <View style={[styles.premiumCell, styles.headerCell]}>
                  <Txt style={styles.headerPremium} numberOfLines={1}>
                    Premium
                  </Txt>
                </View>
              </View>

              {/* Benefit rows */}
              {BENEFITS.map((item, index) => {
                const isLast = index === BENEFITS.length - 1;
                return (
                  <View key={item.label} style={styles.row}>
                    <View
                      style={[
                        styles.benefitCell,
                        styles.bodyCell,
                        !isLast && styles.rowDivider,
                      ]}
                    >
                      <Txt style={styles.benefitLabel}>{item.label}</Txt>
                    </View>
                    <View style={[styles.freeCell, styles.bodyCell]}>
                      <Txt
                        style={styles.freeValue}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.75}
                      >
                        {item.free}
                      </Txt>
                    </View>
                    <View style={[styles.premiumCell, styles.bodyCell]}>
                      <Txt
                        style={styles.premiumValue}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.75}
                      >
                        {item.premium}
                      </Txt>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        </ScrollView>

        {/* Fixed bottom actions */}
        <View style={styles.bottomBarContainer}>
          <View style={styles.bottomInner}>
            <TouchableOpacity
              onPress={onMaybeLater || onBack}
              activeOpacity={0.7}
              hitSlop={{ top: 10, bottom: 10, left: 20, right: 20 }}
              style={styles.maybeLaterBtn}
              accessibilityRole="button"
              accessibilityLabel="Maybe later"
            >
              <Txt style={styles.maybeLaterText}>Maybe later</Txt>
            </TouchableOpacity>

            <ContinueButton
              title="Explore plans"
              onPress={onExplorePlans || (() => alert('Explore plans'))}
            />
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

// Every size is scaled by `s`, so the screen keeps the same proportions everywhere
function createStyles(s, windowWidth, insets, isTablet) {
  const sz = (n) => Math.round(n * s);
  // Fonts scale a little less than boxes so they stay readable on small phones
  const fs = (n) => Math.round(n * Math.min(Math.max(s, 0.95), 1.12) * 10) / 10;
  const pad = Math.max(16, Math.round(windowWidth * 0.05));

  // Exact column widths in pixels (no percentage rounding differences)
  const maxContent = isTablet ? 600 : 520;
  const contentWidth = Math.min(windowWidth - pad * 2, maxContent);
  const benefitW = Math.round(contentWidth * 0.4);
  const freeW = Math.round(contentWidth * 0.26);
  const premiumW = contentWidth - benefitW - freeW;
  const panelGap = 2;

  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: '#ffffff',
    },
    backgroundContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: insets.top + sz(260),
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
      paddingHorizontal: pad,
      paddingTop: Platform.OS === 'android' ? sz(12) : sz(6),
      paddingBottom: sz(12),
    },
    topBarLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(12),
      flex: 1,
      minWidth: 0,
      marginRight: sz(10),
    },
    headerTitle: {
      fontSize: fs(20),
      fontWeight: '700',
      color: '#0f172a',
      letterSpacing: -0.3,
      flexShrink: 1,
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: pad,
      paddingTop: sz(24),
      paddingBottom: sz(20),
    },
    responsiveWrapper: {
      width: '100%',
      maxWidth: maxContent,
      alignSelf: 'center',
    },

    // ----- Title -----
    mainTitle: {
      fontSize: fs(30),
      lineHeight: Math.round(fs(30) * 1.25),
      fontWeight: '800',
      color: '#0f172a',
      letterSpacing: -0.6,
    },
    brandTitle: {
      color: '#0a7a50',
    },
    subtitleText: {
      fontSize: fs(14),
      lineHeight: Math.round(fs(14) * 1.4),
      color: '#64748b',
      marginTop: sz(12),
    },

    // ----- Table -----
    table: {
      position: 'relative',
      marginTop: sz(30),
      paddingBottom: sz(14),
      width: '100%',
    },
    freePanel: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: benefitW,
      width: freeW - panelGap,
      backgroundColor: '#f3f4f6',
      borderRadius: sz(16),
    },
    premiumPanel: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: benefitW + freeW,
      width: premiumW,
      backgroundColor: '#dff6e6',
      borderWidth: 1.2,
      borderColor: '#8fdca9',
      borderRadius: sz(18),
    },
    row: {
      flexDirection: 'row',
      alignItems: 'stretch',
    },
    benefitCell: {
      width: benefitW,
      paddingRight: sz(10),
      justifyContent: 'center',
    },
    freeCell: {
      width: freeW,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: sz(6),
    },
    premiumCell: {
      width: premiumW,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: sz(6),
    },
    headerCell: {
      minHeight: sz(52),
    },
    bodyCell: {
      minHeight: sz(60),
      paddingVertical: sz(8),
    },
    rowDivider: {
      borderBottomWidth: 1,
      borderBottomColor: '#e5e7eb',
    },
    headerBenefit: {
      fontSize: fs(14),
      fontWeight: '700',
      color: '#0f172a',
    },
    headerFree: {
      fontSize: fs(14),
      fontWeight: '700',
      color: '#6b7280',
    },
    headerPremium: {
      fontSize: fs(14),
      fontWeight: '800',
      color: '#0a7a50',
    },
    benefitLabel: {
      fontSize: fs(14),
      lineHeight: Math.round(fs(14) * 1.3),
      fontWeight: '600',
      color: '#0f172a',
    },
    freeValue: {
      fontSize: fs(12.5),
      fontWeight: '500',
      color: '#6b7280',
      textAlign: 'center',
    },
    premiumValue: {
      fontSize: fs(12.5),
      fontWeight: '800',
      color: '#0a7a50',
      textAlign: 'center',
    },

    // ----- Bottom actions -----
    bottomBarContainer: {
      paddingHorizontal: pad,
      paddingTop: sz(8),
      paddingBottom: Math.max(insets.bottom, sz(16)),
      backgroundColor: '#ffffff',
      alignItems: 'center',
    },
    bottomInner: {
      width: '100%',
      maxWidth: maxContent,
    },
    maybeLaterBtn: {
      alignSelf: 'center',
      paddingVertical: sz(6),
      marginBottom: sz(12),
    },
    maybeLaterText: {
      fontSize: fs(14),
      fontWeight: '500',
      color: '#64748b',
    },
  });
}