import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Switch,
  Platform,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';

// Layout is designed for this width and scaled for every other device
const BASE_WIDTH = 393;
const ICON_COLOR = '#475569';

// Text that follows the phone's font-size setting, but only up to 15% larger,
// so large system fonts can never break the layout
const Txt = (props) => <Text maxFontSizeMultiplier={1.15} {...props} />;

const GreenCardPencil = ({ size = 15 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M19.07 4.93a2 2 0 00-2.83 0L4.5 16.67 3 21l4.33-1.5L19.07 7.76a2 2 0 000-2.83z"
      fill="#059669"
    />
    <Circle cx="16.5" cy="7.5" r="1.1" fill="#ffffff" />
  </Svg>
);

const EditPencil = ({ size = 12 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M16.5 3.5a2.121 2.121 0 013 3L7 18.5 3 20l1.5-4L16.5 3.5z"
      stroke="#94a3b8"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const Chevron = ({ color = '#64748b', size = 18 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M9 18l6-6-6-6"
      stroke={color}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default function TeacherProfileScreen({
  userProfile = {},
  onBack,
  onNavigateTab,
  onExplorePremium,
  onOpenWallet,
  onLogout,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  // One scale factor for every device (phones ~0.9 to 1.1, tablets capped)
  const s = Math.min(Math.max(windowWidth / BASE_WIDTH, 0.9), 1.15);
  const sz = (n) => Math.round(n * s);

  const isSmallScreen = windowWidth < 360;
  const isTablet = windowWidth >= 600;

  const styles = useMemo(
    () => createStyles(s, windowWidth, insets, isTablet),
    [s, windowWidth, insets, isTablet]
  );

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const fullName = userProfile.fullName || 'Dr Meera Shah';
  const phone = userProfile.mobileNumber || '+91 78789 89890';
  const email = userProfile.email || 'ayaanali@gmail.com';
  const userType = 'Teacher';
  const dob = '03/02/2000';
  const country = userProfile.country || 'India';
  const school = userProfile.schoolName || 'Delhi public school, Gurgao';
  const board = userProfile.board || 'CBSE';

  // Initials for the avatar (e.g. MS)
  const initials =
    fullName
      .split(' ')
      .filter((n) => n.length > 0)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join('') || 'MS';

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to permanently delete your account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            alert('Account deleted successfully');
            if (onBack) onBack();
          },
        },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => {
          if (onLogout) {
            onLogout();
          } else if (onBack) {
            onBack();
          }
        },
      },
    ]);
  };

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
          start={{ x: 0.5, y: 1 }}
          end={{ x: 0.5, y: 0 }}
          colors={[
            '#ffffff',
            '#ffffff',
            'rgba(255, 255, 255, 0.90)',
            'rgba(255, 255, 255, 0.55)',
            'rgba(255, 255, 255, 0.20)',
            'transparent',
          ]}
          locations={[0.0, 0.22, 0.48, 0.7, 0.88, 1.0]}
          style={styles.backgroundFade}
        />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top bar: Back + title on the left, bell on the right */}
        <View style={styles.topBar}>
          <View style={styles.topBarLeft}>
            <BackButton onPress={onBack} size={sz(34)} />
            <Txt style={styles.headerTitle} numberOfLines={1}>
              My Profile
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
        >
          <View style={styles.responsiveContentWrapper}>
            {/* Profile header card */}
            <View style={styles.profileCard}>
              <TouchableOpacity
                style={styles.cardEditPencilBtn}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                onPress={() => alert('Edit profile info')}
                activeOpacity={0.7}
              >
                <GreenCardPencil size={sz(15)} />
              </TouchableOpacity>

              <View style={styles.cardTopRow}>
                {/* Avatar with emerald ring (viewBox keeps the arc exact at any size) */}
                <View style={styles.avatarRingContainer}>
                  <Svg width={sz(52)} height={sz(52)} viewBox="0 0 52 52">
                    <Circle
                      cx={26}
                      cy={26}
                      r={24.25}
                      fill="#ffffff"
                      stroke="#e2e8f0"
                      strokeWidth={3.5}
                    />
                    <Path
                      d="M 38.12 5.00 A 24.25 24.25 0 1 1 5.00 13.87"
                      stroke="#00d287"
                      strokeWidth={3.5}
                      fill="none"
                      strokeLinecap="butt"
                    />
                  </Svg>

                </View>

                <View style={styles.profileDetailsCol}>
                  <Txt style={styles.profileName} numberOfLines={1}>
                    {fullName}
                  </Txt>

                  <View style={styles.phoneRow}>
                    <Txt style={styles.flagEmoji}>🇮🇳</Txt>
                    <Txt style={styles.phoneText} numberOfLines={1}>
                      {phone}
                    </Txt>
                  </View>

                  <Txt style={styles.emailText} numberOfLines={1}>
                    {email}
                  </Txt>
                </View>
              </View>

              {/* Education Type | Experience | Coins */}
              <View style={styles.statsRow}>
                <View style={styles.statColEdu}>
                  <Image
                    source={require('../../assets/profile_edu_avatar.png')}
                    style={styles.eduAvatarIcon}
                    resizeMode="contain"
                  />
                  <View style={styles.statTextCol}>
                    <Txt style={styles.statLabel} numberOfLines={1}>
                      Education Type
                    </Txt>
                    <Txt style={styles.statValue} numberOfLines={1}>
                      Full Time
                    </Txt>
                  </View>
                </View>

                <View style={styles.colSeparator} />

                <View style={styles.statColExp}>
                  <Image
                    source={require('../../assets/profile_briefcase.png')}
                    style={styles.briefcaseIcon}
                    resizeMode="contain"
                  />
                  <View style={styles.statTextCol}>
                    <Txt style={styles.statLabel} numberOfLines={1}>
                      Experience
                    </Txt>
                    <Txt
                      style={styles.statValue}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.75}
                    >
                      3 XP | 🔥 3 Streaks
                    </Txt>
                  </View>
                </View>

                <View style={styles.colSeparator} />

                <View style={styles.statColCoins}>
                  <Image
                    source={require('../../assets/profile_coin.png')}
                    style={styles.coinStatIcon}
                    resizeMode="contain"
                  />
                  <View style={styles.statTextCol}>
                    <Txt style={styles.statLabel} numberOfLines={1}>
                      Coins
                    </Txt>
                    <Txt style={styles.statValue} numberOfLines={1}>
                      100
                    </Txt>
                  </View>
                </View>
              </View>
            </View>

            {/* Explore Premium banner */}
            <TouchableOpacity
              style={styles.explorePremiumCard}
              activeOpacity={0.85}
              onPress={onExplorePremium}
            >
              <View style={styles.premiumIconBox}>
                <Svg width={sz(18)} height={sz(18)} viewBox="0 0 24 24" fill="#ffffff">
                  <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </Svg>
              </View>
              <Txt style={styles.explorePremiumTitle} numberOfLines={1}>
                Explore Premium
              </Txt>
              <Chevron size={sz(18)} />
            </TouchableOpacity>

            {/* Personal Details */}
            <View style={styles.sectionWrapper}>
              <Txt style={styles.sectionHeaderTitle}>Personal Details</Txt>
              <View style={styles.optionsCard}>
                {/* User */}
                <View style={styles.optionRow}>
                  <View style={styles.optionLeft}>
                    <View style={styles.optionIconBox}>
                      <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                        <Rect x="2" y="4" width="20" height="16" rx="3" fill={ICON_COLOR} />
                        <Circle cx="8.5" cy="10.5" r="2.3" fill="#ffffff" />
                        <Path d="M4.8 16.5c.6-1.6 1.9-2.4 3.7-2.4s3.1.8 3.7 2.4z" fill="#ffffff" />
                        <Rect x="14" y="9" width="5" height="1.8" rx="0.9" fill="#ffffff" />
                        <Rect x="14" y="13" width="5" height="1.8" rx="0.9" fill="#ffffff" />
                      </Svg>
                    </View>
                    <Txt style={styles.optionLabel}>User</Txt>
                  </View>
                  <TouchableOpacity
                    style={styles.optionRight}
                    activeOpacity={0.7}
                    onPress={() => alert('Edit User Type')}
                  >
                    <Txt style={styles.optionValue} numberOfLines={1}>
                      {userType}
                    </Txt>
                    <EditPencil size={sz(12)} />
                  </TouchableOpacity>
                </View>

                {/* Date of birth */}
                <View style={styles.optionRow}>
                  <View style={styles.optionLeft}>
                    <View style={styles.optionIconBox}>
                      <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                        <Rect x="3" y="4" width="18" height="17" rx="2.5" fill={ICON_COLOR} />
                        <Rect x="7" y="2" width="2.4" height="5" rx="1.2" fill={ICON_COLOR} />
                        <Rect x="14.6" y="2" width="2.4" height="5" rx="1.2" fill={ICON_COLOR} />
                        <Rect x="3" y="9.5" width="18" height="1.8" fill="#ffffff" />
                        <Rect x="7" y="13.5" width="3" height="3" rx="0.6" fill="#ffffff" />
                        <Rect x="12.5" y="13.5" width="3" height="3" rx="0.6" fill="#ffffff" />
                      </Svg>
                    </View>
                    <Txt style={styles.optionLabel}>Date of birth</Txt>
                  </View>
                  <TouchableOpacity
                    style={styles.optionRight}
                    activeOpacity={0.7}
                    onPress={() => alert('Edit Date of Birth')}
                  >
                    <Txt style={styles.optionValue} numberOfLines={1}>
                      {dob}
                    </Txt>
                    <EditPencil size={sz(12)} />
                  </TouchableOpacity>
                </View>

                {/* Country */}
                <View style={styles.optionRow}>
                  <View style={styles.optionLeft}>
                    <View style={styles.optionIconBox}>
                      <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                        <Circle cx="12" cy="12" r="10" fill={ICON_COLOR} />
                        <Path
                          d="M2.5 9.5h19M2.5 14.5h19M12 2.5a14 14 0 010 19M12 2.5a14 14 0 000 19"
                          stroke="#ffffff"
                          strokeWidth={1.4}
                          fill="none"
                        />
                      </Svg>
                    </View>
                    <Txt style={styles.optionLabel}>Country</Txt>
                  </View>
                  <TouchableOpacity
                    style={styles.optionRight}
                    activeOpacity={0.7}
                    onPress={() => alert('Edit Country')}
                  >
                    <Txt style={styles.optionValue} numberOfLines={1}>
                      {country}
                    </Txt>
                    <EditPencil size={sz(12)} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Wallet */}
            <TouchableOpacity
              style={styles.walletCard}
              activeOpacity={0.85}
              onPress={onOpenWallet || (() => alert('Wallet & Coins Balance: 100 coins'))}
            >
              <View style={styles.walletLeft}>
                <Image
                  source={require('../../assets/profile_wallet_icon.png')}
                  style={styles.walletImage}
                  resizeMode="contain"
                />
                <Txt style={styles.walletTitle}>Wallet</Txt>
              </View>
              <Chevron size={sz(18)} />
            </TouchableOpacity>

            {/* Education Details */}
            <View style={styles.sectionWrapper}>
              <Txt style={styles.sectionHeaderTitle}>Education Details</Txt>
              <View style={styles.optionsCard}>
                {/* School */}
                <View style={styles.optionRow}>
                  <View style={styles.optionLeft}>
                    <View style={styles.optionIconBox}>
                      <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                        <Path d="M2 21.5h20V20H2z" fill={ICON_COLOR} />
                        <Path d="M4 20V7.5l8-4.5 8 4.5V20z" fill={ICON_COLOR} />
                        <Rect x="8" y="9" width="2.6" height="2.6" fill="#ffffff" />
                        <Rect x="13.4" y="9" width="2.6" height="2.6" fill="#ffffff" />
                        <Rect x="8" y="14" width="2.6" height="2.6" fill="#ffffff" />
                        <Rect x="13.4" y="14" width="2.6" height="2.6" fill="#ffffff" />
                      </Svg>
                    </View>
                    <Txt style={styles.optionLabel}>School</Txt>
                  </View>
                  <TouchableOpacity
                    style={styles.optionRight}
                    activeOpacity={0.7}
                    onPress={() => alert('Edit School')}
                  >
                    <Txt style={styles.optionValue} numberOfLines={1} ellipsizeMode="tail">
                      {school}
                    </Txt>
                    <EditPencil size={sz(12)} />
                  </TouchableOpacity>
                </View>

                {/* Board */}
                <View style={styles.optionRow}>
                  <View style={styles.optionLeft}>
                    <View style={styles.optionIconBox}>
                      <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                        <Path d="M12 4L1.5 9.5 12 15l10.5-5.5z" fill={ICON_COLOR} />
                        <Path
                          d="M5.5 13v4.5c0 2 3.1 3.5 6.5 3.5s6.5-1.5 6.5-3.5V13L12 16.5z"
                          fill={ICON_COLOR}
                        />
                        <Rect x="21" y="10" width="1.8" height="6" rx="0.9" fill={ICON_COLOR} />
                      </Svg>
                    </View>
                    <Txt style={styles.optionLabel}>Board</Txt>
                  </View>
                  <TouchableOpacity
                    style={styles.optionRight}
                    activeOpacity={0.7}
                    onPress={() => alert('Edit Board')}
                  >
                    <Txt style={styles.optionValue} numberOfLines={1}>
                      {board}
                    </Txt>
                    <EditPencil size={sz(12)} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Account Settings */}
            <View style={styles.sectionWrapper}>
              <Txt style={styles.sectionHeaderTitle}>Account Settings</Txt>
              <View style={styles.optionsCard}>
                <TouchableOpacity
                  style={styles.optionRow}
                  activeOpacity={0.7}
                  onPress={() => alert('Password & security')}
                >
                  <View style={[styles.optionLeft, styles.optionLeftFlex]}>
                    <View style={styles.optionIconBox}>
                      <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                        <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" fill={ICON_COLOR} />
                        <Circle cx="12" cy="12" r="3.4" fill="#ffffff" />
                        <Circle cx="12" cy="12" r="1.6" fill={ICON_COLOR} />
                      </Svg>
                    </View>
                    <Txt style={styles.optionLabel} numberOfLines={1}>
                      Password & security
                    </Txt>
                  </View>
                  <Chevron size={sz(18)} />
                </TouchableOpacity>

                <View style={styles.optionRow}>
                  <View style={[styles.optionLeft, styles.optionLeftFlex]}>
                    <View style={styles.optionIconBox}>
                      <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                        <Path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9z" fill={ICON_COLOR} />
                        <Path
                          d="M13.73 21a2 2 0 01-3.46 0"
                          stroke={ICON_COLOR}
                          strokeWidth={2.2}
                          strokeLinecap="round"
                        />
                      </Svg>
                    </View>
                    <Txt style={styles.optionLabel} numberOfLines={1}>
                      Notifications
                    </Txt>
                  </View>
                  <Switch
                    value={notificationsEnabled}
                    onValueChange={setNotificationsEnabled}
                    trackColor={{ false: '#cbd5e1', true: '#10b981' }}
                    thumbColor="#ffffff"
                    ios_backgroundColor="#cbd5e1"
                    style={{ transform: [{ scale: isSmallScreen ? 0.85 : 0.95 }] }}
                  />
                </View>
              </View>
            </View>

            {/* Log out / Delete account */}
            <View style={styles.accountActionsCard}>
              <TouchableOpacity
                style={styles.actionRow}
                activeOpacity={0.7}
                onPress={handleLogout}
              >
                <View style={[styles.optionLeft, styles.optionLeftFlex]}>
                  <View style={styles.optionIconBox}>
                    <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"
                        stroke={ICON_COLOR}
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </View>
                  <Txt style={styles.actionLabel}>Log out</Txt>
                </View>
                <Chevron color="#94a3b8" size={sz(18)} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionRow}
                activeOpacity={0.7}
                onPress={handleDeleteAccount}
              >
                <Txt style={styles.deleteLabel}>Delete Account</Txt>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Floating bottom navigation */}
        <View style={styles.bottomBarContainer} pointerEvents="box-none">
          <View style={styles.bottomBar}>
            {/* Home */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() => (onNavigateTab ? onNavigateTab('home') : onBack && onBack())}
              activeOpacity={0.7}
            >
              <Svg width={sz(22)} height={sz(22)} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9.5z"
                  stroke="#0f172a"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Txt style={[styles.navTabText, styles.navTabTextHome]} numberOfLines={1}>
                Home
              </Txt>
            </TouchableOpacity>

            {/* Students */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() => (onNavigateTab ? onNavigateTab('students') : null)}
              activeOpacity={0.7}
            >
              <Svg width={sz(22)} height={sz(22)} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
                  stroke="#64748b"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Circle cx="9" cy="7" r="4" stroke="#64748b" strokeWidth={1.9} />
                <Path
                  d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
                  stroke="#64748b"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Txt style={styles.navTabText} numberOfLines={1}>
                Students
              </Txt>
            </TouchableOpacity>

            {/* Center AI companion */}
            <View style={styles.centerFabWrapper}>
              <TouchableOpacity
                style={styles.centerFab}
                activeOpacity={0.85}
                onPress={() =>
                  onNavigateTab ? onNavigateTab('ai') : alert('AI Companion Activated!')
                }
              >
                <Image
                  source={require('../../assets/circle_fab_clean.png')}
                  style={styles.centerFabImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* Messages */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() => (onNavigateTab ? onNavigateTab('messages') : alert('Messages'))}
              activeOpacity={0.7}
            >
              <Svg width={sz(22)} height={sz(22)} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                  stroke="#64748b"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Line x1="8" y1="9" x2="16" y2="9" stroke="#64748b" strokeWidth={1.6} strokeLinecap="round" />
                <Line x1="8" y1="13" x2="13" y2="13" stroke="#64748b" strokeWidth={1.6} strokeLinecap="round" />
              </Svg>
              <Txt style={styles.navTabText} numberOfLines={1}>
                Messages
              </Txt>
            </TouchableOpacity>

            {/* Profile (active) */}
            <TouchableOpacity style={styles.navTab} activeOpacity={0.7}>
              <Svg width={sz(22)} height={sz(22)} viewBox="0 0 24 24" fill="none">
                <Circle cx="12" cy="12" r="9.5" stroke="#059669" strokeWidth={2.2} />
                <Circle cx="12" cy="9.5" r="3.2" stroke="#059669" strokeWidth={2} />
                <Path
                  d="M6.5 17.5c1.4-2.2 3.3-3.2 5.5-3.2s4.1 1 5.5 3.2"
                  stroke="#059669"
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              </Svg>
              <Txt style={[styles.navTabText, styles.navTabTextActive]} numberOfLines={1}>
                Profile
              </Txt>
            </TouchableOpacity>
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
  const pad = Math.max(12, Math.round(windowWidth * 0.042));
  const barHeight = sz(66);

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
      paddingBottom: sz(10),
    },
    topBarLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(12),
      flex: 1,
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
      paddingTop: sz(8),
      paddingHorizontal: pad,
      // Always clears the floating bar + the floating button + the home indicator
      paddingBottom: barHeight + sz(40) + Math.max(insets.bottom, sz(12)),
    },
    responsiveContentWrapper: {
      width: '100%',
      maxWidth: isTablet ? 560 : 520,
      alignSelf: 'center',
    },

    // ----- Profile card -----
    profileCard: {
      backgroundColor: '#ffffff',
      borderRadius: sz(22),
      borderWidth: 1.2,
      borderColor: '#edf2f7',
      padding: sz(16),
      shadowColor: '#0f172a',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.04,
      shadowRadius: 10,
      elevation: 2,
      marginBottom: sz(14),
    },
    cardTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    avatarRingContainer: {
      width: sz(52),
      height: sz(52),
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      marginRight: sz(14),
    },
    avatarInitialsWrap: {
      ...StyleSheet.absoluteFillObject,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarInitialsText: {
      fontSize: fs(18),
      fontWeight: '800',
      color: '#045e3e',
      letterSpacing: -0.4,
      includeFontPadding: false,
    },
    profileDetailsCol: {
      flex: 1,
      minWidth: 0,
      justifyContent: 'center',
      paddingRight: sz(28),
    },
    profileName: {
      fontSize: fs(16),
      fontWeight: '700',
      color: '#1e293b',
      letterSpacing: -0.2,
    },
    cardEditPencilBtn: {
      position: 'absolute',
      top: sz(16),
      right: sz(16),
      zIndex: 10,
      padding: sz(4),
    },
    phoneRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(6),
      marginTop: sz(3),
    },
    flagEmoji: {
      fontSize: fs(13),
    },
    phoneText: {
      fontSize: fs(13),
      color: '#475569',
      fontWeight: '500',
      flexShrink: 1,
    },
    emailText: {
      fontSize: fs(13),
      color: '#64748b',
      marginTop: sz(2),
    },
    statsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: sz(18),
    },
    statColEdu: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      minWidth: 0,
    },
    statColExp: {
      flex: 1.3,
      flexDirection: 'row',
      alignItems: 'center',
      minWidth: 0,
    },
    statColCoins: {
      flex: 0.85,
      flexDirection: 'row',
      alignItems: 'center',
      minWidth: 0,
    },
    statTextCol: {
      flex: 1,
      minWidth: 0,
      justifyContent: 'center',
    },
    eduAvatarIcon: {
      width: sz(17),
      height: sz(22),
      marginRight: sz(6),
      flexShrink: 0,
    },
    briefcaseIcon: {
      width: sz(18),
      height: sz(17),
      marginRight: sz(6),
      flexShrink: 0,
    },
    coinStatIcon: {
      width: sz(17),
      height: sz(17),
      marginRight: sz(6),
      flexShrink: 0,
    },
    statLabel: {
      fontSize: fs(9.5),
      color: '#64748b',
      fontWeight: '500',
    },
    statValue: {
      fontSize: fs(12.5),
      fontWeight: '700',
      color: '#1e293b',
      marginTop: 1,
    },
    colSeparator: {
      width: 1,
      height: sz(26),
      backgroundColor: '#e2e8f0',
      marginHorizontal: sz(8),
      flexShrink: 0,
    },

    // ----- Premium banner -----
    explorePremiumCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#ffffff',
      borderRadius: sz(20),
      borderWidth: 1.2,
      borderColor: '#e8edf3',
      paddingVertical: sz(13),
      paddingHorizontal: sz(16),
      marginBottom: sz(14),
      shadowColor: '#0f172a',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.03,
      shadowRadius: 6,
      elevation: 2,
    },
    premiumIconBox: {
      width: sz(32),
      height: sz(32),
      borderRadius: sz(9),
      backgroundColor: '#10b981',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: sz(12),
      flexShrink: 0,
    },
    explorePremiumTitle: {
      flex: 1,
      fontSize: fs(15),
      fontWeight: '700',
      color: '#1e293b',
      marginRight: sz(8),
    },

    // ----- Sections -----
    sectionWrapper: {
      marginBottom: sz(14),
    },
    sectionHeaderTitle: {
      fontSize: fs(13),
      fontWeight: '600',
      color: '#64748b',
      marginBottom: sz(8),
      paddingHorizontal: sz(4),
    },
    optionsCard: {
      backgroundColor: '#ffffff',
      borderRadius: sz(20),
      borderWidth: 1.2,
      borderColor: '#e8edf3',
      paddingHorizontal: sz(16),
      paddingVertical: sz(6),
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.02,
      shadowRadius: 5,
      elevation: 1,
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: sz(12),
    },
    optionLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(10),
      flexShrink: 0,
      marginRight: sz(12),
    },
    optionLeftFlex: {
      flex: 1,
      flexShrink: 1,
      minWidth: 0,
    },
    optionIconBox: {
      width: sz(26),
      height: sz(26),
      borderRadius: sz(6),
      backgroundColor: '#f8fafc',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    optionLabel: {
      fontSize: fs(14),
      color: '#475569',
      fontWeight: '500',
      flexShrink: 1,
    },
    optionRight: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      flex: 1,
      minWidth: 0,
      gap: sz(6),
    },
    optionValue: {
      fontSize: fs(14),
      fontWeight: '600',
      color: '#0f172a',
      textAlign: 'right',
      flexShrink: 1,
    },

    // ----- Wallet -----
    walletCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#ffffff',
      borderRadius: sz(20),
      borderWidth: 1.2,
      borderColor: '#e8edf3',
      paddingVertical: sz(14),
      paddingHorizontal: sz(16),
      marginBottom: sz(14),
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.02,
      shadowRadius: 5,
      elevation: 1,
    },
    walletLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(12),
      flex: 1,
      marginRight: sz(8),
    },
    walletImage: {
      width: sz(26),
      height: sz(26),
      flexShrink: 0,
    },
    walletTitle: {
      fontSize: fs(15),
      fontWeight: '700',
      color: '#1e293b',
      flexShrink: 1,
    },

    // ----- Account actions -----
    accountActionsCard: {
      backgroundColor: '#ffffff',
      borderRadius: sz(20),
      borderWidth: 1.2,
      borderColor: '#e8edf3',
      paddingHorizontal: sz(16),
      paddingVertical: sz(6),
    },
    actionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: sz(12),
    },
    actionLabel: {
      fontSize: fs(14),
      color: '#475569',
      fontWeight: '500',
    },
    deleteLabel: {
      fontSize: fs(15),
      color: '#334155',
      fontWeight: '500',
    },

    // ----- Bottom navigation -----
    bottomBarContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      alignItems: 'center',
      paddingBottom: Math.max(insets.bottom, sz(12)),
    },
    bottomBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      backgroundColor: '#ffffff',
      width: Math.min(windowWidth * 0.92, 460),
      height: barHeight,
      borderRadius: barHeight / 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.09,
      shadowRadius: 14,
      elevation: 8,
      paddingHorizontal: sz(6),
      borderWidth: 1,
      borderColor: '#f1f5f9',
    },
    navTab: {
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      minWidth: 0,
    },
    navTabText: {
      fontSize: Math.max(10, fs(10.5)),
      fontWeight: '500',
      color: '#64748b',
      marginTop: sz(3),
    },
    navTabTextHome: {
      color: '#0f172a',
      fontWeight: '600',
    },
    navTabTextActive: {
      color: '#059669',
      fontWeight: '700',
    },
    centerFabWrapper: {
      width: sz(60),
      top: -sz(14),
      alignItems: 'center',
      justifyContent: 'center',
    },
    centerFab: {
      width: sz(56),
      height: sz(56),
      borderRadius: sz(28),
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#2563eb',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 8,
      elevation: 6,
    },
    centerFabImage: {
      width: sz(56),
      height: sz(56),
    },
  });
}