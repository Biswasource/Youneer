import React, { useMemo, useState } from 'react';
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

// Layout is designed for this width and scaled for every other device
const BASE_WIDTH = 393;

// Text follows the phone's font-size setting, but only up to 15% larger,
// so large system fonts can never break the layout
const Txt = (props) => <Text maxFontSizeMultiplier={1.15} {...props} />;

export default function StudentProfileScreen({
  student = {},
  onBack,
  onMessage,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  // One scale factor for every device (phones ~0.9 to 1.1, tablets capped)
  const s = Math.min(Math.max(windowWidth / BASE_WIDTH, 0.9), 1.15);
  const sz = (n) => Math.round(n * s);
  const isTablet = windowWidth >= 600;

  const styles = useMemo(
    () => createStyles(s, windowWidth, insets, isTablet),
    [s, windowWidth, insets, isTablet]
  );

  const [imageError, setImageError] = useState(false);

  const name = student.name || 'Zain Ahmed';
  const school = student.school || 'Amman Academy';
  const className =
    student.className || student.boardClass?.split('·')[1]?.trim() || 'Class 9';
  const board =
    student.board || student.boardClass?.split('·')[0]?.trim() || 'CBSE';
  const country = student.country || 'Jordan';
  const coins = student.coins?.replace(/[^0-9]/g, '') || '59';
  const interests = student.interests || ['Mathematics', 'Science'];
  const lookingFor =
    student.lookingFor || 'Looking for help with mathematics and science.';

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
        {/* Top bar: Back, title, bell */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={sz(34)} />
          <Txt style={styles.headerTitle} numberOfLines={1}>
            Student Profile
          </Txt>
          <NotificationButton
            onPress={() => alert('No new notifications')}
            size={sz(34)}
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.responsiveWrapper}>
            {/* Main student card */}
            <View style={styles.profileCard}>
              <View style={styles.cardTopRow}>
                <View style={styles.avatarWrapper}>
                  <Image
                    source={
                      student.localAvatar
                        ? student.localAvatar
                        : imageError
                          ? require('../../assets/avatar_teacher_hd.png')
                          : {
                            uri:
                              student.avatar ||
                              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
                          }
                    }
                    onError={() => setImageError(true)}
                    style={styles.avatarImage}
                    resizeMode="cover"
                  />
                </View>

                <View style={styles.studentDetails}>
                  <Txt style={styles.studentName} numberOfLines={1}>
                    {name}
                  </Txt>
                  <Txt style={styles.studentSchool} numberOfLines={1}>
                    {school}
                  </Txt>

                  {/* Message button with coin badge */}
                  <TouchableOpacity
                    style={styles.messagePillBtn}
                    activeOpacity={0.85}
                    onPress={onMessage || (() => alert(`Messaging ${name}`))}
                  >
                    <Txt style={styles.messagePillText} numberOfLines={1}>
                      Message
                    </Txt>
                    <View style={styles.coinBadge}>
                      <Image
                        source={require('../../assets/coin.png')}
                        style={styles.coinIcon}
                        resizeMode="contain"
                      />
                      <Txt style={styles.coinAmountText} numberOfLines={1}>
                        {coins}
                      </Txt>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.cardDivider} />

              {/* Class | Board | Country */}
              <View style={styles.statsRow}>
                <View style={styles.statCol}>
                  <Txt style={styles.statLabel} numberOfLines={1}>
                    Class
                  </Txt>
                  <Txt style={styles.statValue} numberOfLines={1}>
                    {className}
                  </Txt>
                </View>

                <View style={styles.colSeparator} />

                <View style={styles.statCol}>
                  <Txt style={styles.statLabel} numberOfLines={1}>
                    Board
                  </Txt>
                  <Txt style={styles.statValue} numberOfLines={1}>
                    {board}
                  </Txt>
                </View>

                <View style={styles.colSeparator} />

                <View style={styles.statCol}>
                  <Txt style={styles.statLabel} numberOfLines={1}>
                    Country
                  </Txt>
                  <Txt style={styles.statValue} numberOfLines={1}>
                    {country}
                  </Txt>
                </View>
              </View>
            </View>

            {/* About */}
            <View style={styles.sectionContainer}>
              <Txt style={styles.sectionHeader}>About</Txt>
              <View style={styles.sectionDivider} />

              <Txt style={styles.subLabel}>School</Txt>
              <Txt style={styles.subValue}>{school}</Txt>
            </View>

            {/* Learning interests (wraps onto new lines on narrow screens) */}
            <View style={styles.sectionContainer}>
              <Txt style={styles.sectionHeader}>Learning interests</Txt>
              <View style={styles.interestsRow}>
                {interests.map((interest, idx) => (
                  <View key={`${interest}-${idx}`} style={styles.interestPill}>
                    <Txt style={styles.interestText}>{interest}</Txt>
                  </View>
                ))}
              </View>
            </View>

            {/* Looking for */}
            <View style={styles.sectionContainer}>
              <Txt style={styles.sectionHeader}>Looking for</Txt>
              <Txt style={styles.lookingForText}>{lookingFor}</Txt>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// Every size is scaled by `s`, so the screen keeps the same proportions everywhere
function createStyles(s, windowWidth, insets, isTablet) {
  const sz = (n) => Math.round(n * s);
  // Fonts scale a little less than boxes so they stay readable on small phones
  const fs = (n) => Math.round(n * Math.min(Math.max(s, 0.95), 1.12) * 10) / 10;
  const pad = Math.max(14, Math.round(windowWidth * 0.05));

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
      height: insets.top + sz(240),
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
      paddingBottom: sz(14),
    },
    headerTitle: {
      flex: 1,
      textAlign: 'center',
      marginHorizontal: sz(8),
      fontSize: fs(20),
      fontWeight: '800',
      color: '#0f172a',
      letterSpacing: -0.3,
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: pad,
      paddingTop: sz(4),
      paddingBottom: sz(40) + Math.max(insets.bottom, sz(12)),
    },
    responsiveWrapper: {
      width: '100%',
      maxWidth: isTablet ? 600 : 520,
      alignSelf: 'center',
    },

    // ----- Profile card -----
    profileCard: {
      backgroundColor: '#ffffff',
      borderRadius: sz(20),
      borderWidth: 1.2,
      borderColor: '#e2e8f0',
      padding: sz(18),
      shadowColor: '#0f172a',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 10,
      elevation: 3,
      marginBottom: sz(20),
    },
    cardTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    avatarWrapper: {
      width: sz(76),
      height: sz(76),
      borderRadius: sz(38),
      overflow: 'hidden',
      backgroundColor: '#e2e8f0',
      marginRight: sz(16),
      borderWidth: 1.5,
      borderColor: '#f1f5f9',
      flexShrink: 0,
    },
    avatarImage: {
      width: '100%',
      height: '100%',
    },
    studentDetails: {
      flex: 1,
      minWidth: 0,
    },
    studentName: {
      fontSize: fs(20),
      fontWeight: '800',
      color: '#0f172a',
      letterSpacing: -0.3,
    },
    studentSchool: {
      fontSize: fs(13.5),
      color: '#64748b',
      marginTop: sz(2),
      marginBottom: sz(10),
    },
    messagePillBtn: {
      alignSelf: 'flex-start',
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#0a7a50',
      borderRadius: sz(12),
      paddingVertical: sz(7),
      paddingHorizontal: sz(14),
      gap: sz(10),
      maxWidth: '100%',
    },
    messagePillText: {
      fontSize: fs(13.5),
      fontWeight: '700',
      color: '#ffffff',
    },
    coinBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(4),
    },
    coinIcon: {
      width: sz(14),
      height: sz(14),
    },
    coinAmountText: {
      fontSize: fs(13.5),
      fontWeight: '800',
      color: '#ffffff',
    },
    cardDivider: {
      height: 1,
      backgroundColor: '#f1f5f9',
      marginVertical: sz(16),
    },
    statsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    statCol: {
      flex: 1,
      minWidth: 0,
    },
    statLabel: {
      fontSize: fs(11.5),
      color: '#64748b',
      marginBottom: sz(3),
    },
    statValue: {
      fontSize: fs(14),
      fontWeight: '700',
      color: '#0f172a',
    },
    colSeparator: {
      width: 1,
      height: sz(24),
      backgroundColor: '#e2e8f0',
      marginHorizontal: sz(12),
      flexShrink: 0,
    },

    // ----- Sections -----
    sectionContainer: {
      marginBottom: sz(22),
    },
    sectionHeader: {
      fontSize: fs(17),
      fontWeight: '800',
      color: '#0f172a',
      marginBottom: sz(6),
    },
    sectionDivider: {
      height: 1,
      backgroundColor: '#f1f5f9',
      marginBottom: sz(12),
    },
    subLabel: {
      fontSize: fs(12.5),
      color: '#64748b',
      marginBottom: sz(3),
    },
    subValue: {
      fontSize: fs(15),
      fontWeight: '700',
      color: '#0f172a',
    },
    interestsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: sz(10),
      marginTop: sz(6),
    },
    interestPill: {
      backgroundColor: '#e6f9f0',
      borderRadius: sz(20),
      paddingHorizontal: sz(16),
      paddingVertical: sz(8),
    },
    interestText: {
      fontSize: fs(13),
      fontWeight: '700',
      color: '#0a7a50',
    },
    lookingForText: {
      fontSize: fs(14),
      color: '#64748b',
      lineHeight: Math.round(fs(14) * 1.45),
      marginTop: sz(2),
    },
  });
}