import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  Platform,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import ContinueButton from '../components/ContinueButton';
import ProgressBar from '../components/ProgressBar';
import BackButton from '../components/BackButton';

export default function TeacherApprovalScreen({
  accountData = {},
  onBack,
  onContinue,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  const schoolName = accountData.schoolName || 'Amman Academy';
  const fullName = accountData.fullName || 'Meera Sharma';

  const handleContinue = () => {
    if (onContinue) {
      onContinue(accountData);
    } else {
      alert('Welcome! Your teacher profile is active.');
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Atmospheric sky gradient at the top */}
      <LinearGradient
        colors={['#ccebfa', '#e8f6fe', '#f8fcff', '#ffffff']}
        locations={[0.0, 0.16, 0.35, 0.55]}
        style={styles.backgroundGradient}
      />

      {/* Faint orb watermark in the bottom-right background */}
      <Image
        source={require('../../assets/Logo.png')}
        style={styles.watermarkOrb}
        resizeMode="contain"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Navigation Bar: Back Button & 3-Step Progress */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={32} />
          <ProgressBar step={3} style={styles.progressContainer} />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Title */}
          <Text style={styles.title}>School approval</Text>
          <Text style={styles.subtitle}>Your teacher account is ready to use.</Text>

          {/* School Approval Card */}
          <View style={styles.approvalCard}>
            {/* Approval Pending Tag */}
            <View style={styles.pendingBadge}>
              <View style={styles.pendingDot} />
              <Text style={styles.pendingBadgeText}>Approval pending</Text>
            </View>

            {/* School Name */}
            <Text style={styles.schoolTitle}>{schoolName}</Text>

            {/* School Note */}
            <Text style={styles.schoolDescription}>
              We've asked your school to confirm that you teach there.
            </Text>

            {/* Card Divider Line */}
            <View style={styles.cardDivider} />

            {/* Badge Preview Section */}
            <View style={styles.badgePreviewHeader}>
              <View style={styles.checkIconWrapper}>
                <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M20 6L9 17l-5-5"
                    stroke="#059669"
                    strokeWidth={2.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </View>
              <Text style={styles.badgePreviewTitle}>
                Badge preview · after approval
              </Text>
            </View>

            {/* Verified Name Row */}
            <View style={styles.verifiedRow}>
              <Text style={styles.verifiedName}>{fullName}</Text>
              <View style={styles.verifiedPill}>
                <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M20 6L9 17l-5-5"
                    stroke="#059669"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            </View>
          </View>

          {/* Status Subtext below card */}
          <Text style={styles.statusNote}>
            You can use all features while you wait.
          </Text>
        </ScrollView>

        {/* Bottom Section: Continue Button */}
        <View
          style={[
            styles.bottomContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <ContinueButton
            title="Continue"
            disabled={false}
            onPress={handleContinue}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 280,
  },
  watermarkOrb: {
    position: 'absolute',
    bottom: -30,
    right: -40,
    width: 250,
    height: 250,
    opacity: 0.05,
    transform: [{ rotate: '15deg' }],
  },
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 12 : 6,
    paddingBottom: 8,
  },
  progressContainer: {
    flex: 1,
    marginLeft: 16,
    marginRight: 4,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.4,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14.5,
    fontWeight: '400',
    color: '#64748b',
    marginBottom: 24,
  },
  approvalCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    padding: 20,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  pendingBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 12,
  },
  pendingDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#d97706',
    marginRight: 6,
  },
  pendingBadgeText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#b45309',
  },
  schoolTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
    letterSpacing: -0.2,
  },
  schoolDescription: {
    fontSize: 13.5,
    color: '#64748b',
    lineHeight: 20,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginVertical: 16,
  },
  badgePreviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  checkIconWrapper: {
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgePreviewTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 24,
    gap: 8,
  },
  verifiedName: {
    fontSize: 13.5,
    color: '#475569',
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  verifiedText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#059669',
  },
  statusNote: {
    fontSize: 14,
    fontWeight: '600',
    color: '#059669',
    marginTop: 22,
    paddingHorizontal: 2,
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 10 : 18,
    backgroundColor: '#ffffff',
  },
});

