import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  Platform,
  Animated,
  useWindowDimensions,
  ScrollView,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import ContinueButton from './ContinueButton';
import ConfettiCannon from './ConfettiCannon';

export default function RewardModal({
  visible = true,
  onClose,
  onClaim,
  coins = 100,
  userProfile = {},
}) {
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const cardScale = useRef(new Animated.Value(0.85)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      cardScale.setValue(0.85);
      cardOpacity.setValue(0);
      Animated.parallel([
        Animated.spring(cardScale, {
          toValue: 1,
          friction: 6,
          tension: 65,
          useNativeDriver: true,
        }),
        Animated.timing(cardOpacity, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const avatarSource =
    userProfile.profileType === 'teacher'
      ? require('../../assets/teacher.png')
      : userProfile.studentGender === 'girl' || userProfile.studentAvatarIndex === 1
        ? require('../../assets/girl.png')
        : require('../../assets/avatar_student_hd.png');

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        {/* Celebratory Confetti Shower */}
        <ConfettiCannon active={visible} />

        <ScrollView
          contentContainerStyle={styles.scrollOverlay}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <Animated.View
            style={[
              styles.contentContainer,
              {
                opacity: cardOpacity,
                transform: [{ scale: cardScale }],
              },
            ]}
          >
            {/* Golden Shine Rays behind the avatar medallion */}
            <Image
              source={require('../../assets/shine.png')}
              style={styles.sunburstRays}
              resizeMode="contain"
            />

            {/* White Card */}
            <View style={styles.card}>
              {/* Top Avatar Medallion */}
              <View style={styles.avatarMedallion}>
                <View style={styles.avatarInner}>
                  <Image
                    source={avatarSource}
                    style={styles.avatarImage}
                    resizeMode="contain"
                  />
                </View>
              </View>

              {/* Title */}
              <Text style={styles.title} adjustsFontSizeToFit minimumFontScale={0.85}>
                Congratulations your{'\n'}profile has been created
              </Text>

              {/* Subtitle */}
              <Text style={styles.subtitle}>
                Congratulations you have{'\n'}earned {coins} coins
              </Text>

              {/* 3D Gold Coins Pile */}
              <Image
                source={require('../../assets/coins_pile_hd.png')}
                style={styles.coinsPile}
                resizeMode="contain"
              />

              {/* Tactile 3D 'Claim your 100 coins' Button */}
              <View style={styles.claimButtonContainer}>
                <ContinueButton
                  title={`Claim your ${coins} coins`}
                  hasArrow={false}
                  showOuterTray={true}
                  onPress={() => {
                    if (onClaim) {
                      onClaim();
                    } else if (onClose) {
                      onClose();
                    }
                  }}
                />
              </View>
            </View>

            {/* Bottom Close 'X' Button */}
            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
              activeOpacity={0.7}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M18 6L6 18M6 6l12 12"
                  stroke="#ffffff"
                  strokeWidth={2.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.76)', // Darkened overlay
  },
  scrollOverlay: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 100,
    paddingBottom: 28,
  },
  contentContainer: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    position: 'relative',
  },
  sunburstRays: {
    position: 'absolute',
    top: -132,
    width: 290,
    height: 170,
    opacity: 0.98,
    zIndex: 1,
  },
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 46,
    paddingBottom: 22,
    alignItems: 'center',
    position: 'relative',
    zIndex: 2,
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  avatarMedallion: {
    position: 'absolute',
    top: -38,
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
    ...Platform.select({
      ios: {
        shadowColor: '#eab308',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  avatarInner: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    overflow: 'hidden',
  },
  avatarImage: {
    width: 64,
    height: 74,
    marginTop: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#18181b',
    textAlign: 'center',
    lineHeight: 23,
    letterSpacing: -0.2,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13.5,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 10,
  },
  coinsPile: {
    width: '55%',
    maxWidth: 175,
    maxHeight: 125,
    aspectRatio: 175 / 125,
    marginVertical: 10,
  },
  claimButtonContainer: {
    width: '100%',
    marginTop: 8,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.45)',
  },
});

