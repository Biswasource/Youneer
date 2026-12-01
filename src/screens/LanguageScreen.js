import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Platform,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import ProgressBar from '../components/ProgressBar';
import BackButton from '../components/BackButton';

export default function LanguageScreen({ onBack, onSelectLanguage, onContinue }) {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  const handleSelect = (lang) => {
    setSelectedLanguage(lang);
    if (onSelectLanguage) {
      onSelectLanguage(lang);
    }
    if (onContinue) {
      // Smooth immediate transition upon selecting language
      setTimeout(() => {
        onContinue(lang);
      }, 180);
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Atmospheric sky gradient at the top */}
      <LinearGradient
        colors={['#ccebfa', '#e8f6fe', '#f8fcff', '#ffffff']}
        locations={[0.0, 0.18, 0.38, 0.6]}
        style={styles.backgroundGradient}
      />

      <SafeAreaView style={styles.safeArea}>
        {/* Top Navigation Bar: Back Button & 3-Step Progress */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={32} />

          {/* 3-Step Progress Bar (Step 1 of 3 Active) */}
          <ProgressBar step={1} style={styles.progressContainer} />
        </View>

        {/* Branding & Main Content Scrollable for all screen heights */}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 3D Glowing Orb */}
          <View style={styles.orbWrapper}>
            <Image
              source={require('../../assets/Logo.png')}
              style={styles.orb}
              resizeMode="contain"
            />
          </View>

          {/* Youneer Brand Wordmark */}
          <Image
            source={require('../../assets/youneer_logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* Subheading */}
          <Text
            style={styles.subheading}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            Welcome to Youneer
          </Text>

          {/* Main Title */}
          <Text
            style={styles.mainTitle}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
          >
            Select your preferred language{'\n'}to get started
          </Text>

          {/* Language Selection Cards (2 Columns) */}
          <View style={styles.cardsRow}>
            {/* English Card */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => handleSelect('en')}
              style={[
                styles.card,
                selectedLanguage === 'en' && styles.cardSelected,
              ]}
            >
              <View style={styles.cardTop}>
                <Text
                  style={styles.cardGreetingEn}
                  adjustsFontSizeToFit
                  minimumFontScale={0.85}
                >
                  Hey,{'\n'}Nice to meet you !
                </Text>
              </View>

              <View style={styles.cardBottomRow}>
                <Text
                  style={[
                    styles.cardLanguageLabel,
                    selectedLanguage === 'en' && styles.cardLanguageLabelSelected,
                  ]}
                  numberOfLines={1}
                >
                  English
                </Text>

                <View
                  style={[
                    styles.arrowCircle,
                    selectedLanguage === 'en' && styles.arrowCircleSelected,
                  ]}
                >
                  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M5 12h14M12 5l7 7-7 7"
                      stroke={selectedLanguage === 'en' ? '#ffffff' : '#94A3B8'}
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </View>
              </View>
            </TouchableOpacity>

            {/* Arabic Card */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => handleSelect('ar')}
              style={[
                styles.card,
                selectedLanguage === 'ar' && styles.cardSelected,
              ]}
            >
              <View style={styles.cardTop}>
                <Text
                  style={styles.cardGreetingAr}
                  adjustsFontSizeToFit
                  minimumFontScale={0.85}
                >
                  السَّلَامُ عَلَيْكُمْ،{'\n'}تشرفت بمعرفتك
                </Text>
              </View>

              <View style={styles.cardBottomRowAr}>
                <View
                  style={[
                    styles.arrowCircle,
                    selectedLanguage === 'ar' && styles.arrowCircleSelected,
                  ]}
                >
                  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M5 12h14M12 5l7 7-7 7"
                      stroke={selectedLanguage === 'ar' ? '#ffffff' : '#94A3B8'}
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </View>

                <Text
                  style={[
                    styles.cardLanguageLabelAr,
                    selectedLanguage === 'ar' && styles.cardLanguageLabelSelected,
                  ]}
                  numberOfLines={1}
                >
                  عَرَبِي
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    height: '45%',
  },
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  progressContainer: {
    marginLeft: 14,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
    flexGrow: 1,
  },
  orbWrapper: {
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  orb: {
    width: 82,
    height: 82,
  },
  logo: {
    width: 118,
    height: 25.1, // Aspect ratio 4.69
    tintColor: '#076d49',
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  subheading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#18181b',
    marginBottom: 6,
    letterSpacing: 0.1,
  },
  mainTitle: {
    fontSize: 23,
    lineHeight: 31,
    fontWeight: '400',
    color: '#71717a',
    marginBottom: 28,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    flex: 1,
    minHeight: 142,
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: '#e4e4e7',
    borderRadius: 18,
    padding: 14,
    justifyContent: 'space-between',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  cardSelected: {
    borderColor: '#10b981',
    backgroundColor: '#f6fef9',
    borderWidth: 2,
    ...Platform.select({
      ios: {
        shadowColor: '#10b981',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  cardTop: {
    flex: 1,
  },
  cardGreetingEn: {
    fontSize: 15,
    fontWeight: '600',
    color: '#18181b',
    lineHeight: 21,
  },
  cardGreetingAr: {
    fontSize: 15,
    fontWeight: '700',
    color: '#18181b',
    lineHeight: 23,
    textAlign: 'right',
  },
  cardBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
  },
  cardBottomRowAr: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
  },
  cardLanguageLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#71717a',
  },
  cardLanguageLabelAr: {
    fontSize: 15,
    fontWeight: '600',
    color: '#71717a',
    textAlign: 'right',
  },
  cardLanguageLabelSelected: {
    color: '#076d49',
    fontWeight: '700',
  },
  arrowCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  arrowCircleSelected: {
    borderColor: '#10b981',
    backgroundColor: '#10b981',
  },
});

