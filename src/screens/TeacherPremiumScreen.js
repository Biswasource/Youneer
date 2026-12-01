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

export default function TeacherPremiumScreen({
  onBack,
  onExplorePlans,
  onMaybeLater,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const comparisonRows = [
    { benefit: 'No ads', free: 'Ads', premium: 'No ads' },
    { benefit: 'Student connections', free: 'Up to 2', premium: 'Unlimited' },
    { benefit: 'Learning', free: 'Limited', premium: 'Unlimited' },
    { benefit: 'Nir AI', free: '—', premium: 'Included' },
    { benefit: 'Coin refills', free: 'Standard', premium: 'Lower cost' },
  ];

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
          locations={[0.0, 0.38, 0.75]}
          style={styles.backgroundFade}
        />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Header Bar */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={34} />
          <Text style={styles.headerTitle}>Premium</Text>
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
          <Text style={styles.mainTitleLight}>Do more with</Text>
          <Text style={styles.mainTitleGreen}>Youneer Premium</Text>
          <Text style={styles.subtitleText}>
            Teach, connect and learn with fewer limits.
          </Text>

          {/* Comparison Table */}
          <View style={styles.tableContainer}>
            {/* Table Column Headers */}
            <View style={styles.tableHeaderRow}>
              <Text style={[styles.colHeader, styles.benefitsCol]}>Benefits</Text>
              <View style={styles.freeHeaderCol}>
                <Text style={styles.freeHeaderText}>Free</Text>
              </View>
              <View style={styles.premiumHeaderCol}>
                <Text style={styles.premiumHeaderText}>Premium</Text>
              </View>
            </View>

            {/* Table Rows */}
            {comparisonRows.map((row, idx) => (
              <View key={idx} style={styles.tableDataRow}>
                {/* Benefit Label */}
                <View style={styles.benefitsCol}>
                  <Text style={styles.benefitText}>{row.benefit}</Text>
                </View>

                {/* Free Value */}
                <View style={styles.freeDataCol}>
                  <Text style={styles.freeDataText}>{row.free}</Text>
                </View>

                {/* Premium Value */}
                <View style={styles.premiumDataCol}>
                  <Text style={styles.premiumDataText}>{row.premium}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Maybe Later Link */}
          <TouchableOpacity
            style={styles.maybeLaterBtn}
            onPress={onMaybeLater || onBack}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.maybeLaterText}>Maybe later</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Bottom Explore Plans Action Button */}
        <View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <ContinueButton
            title="Explore plans"
            onPress={onExplorePlans}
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
  mainTitleLight: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.4,
  },
  mainTitleGreen: {
    fontSize: 24,
    fontWeight: '800',
    color: '#059669',
    letterSpacing: -0.4,
    marginTop: 2,
    marginBottom: 6,
  },
  subtitleText: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 24,
  },
  tableContainer: {
    marginBottom: 28,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  colHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  benefitsCol: {
    flex: 1.3,
    paddingRight: 6,
  },
  freeHeaderCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    paddingVertical: 10,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  freeHeaderText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
  premiumHeaderCol: {
    flex: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dcfce7',
    paddingVertical: 10,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    marginLeft: 6,
  },
  premiumHeaderText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#15803d',
  },
  tableDataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingVertical: 4,
  },
  benefitText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0f172a',
    lineHeight: 18,
  },
  freeDataCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    paddingVertical: 14,
  },
  freeDataText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#64748b',
  },
  premiumDataCol: {
    flex: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dcfce7',
    paddingVertical: 14,
    marginLeft: 6,
  },
  premiumDataText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#15803d',
  },
  maybeLaterBtn: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  maybeLaterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  bottomBarContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: '#ffffff',
  },
});

