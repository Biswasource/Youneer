import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
  Platform,
  Alert,
  Modal,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

const BASE_WIDTH = 393;
const ICON_COLOR = '#64748b';
const LANGUAGES = ['English', 'Arabic', 'Hindi', 'French'];

const Txt = (props) => <Text maxFontSizeMultiplier={1.15} {...props} />;

const GreenCardPencil = ({ size = 16 }) => (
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
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ChevronRight = ({ color = '#475569', size = 18 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M9 18l6-6-6-6"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default function StudentMyProfileScreen({
  userProfile = {},
  onBack,
  onNavigateTab,
  onPressCompleteProfile,
  onPressAI,
  onLogout,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const s = Math.min(Math.max(windowWidth / BASE_WIDTH, 0.9), 1.15);
  const sz = (n) => Math.round(n * s);
  const isSmallScreen = windowWidth < 360;
  const isTablet = windowWidth >= 600;

  const styles = useMemo(
    () => createStyles(s, windowWidth, insets, isTablet),
    [s, windowWidth, insets, isTablet]
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [langModalVisible, setLangModalVisible] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const fullName = userProfile.fullName?.trim() || 'Student';
  const phone = userProfile.mobileNumber || 'Not provided';
  const email = userProfile.email || 'Not provided';
  const dob = userProfile.dob || 'Not provided';
  const country = userProfile.country || 'Not provided';
  const school = userProfile.schoolName || 'Not provided';
  const board = userProfile.boardName || userProfile.board || 'Not provided';
  const educationType = userProfile.selectedEducationType || 'Full Time';
  const whereToStudy =
    Array.isArray(userProfile.targetColleges) && userProfile.targetColleges.length > 0
      ? userProfile.targetColleges.join(', ')
      : 'Not added';
  const goals =
    Array.isArray(userProfile.careerGoals) && userProfile.careerGoals.length > 0
      ? userProfile.careerGoals.join(', ')
      : 'Not added';

  const completionCheckpoints = [
    Boolean(userProfile.dob?.trim()),
    Boolean(userProfile.country?.trim()),
    Boolean(userProfile.schoolName?.trim()),
    Boolean((userProfile.boardName || userProfile.board)?.trim()),
    Boolean(userProfile.subject?.trim()),
    Array.isArray(userProfile.skills) && userProfile.skills.length > 0,
    Array.isArray(userProfile.careerGoals) && userProfile.careerGoals.length > 0,
    Boolean(userProfile.fiveYearVision?.trim()),
  ];
  const filledCheckpoints = completionCheckpoints.filter(Boolean).length;
  const profilePercent = userProfile.isProfileCompleted
    ? 100
    : Math.max(25, Math.round((filledCheckpoints / completionCheckpoints.length) * 100));

  const matchesSearch = (label, value = '') => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return label.toLowerCase().includes(q) || value.toLowerCase().includes(q);
  };

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        style: 'destructive',
        onPress: () => (onLogout ? onLogout() : onBack && onBack()),
      },
    ]);
  };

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
            alert('Account deleted');
            if (onBack) onBack();
          },
        },
      ]
    );
  };

  const defaultLocalAvatar =
    userProfile.studentAvatarIndex === 1
      ? require('../../assets/girl.png')
      : require('../../assets/avatar_student_hd.png');

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="#ffffff" />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.responsiveWrapper}>
            {/* Top Search Bar: Search your details */}
            <View style={styles.searchPill}>
              <Svg width={sz(16)} height={sz(16)} viewBox="0 0 24 24" fill="none">
                <Circle cx="11" cy="11" r="7" stroke="#64748b" strokeWidth={2} />
                <Path
                  d="M20 20l-4-4"
                  stroke="#64748b"
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              </Svg>
              <TextInput
                style={styles.searchInput}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search your details"
                placeholderTextColor="#64748b"
                returnKeyType="search"
              />
            </View>

            {/* Top Student Overview Card */}
            <View style={styles.profileCard}>
              <TouchableOpacity
                style={styles.cardEditPencilBtn}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                onPress={() => alert('Edit profile details')}
                activeOpacity={0.7}
              >
                <GreenCardPencil size={sz(16)} />
              </TouchableOpacity>

              <View style={styles.cardTopRow}>
                {/* Circular Avatar with 75% Emerald Progress Ring */}
                <View style={styles.avatarRingContainer}>
                  <Svg
                    width={sz(64)}
                    height={sz(64)}
                    viewBox="0 0 64 64"
                    style={StyleSheet.absoluteFill}
                  >
                    <Circle
                      cx={32}
                      cy={32}
                      r={29.5}
                      fill="#ffffff"
                      stroke="#e2e8f0"
                      strokeWidth={3.5}
                    />
                    <Path
                      d="M 32 2.5 A 29.5 29.5 0 1 1 2.5 32"
                      stroke="#00d287"
                      strokeWidth={3.5}
                      fill="none"
                      strokeLinecap="round"
                    />
                  </Svg>
                  <View style={styles.avatarPhotoWrap}>
                    <Image
                      source={
                        avatarError
                          ? defaultLocalAvatar
                          : {
                              uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
                            }
                      }
                      onError={() => setAvatarError(true)}
                      style={styles.avatarPhoto}
                      resizeMode="cover"
                    />
                  </View>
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

              {/* Complete your profile 75% Bar */}
              <TouchableOpacity
                style={styles.completionBlock}
                activeOpacity={0.8}
                onPress={() =>
                  onPressCompleteProfile
                    ? onPressCompleteProfile()
                    : alert('Complete your profile')
                }
              >
                <View style={styles.completionTitleRow}>
                  <Txt style={styles.completionTitle}>Complete your profile</Txt>
                  <Txt style={styles.completionArrow}>↗</Txt>
                </View>
                <Txt style={styles.completionSub}>
                  So we can surprise you on special days!
                </Txt>
                <View style={styles.completionBarRow}>
                  <View style={styles.completionTrack}>
                    <View
                      style={[
                        styles.completionFill,
                        { width: `${profilePercent}%` },
                      ]}
                    />
                  </View>
                  <Txt style={styles.completionPercent}>{profilePercent}%</Txt>
                </View>
              </TouchableOpacity>

              {/* Bottom 3 Stats Columns */}
              <View style={styles.statsRow}>
                <View style={styles.statCol}>
                  <Image
                    source={require('../../assets/education_type_photo.png')}
                    style={styles.statIcon}
                    resizeMode="contain"
                  />
                  <View style={styles.statTextCol}>
                    <Txt style={styles.statLabel} numberOfLines={1}>
                      Education Type
                    </Txt>
                    <Txt style={styles.statValue} numberOfLines={1}>
                      {educationType}
                    </Txt>
                  </View>
                </View>

                <View style={styles.colSeparator} />

                <View style={styles.statColWide}>
                  <Image
                    source={require('../../assets/experience_profile.png')}
                    style={styles.statIcon}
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
                      minimumFontScale={0.78}
                    >
                      10 XP | 🔥 16 Streaks
                    </Txt>
                  </View>
                </View>

                <View style={styles.colSeparator} />

                <View style={styles.statCol}>
                  <Image
                    source={require('../../assets/coin1.png')}
                    style={styles.statIcon}
                    resizeMode="contain"
                  />
                  <View style={styles.statTextCol}>
                    <Txt style={styles.statLabel} numberOfLines={1}>
                      Coins
                    </Txt>
                    <Txt style={styles.statValue} numberOfLines={1}>
                      100 Coins
                    </Txt>
                  </View>
                </View>
              </View>
            </View>

            {/* Personal Details */}
            {(matchesSearch('Name', fullName) ||
              matchesSearch('Date of birth', dob) ||
              matchesSearch('Country', country)) && (
              <View style={styles.sectionWrapper}>
                <Txt style={styles.sectionHeaderTitle}>Personal Details</Txt>
                <View style={styles.optionsCard}>
                  {matchesSearch('Name', fullName) && (
                    <View style={styles.optionRow}>
                      <View style={styles.optionLeft}>
                        <View style={styles.optionIconBox}>
                          <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                            <Rect x="2" y="4" width="20" height="16" rx="3" fill={ICON_COLOR} />
                            <Circle cx="8.5" cy="10.5" r="2.2" fill="#ffffff" />
                            <Path d="M4.8 16.5c.6-1.5 1.9-2.3 3.7-2.3s3.1.8 3.7 2.3z" fill="#ffffff" />
                            <Rect x="14" y="9" width="5" height="1.8" rx="0.9" fill="#ffffff" />
                            <Rect x="14" y="13" width="5" height="1.8" rx="0.9" fill="#ffffff" />
                          </Svg>
                        </View>
                        <Txt style={styles.optionLabel}>Name</Txt>
                      </View>
                      <TouchableOpacity
                        style={styles.optionRight}
                        activeOpacity={0.7}
                        onPress={() => alert('Edit Name')}
                      >
                        <Txt style={styles.optionValue} numberOfLines={1}>
                          {fullName}
                        </Txt>
                        <EditPencil size={sz(12)} />
                      </TouchableOpacity>
                    </View>
                  )}

                  {matchesSearch('Date of birth', dob) && (
                    <View style={styles.optionRow}>
                      <View style={styles.optionLeft}>
                        <View style={styles.optionIconBox}>
                          <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                            <Rect x="3" y="4" width="18" height="17" rx="3" fill={ICON_COLOR} />
                            <Path d="M3 9h18" stroke="#ffffff" strokeWidth={1.6} />
                            <Circle cx="8.5" cy="13.5" r="1.2" fill="#ffffff" />
                            <Circle cx="12" cy="13.5" r="1.2" fill="#ffffff" />
                            <Circle cx="15.5" cy="13.5" r="1.2" fill="#ffffff" />
                          </Svg>
                        </View>
                        <Txt style={styles.optionLabel}>Date of birth</Txt>
                      </View>
                      <TouchableOpacity
                        style={styles.optionRight}
                        activeOpacity={0.7}
                        onPress={() => alert('Edit Date of birth')}
                      >
                        <Txt style={styles.optionValue} numberOfLines={1}>
                          {dob}
                        </Txt>
                        <EditPencil size={sz(12)} />
                      </TouchableOpacity>
                    </View>
                  )}

                  {matchesSearch('Country', country) && (
                    <View style={[styles.optionRow, styles.optionRowLast]}>
                      <View style={styles.optionLeft}>
                        <View style={styles.optionIconBox}>
                          <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                            <Circle cx="12" cy="10" r="6" fill={ICON_COLOR} />
                            <Path d="M12 16v5" stroke={ICON_COLOR} strokeWidth={2.4} strokeLinecap="round" />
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
                  )}
                </View>
              </View>
            )}

            {/* Standalone Wallet Card */}
            {matchesSearch('Wallet') && (
              <TouchableOpacity
                style={styles.standaloneCard}
                activeOpacity={0.82}
                onPress={() => alert('Wallet: 100 Coins')}
              >
                <View style={styles.standaloneLeft}>
                  <Image
                    source={require('../../assets/wallet.png')}
                    style={styles.standaloneIcon}
                    resizeMode="contain"
                  />
                  <Txt style={styles.standaloneTitle}>Wallet</Txt>
                </View>
                <ChevronRight size={sz(18)} />
              </TouchableOpacity>
            )}

            {/* Standalone Experience(XP) Card */}
            {matchesSearch('Experience(XP)') && (
              <TouchableOpacity
                style={styles.standaloneCard}
                activeOpacity={0.82}
                onPress={() => alert('Experience: 10 XP | 16 Streaks')}
              >
                <View style={styles.standaloneLeft}>
                  <Image
                    source={require('../../assets/experience_profile.png')}
                    style={styles.standaloneIcon}
                    resizeMode="contain"
                  />
                  <Txt style={styles.standaloneTitle}>Experience(XP)</Txt>
                </View>
                <ChevronRight size={sz(18)} />
              </TouchableOpacity>
            )}

            {/* Education Details */}
            {(matchesSearch('School', school) ||
              matchesSearch('Board', board) ||
              matchesSearch('Where to study?', whereToStudy) ||
              matchesSearch('Goals', goals)) && (
              <View style={styles.sectionWrapper}>
                <Txt style={styles.sectionHeaderTitle}>Education Details</Txt>
                <View style={styles.optionsCard}>
                  {matchesSearch('School', school) && (
                    <View style={styles.optionRow}>
                      <View style={styles.optionLeft}>
                        <View style={styles.optionIconBox}>
                          <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                            <Rect x="3" y="4" width="18" height="16" rx="3" fill={ICON_COLOR} />
                            <Rect x="7" y="8" width="10" height="2" rx="1" fill="#ffffff" />
                            <Rect x="7" y="13" width="6" height="2" rx="1" fill="#ffffff" />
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
                  )}

                  {matchesSearch('Board', board) && (
                    <View style={styles.optionRow}>
                      <View style={styles.optionLeft}>
                        <View style={styles.optionIconBox}>
                          <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                            <Path d="M12 4L2 9.5 12 15l10-5.5z" fill={ICON_COLOR} />
                            <Path d="M6 13v4.2c0 1.8 2.8 3.2 6 3.2s6-1.4 6-3.2V13l-6 3.3z" fill={ICON_COLOR} />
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
                  )}

                  {matchesSearch('Where to study?', whereToStudy) && (
                    <View style={styles.optionRow}>
                      <View style={styles.optionLeft}>
                        <View style={styles.optionIconBox}>
                          <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                            <Circle cx="12" cy="12" r="9" fill={ICON_COLOR} />
                            <Path d="M3.5 12h17M12 3a12 12 0 0 1 0 18M12 3a12 12 0 0 0 0 18" stroke="#ffffff" strokeWidth={1.3} />
                          </Svg>
                        </View>
                        <Txt style={styles.optionLabel}>Where to study?</Txt>
                      </View>
                      <TouchableOpacity
                        style={styles.optionRight}
                        activeOpacity={0.7}
                        onPress={() => alert('Edit Study Destinations')}
                      >
                        <Txt style={styles.optionValue} numberOfLines={1} ellipsizeMode="tail">
                          {whereToStudy}
                        </Txt>
                        <EditPencil size={sz(12)} />
                      </TouchableOpacity>
                    </View>
                  )}

                  {matchesSearch('Goals', goals) && (
                    <View style={[styles.optionRow, styles.optionRowLast]}>
                      <View style={styles.optionLeft}>
                        <View style={styles.optionIconBox}>
                          <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                            <Circle cx="12" cy="12" r="9" stroke={ICON_COLOR} strokeWidth={2} />
                            <Circle cx="12" cy="12" r="4" fill={ICON_COLOR} />
                          </Svg>
                        </View>
                        <Txt style={styles.optionLabel}>Goals</Txt>
                      </View>
                      <TouchableOpacity
                        style={styles.optionRight}
                        activeOpacity={0.7}
                        onPress={() => alert('Edit Career Goals')}
                      >
                        <Txt style={styles.optionValue} numberOfLines={1} ellipsizeMode="tail">
                          {goals}
                        </Txt>
                        <EditPencil size={sz(12)} />
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </View>
            )}

            {/* Account Settings */}
            {(matchesSearch('Password & security') ||
              matchesSearch('Notifications') ||
              matchesSearch('Language', selectedLanguage)) && (
              <View style={styles.sectionWrapper}>
                <Txt style={styles.sectionHeaderTitle}>Account Settings</Txt>
                <View style={styles.optionsCard}>
                  {matchesSearch('Password & security') && (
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
                      <ChevronRight size={sz(18)} />
                    </TouchableOpacity>
                  )}

                  {matchesSearch('Notifications') && (
                    <View style={styles.optionRow}>
                      <View style={[styles.optionLeft, styles.optionLeftFlex]}>
                        <View style={styles.optionIconBox}>
                          <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                            <Path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9z" fill={ICON_COLOR} />
                            <Path
                              d="M13.73 21a2 2 0 01-3.46 0"
                              stroke={ICON_COLOR}
                              strokeWidth={2}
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
                  )}

                  {matchesSearch('Language', selectedLanguage) && (
                    <TouchableOpacity
                      style={[styles.optionRow, styles.optionRowLast]}
                      activeOpacity={0.7}
                      onPress={() => setLangModalVisible(true)}
                    >
                      <View style={[styles.optionLeft, styles.optionLeftFlex]}>
                        <View style={styles.optionIconBox}>
                          <Svg width={sz(15)} height={sz(15)} viewBox="0 0 24 24" fill="none">
                            <Rect x="3" y="4" width="18" height="16" rx="3" fill={ICON_COLOR} />
                            <Path d="M7 10h10M12 7v8" stroke="#ffffff" strokeWidth={1.7} strokeLinecap="round" />
                          </Svg>
                        </View>
                        <Txt style={styles.optionLabel}>Language</Txt>
                      </View>
                      <View style={styles.optionRight}>
                        <Txt style={styles.optionValue}>{selectedLanguage}</Txt>
                        <Svg width={sz(14)} height={sz(14)} viewBox="0 0 24 24" fill="none">
                          <Path
                            d="M6 9l6 6 6-6"
                            stroke="#475569"
                            strokeWidth={2.2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </Svg>
                      </View>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            )}

            {/* Log Out / Delete Account */}
            <View style={styles.accountActionsCard}>
              <TouchableOpacity
                style={styles.actionRow}
                activeOpacity={0.7}
                onPress={handleLogout}
              >
                <Txt style={styles.logoutText}>Log Out</Txt>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionRow, styles.optionRowLast]}
                activeOpacity={0.7}
                onPress={handleDeleteAccount}
              >
                <Txt style={styles.deleteText}>Delete Account</Txt>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Floating Student Bottom Navigation Bar */}
        <View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <View style={styles.bottomBar}>
            <TouchableOpacity
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() => (onNavigateTab ? onNavigateTab('home') : onBack && onBack())}
            >
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 0114 20v-5a2 2 0 00-4 0v5a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 013 20v-9.5z"
                  stroke="#4c4c4c"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Txt style={styles.tabLabel}>Home</Txt>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() => onNavigateTab && onNavigateTab('myStuff')}
            >
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
                  stroke="#4c4c4c"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Rect x="9.5" y="12" width="5" height="2" rx="1" fill="#4c4c4c" />
              </Svg>
              <Txt style={styles.tabLabel}>My Stuff</Txt>
            </TouchableOpacity>

            {/* Center AI Companion Medallion */}
            <View style={styles.centerFabWrapper}>
              <TouchableOpacity
                style={styles.centerFab}
                activeOpacity={0.85}
                onPress={() => (onPressAI ? onPressAI() : alert('AI Companion Activated!'))}
              >
                <Image
                  source={require('../../assets/circle_fab_clean.png')}
                  style={styles.fabImg}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() =>
                onNavigateTab ? onNavigateTab('teacher') : alert('Teachers tab')
              }
            >
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Rect x="3" y="4" width="18" height="16" rx="3" stroke="#4c4c4c" strokeWidth={1.9} />
                <Path d="M16 4v16" stroke="#4c4c4c" strokeWidth={1.6} />
                <Circle cx="9.5" cy="10" r="2.3" stroke="#4c4c4c" strokeWidth={1.7} />
                <Path
                  d="M5.8 16.8c0-2 1.6-3.2 3.7-3.2s3.7 1.2 3.7 3.2"
                  stroke="#4c4c4c"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                />
              </Svg>
              <Txt style={styles.tabLabel}>Teacher</Txt>
            </TouchableOpacity>

            {/* Active Profile Tab */}
            <TouchableOpacity style={styles.tabItem} activeOpacity={0.7}>
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Circle cx="12" cy="12" r="9.5" stroke="#111827" strokeWidth={2.2} />
                <Circle cx="12" cy="9.5" r="3" fill="#111827" />
                <Path
                  d="M6.8 18.2c1.2-2.2 3.1-3.2 5.2-3.2s4 1 5.2 3.2"
                  stroke="#111827"
                  strokeWidth={2.1}
                  strokeLinecap="round"
                />
              </Svg>
              <Txt style={[styles.tabLabel, styles.tabLabelActive]}>Profile</Txt>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      {/* Language Picker Modal */}
      <Modal
        visible={langModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLangModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setLangModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Txt style={styles.modalTitle}>Select Language</Txt>
            {LANGUAGES.map((lang) => (
              <TouchableOpacity
                key={lang}
                style={styles.modalItem}
                onPress={() => {
                  setSelectedLanguage(lang);
                  setLangModalVisible(false);
                }}
              >
                <Txt
                  style={[
                    styles.modalItemText,
                    selectedLanguage === lang && styles.modalItemTextSelected,
                  ]}
                >
                  {lang}
                </Txt>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

function createStyles(s, windowWidth, insets, isTablet) {
  const sz = (n) => Math.round(n * s);
  const pad = isTablet ? 28 : Math.round(16 * s);

  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: '#ffffff',
    },
    safeArea: {
      flex: 1,
      backgroundColor: '#ffffff',
    },
    scroll: {
      flex: 1,
      backgroundColor: '#ffffff',
    },
    scrollContent: {
      paddingHorizontal: pad,
      paddingTop: sz(8),
      paddingBottom: sz(106) + insets.bottom,
      backgroundColor: '#ffffff',
    },
    responsiveWrapper: {
      width: '100%',
      maxWidth: 640,
      alignSelf: 'center',
    },
    searchPill: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#ffffff',
      borderRadius: 26,
      height: sz(46),
      paddingHorizontal: sz(18),
      marginBottom: sz(14),
      borderWidth: 1,
      borderColor: '#f1f5f9',
      ...Platform.select({
        ios: {
          shadowColor: '#0f172a',
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.06,
          shadowRadius: 10,
        },
        android: {
          elevation: 3,
        },
      }),
    },
    searchInput: {
      flex: 1,
      marginLeft: sz(10),
      fontSize: sz(14.5),
      color: '#111827',
      includeFontPadding: false,
    },
    profileCard: {
      backgroundColor: '#ffffff',
      borderRadius: sz(20),
      paddingHorizontal: sz(16),
      paddingVertical: sz(16),
      marginBottom: sz(16),
      borderWidth: 1,
      borderColor: '#e5e7eb',
      position: 'relative',
      ...Platform.select({
        ios: {
          shadowColor: '#0f172a',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.06,
          shadowRadius: 12,
        },
        android: {
          elevation: 3,
        },
      }),
    },
    cardEditPencilBtn: {
      position: 'absolute',
      top: sz(14),
      right: sz(14),
      zIndex: 5,
      padding: 4,
    },
    cardTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(12),
      marginBottom: sz(14),
    },
    avatarRingContainer: {
      width: sz(64),
      height: sz(64),
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    avatarPhotoWrap: {
      width: sz(54),
      height: sz(54),
      borderRadius: sz(27),
      overflow: 'hidden',
      backgroundColor: '#f1f5f9',
    },
    avatarPhoto: {
      width: '100%',
      height: '100%',
    },
    profileDetailsCol: {
      flex: 1,
      paddingRight: sz(22),
      gap: sz(2.5),
    },
    profileName: {
      fontSize: sz(15),
      fontWeight: '700',
      color: '#111827',
    },
    phoneRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(6),
    },
    flagEmoji: {
      fontSize: sz(14),
    },
    phoneText: {
      fontSize: sz(13),
      fontWeight: '500',
      color: '#4b5563',
    },
    emailText: {
      fontSize: sz(13),
      color: '#4b5563',
    },
    completionBlock: {
      marginBottom: sz(14),
    },
    completionTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    completionTitle: {
      fontSize: sz(13),
      fontWeight: '700',
      color: '#111827',
    },
    completionArrow: {
      fontSize: sz(13),
      fontWeight: '700',
      color: '#111827',
    },
    completionSub: {
      fontSize: sz(10.5),
      color: '#6b7280',
      marginTop: 2,
      marginBottom: sz(6),
    },
    completionBarRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(10),
    },
    completionTrack: {
      flex: 1,
      height: sz(7),
      borderRadius: 4,
      backgroundColor: '#e5e7eb',
      overflow: 'hidden',
    },
    completionFill: {
      width: '75%',
      height: '100%',
      borderRadius: 4,
      backgroundColor: '#00d287',
    },
    completionPercent: {
      fontSize: sz(12.5),
      fontWeight: '600',
      color: '#374151',
    },
    statsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: sz(4),
    },
    statCol: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(6),
    },
    statColWide: {
      flex: 1.45,
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(6),
      paddingHorizontal: sz(4),
    },
    statIcon: {
      width: sz(24),
      height: sz(24),
    },
    statTextCol: {
      flex: 1,
      minWidth: 0,
    },
    statLabel: {
      fontSize: sz(9.5),
      color: '#6b7280',
      fontWeight: '500',
    },
    statValue: {
      fontSize: sz(11),
      fontWeight: '700',
      color: '#111827',
    },
    colSeparator: {
      width: 1,
      height: sz(28),
      backgroundColor: '#e5e7eb',
      marginHorizontal: sz(4),
    },
    sectionWrapper: {
      marginBottom: sz(14),
    },
    sectionHeaderTitle: {
      fontSize: sz(13.5),
      fontWeight: '600',
      color: '#6b7280',
      marginBottom: sz(8),
      paddingLeft: sz(2),
    },
    optionsCard: {
      backgroundColor: '#ffffff',
      borderRadius: sz(18),
      borderWidth: 1,
      borderColor: '#e5e7eb',
      overflow: 'hidden',
      ...Platform.select({
        ios: {
          shadowColor: '#0f172a',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.04,
          shadowRadius: 8,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: sz(14),
      paddingVertical: sz(13),
      borderBottomWidth: 1,
      borderBottomColor: '#f1f5f9',
      gap: sz(8),
    },
    optionRowLast: {
      borderBottomWidth: 0,
    },
    optionLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(10),
    },
    optionLeftFlex: {
      flex: 1,
    },
    optionIconBox: {
      width: sz(24),
      alignItems: 'center',
      justifyContent: 'center',
    },
    optionLabel: {
      fontSize: sz(13.5),
      fontWeight: '500',
      color: '#4b5563',
    },
    optionRight: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: sz(6),
    },
    optionValue: {
      fontSize: sz(13),
      fontWeight: '600',
      color: '#111827',
      textAlign: 'right',
      flexShrink: 1,
    },
    standaloneCard: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#ffffff',
      borderRadius: sz(18),
      borderWidth: 1,
      borderColor: '#e5e7eb',
      paddingHorizontal: sz(16),
      paddingVertical: sz(14),
      marginBottom: sz(12),
      ...Platform.select({
        ios: {
          shadowColor: '#0f172a',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.04,
          shadowRadius: 8,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    standaloneLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: sz(12),
    },
    standaloneIcon: {
      width: sz(28),
      height: sz(28),
    },
    standaloneTitle: {
      fontSize: sz(15),
      fontWeight: '600',
      color: '#374151',
    },
    accountActionsCard: {
      backgroundColor: '#ffffff',
      borderRadius: sz(18),
      borderWidth: 1,
      borderColor: '#e5e7eb',
      overflow: 'hidden',
      marginTop: sz(2),
      ...Platform.select({
        ios: {
          shadowColor: '#0f172a',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.04,
          shadowRadius: 8,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    actionRow: {
      paddingHorizontal: sz(16),
      paddingVertical: sz(14),
      borderBottomWidth: 1,
      borderBottomColor: '#f1f5f9',
    },
    logoutText: {
      fontSize: sz(14.5),
      fontWeight: '600',
      color: '#ef4444',
    },
    deleteText: {
      fontSize: sz(14.5),
      fontWeight: '500',
      color: '#4b5563',
    },
    bottomBarContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      alignItems: 'center',
    },
    bottomBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      backgroundColor: '#ffffff',
      width: '92%',
      maxWidth: 460,
      height: 66,
      borderRadius: 33,
      paddingHorizontal: 6,
      borderWidth: 1,
      borderColor: '#f1f5f9',
      ...Platform.select({
        ios: {
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.09,
          shadowRadius: 14,
        },
        android: {
          elevation: 8,
        },
      }),
    },
    tabItem: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 3,
    },
    tabLabel: {
      fontSize: 11,
      fontWeight: '500',
      color: '#4c4c4c',
    },
    tabLabelActive: {
      color: '#111827',
      fontWeight: '700',
    },
    centerFabWrapper: {
      width: 64,
      alignItems: 'center',
      justifyContent: 'center',
    },
    centerFab: {
      width: 58,
      height: 58,
      borderRadius: 29,
      backgroundColor: '#ffffff',
      alignItems: 'center',
      justifyContent: 'center',
      ...Platform.select({
        ios: {
          shadowColor: '#0284c7',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.22,
          shadowRadius: 8,
        },
        android: {
          elevation: 6,
        },
      }),
    },
    fabImg: {
      width: 50,
      height: 50,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(15, 23, 42, 0.4)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    },
    modalCard: {
      width: '100%',
      backgroundColor: '#ffffff',
      borderRadius: 20,
      padding: 18,
    },
    modalTitle: {
      fontSize: 16.5,
      fontWeight: '700',
      color: '#111827',
      marginBottom: 10,
      textAlign: 'center',
    },
    modalItem: {
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: '#f1f5f9',
      alignItems: 'center',
    },
    modalItemText: {
      fontSize: 15,
      color: '#374151',
      fontWeight: '500',
    },
    modalItemTextSelected: {
      color: '#059669',
      fontWeight: '700',
    },
  });
}

