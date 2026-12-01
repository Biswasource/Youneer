import React, { useState } from 'react';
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
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';
import ContinueButton from '../components/ContinueButton';

export default function ConnectStudentScreen({
  student = {},
  onBack,
  onNotNow,
  onConfirm,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const [imageError, setImageError] = useState(false);

  const studentName = student.name || 'Zain Ahmed';
  const coinsCost = student.coins ? student.coins.replace(/[^0-9]/g, '') : '59';
  const initialBalance = 100;
  const remainingBalance = initialBalance - parseInt(coinsCost || '59', 10);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Navigation Bar: Back Button, Title, Notification Bell */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={34} />
          <Text style={styles.headerTitle}>Connect To Student</Text>
          <NotificationButton onPress={() => alert('No new notifications')} size={34} />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: 110 + insets.bottom },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {/* Student Circular Avatar */}
          <View style={styles.avatarCenterContainer}>
            <View style={styles.avatarWrapper}>
              <Image
                source={
                  student.localAvatar
                    ? student.localAvatar
                    : imageError
                      ? require('../../assets/avatar_teacher_hd.png')
                      : { uri: student.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' }
                }
                onError={() => setImageError(true)}
                style={styles.avatarImage}
                resizeMode="cover"
              />
            </View>
          </View>

          {/* Title & Subtitle */}
          <Text style={styles.titleText}>Connect with {studentName}?</Text>
          <Text style={styles.subtitleText}>
            Start a conversation with this student.
          </Text>

          {/* Connection Cost Card */}
          <View style={styles.costCard}>
            <View style={styles.costRow}>
              <Image
                source={require('../../assets/coin.png')}
                style={styles.coinIcon}
                resizeMode="contain"
              />
              <View style={styles.costDetails}>
                <Text style={styles.costAmountText}>{coinsCost} coins</Text>
                <Text style={styles.costLabel}>Connection cost</Text>
              </View>
            </View>

            <Text style={styles.balanceExampleText}>
              Example balance: {initialBalance} → {remainingBalance} coins
            </Text>
          </View>

          {/* Notice below card */}
          <Text style={styles.noticeText}>
            Coins are deducted when you confirm.
          </Text>

          {/* Not Now Outline Button */}
          <TouchableOpacity
            style={styles.notNowButton}
            activeOpacity={0.7}
            onPress={onNotNow || onBack}
          >
            <Text style={styles.notNowText}>Not now</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Bottom Confirm Action Button */}
        <View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <ContinueButton
            title={`Confirm  ·  ${coinsCost} coins`}
            onPress={onConfirm}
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
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 12 : 6,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.3,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  avatarCenterContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  avatarWrapper: {
    width: 86,
    height: 86,
    borderRadius: 43,
    overflow: 'hidden',
    backgroundColor: '#e2e8f0',
    borderWidth: 2,
    borderColor: '#f1f5f9',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  titleText: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0f172a',
    textAlign: 'center',
    letterSpacing: -0.3,
    marginBottom: 6,
  },
  subtitleText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 24,
  },
  costCard: {
    backgroundColor: '#f0fdf4',
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: '#dcfce7',
    padding: 16,
    marginBottom: 14,
  },
  costRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  coinIcon: {
    width: 32,
    height: 32,
    marginRight: 12,
  },
  costDetails: {
    flex: 1,
  },
  costAmountText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
  },
  costLabel: {
    fontSize: 12.5,
    color: '#64748b',
    marginTop: 2,
  },
  balanceExampleText: {
    fontSize: 12.5,
    color: '#64748b',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#e2f5ea',
  },
  noticeText: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'left',
    paddingHorizontal: 4,
    marginBottom: 28,
  },
  notNowButton: {
    alignSelf: 'center',
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 36,
  },
  notNowText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0a7a50',
  },
  bottomBarContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: '#ffffff',
  },
});

