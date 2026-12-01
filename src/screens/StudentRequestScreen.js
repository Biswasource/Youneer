import React from 'react';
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

export default function StudentRequestScreen({
  request = {},
  onBack,
  onConnect,
  onHowCoinsWork,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const studentName = request.studentName || 'Zain Ahmed';
  const school = request.school || 'Amman Academy';
  const board = request.board || 'CBSE';
  const grade = request.grade || 'GRADE 9';
  const age = request.age || 'AGE 13';
  const subjects = request.subjects || 'Maths, English & Science';
  const tutoringType = request.tutoringType || 'Online tutoring · Part time';
  const yourRate = request.yourRate || '₹4,000 / month';
  const studentOffer = request.studentOffer || '₹3,500 / month';
  const whyConnect =
    request.whyConnect ||
    "I'm looking for help with maths, English and science, especially building confidence with maths.";
  const preferences =
    request.preferences || 'Online · Hindi & English · Part time';
  const coinsToConnect = request.coinsToConnect || 59;
  const availableCoins = request.availableCoins || 100;
  const remainingCoins = availableCoins - coinsToConnect;

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Atmospheric Cloud & Sky Header Background */}
      <View style={styles.backgroundContainer} pointerEvents="none">
        <Image
          source={require('../../assets/homeback.png')}
          style={styles.backgroundImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(255, 255, 255, 0.45)', '#ffffff']}
          locations={[0.0, 0.4, 0.78]}
          style={styles.backgroundFade}
        />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Header Bar: Back, Title, Notification Bell */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={34} />
          <Text style={styles.headerTitle}>Student Request</Text>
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
          {/* Main Title & Subtitle */}
          <Text style={styles.mainTitle}>Online tutoring request</Text>
          <Text style={styles.metaSubtitle}>Posted 4 hours ago · Jordan</Text>

          {/* Green-Tinted Request Summary Card */}
          <View style={styles.summaryCard}>
            <Text style={styles.gradeAgeBadges}>
              {grade} · {age}
            </Text>
            <Text style={styles.subjectsTitle}>{subjects}</Text>
            <Text style={styles.tutoringTypeSubtitle}>{tutoringType}</Text>
            <Text style={styles.studentDetailsLine}>
              {studentName} · {school} · {board}
            </Text>
          </View>

          {/* Rate vs Offer Comparison Row */}
          <View style={styles.rateComparisonRow}>
            <View style={styles.rateCol}>
              <Text style={styles.rateLabel}>Your rate</Text>
              <Text style={styles.rateValue}>{yourRate}</Text>
            </View>

            <View style={styles.rateCol}>
              <Text style={styles.rateLabel}>Student offer</Text>
              <Text style={[styles.rateValue, styles.offerValue]}>
                {studentOffer}
              </Text>
            </View>
          </View>

          {/* Why they want to connect Section */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeader}>Why they want to connect</Text>
            <Text style={styles.sectionBody}>{whyConnect}</Text>
          </View>

          {/* Teaching preferences Section */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeader}>Teaching preferences</Text>
            <Text style={styles.sectionBody}>{preferences}</Text>
          </View>

          {/* 59 coins to connect Card */}
          <View style={styles.coinsCard}>
            <Text style={styles.coinsTitle}>{coinsToConnect} coins to connect</Text>
            <Text style={styles.coinsSubtitle}>
              {availableCoins} available · {remainingCoins} left after connecting
            </Text>
            <TouchableOpacity
              onPress={onHowCoinsWork || (() => alert('Coins are used to connect and unlock student messaging.'))}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.coinsLink}>How coins work ›</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Bottom Connect Action Button */}
        <View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <ContinueButton
            title={`Connect · ${coinsToConnect} coins`}
            onPress={onConnect}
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
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 240,
    overflow: 'hidden',
  },
  backgroundImage: {
    width: '100%',
    height: 240,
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
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 12 : 6,
    paddingBottom: 12,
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
    paddingTop: 8,
  },
  mainTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.4,
    marginBottom: 4,
  },
  metaSubtitle: {
    fontSize: 13.5,
    color: '#64748b',
    marginBottom: 18,
  },
  summaryCard: {
    backgroundColor: '#f0fdf4',
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: '#dcfce7',
    padding: 18,
    marginBottom: 20,
  },
  gradeAgeBadges: {
    fontSize: 11,
    fontWeight: '800',
    color: '#15803d',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  subjectsTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.2,
    marginBottom: 4,
  },
  tutoringTypeSubtitle: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 16,
  },
  studentDetailsLine: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#0f172a',
  },
  rateComparisonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  rateCol: {
    flex: 1,
  },
  rateLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 3,
  },
  rateValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  offerValue: {
    color: '#0a7a50',
  },
  sectionBlock: {
    marginBottom: 22,
  },
  sectionHeader: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 6,
  },
  sectionBody: {
    fontSize: 13.5,
    color: '#64748b',
    lineHeight: 20,
  },
  coinsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    padding: 16,
    marginBottom: 20,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  coinsTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0f172a',
  },
  coinsSubtitle: {
    fontSize: 12.5,
    color: '#64748b',
    marginTop: 2,
    marginBottom: 12,
  },
  coinsLink: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#059669',
  },
  bottomBarContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: '#ffffff',
  },
});

