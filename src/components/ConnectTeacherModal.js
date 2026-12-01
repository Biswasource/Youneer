import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Image,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';

const SUBJECT_CHIPS = [
  'Maths',
  'Physics',
  'Urdu',
  'Chemistry',
  'Science',
  'Social Studies',
  'Art',
];

export default function ConnectTeacherModal({
  visible = false,
  tutor = {},
  availableCoins = 100,
  onClose,
  onConfirm,
}) {
  const insets = useSafeAreaInsets();
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [note, setNote] = useState('');
  const [walletExpanded, setWalletExpanded] = useState(true);

  const tutorName = tutor?.name || 'Ananya';
  const firstName = tutorName.split(' ')[0];
  const spendCoins = tutor?.coins || tutor?.connectCoins || 30;

  useEffect(() => {
    if (visible) {
      setSelectedSubjects([]);
      setNote('');
      setWalletExpanded(true);
    }
  }, [visible, tutor?.id]);

  const toggleSubject = (sub) => {
    setSelectedSubjects((prev) =>
      prev.includes(sub) ? prev.filter((item) => item !== sub) : [...prev, sub]
    );
  };

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm({
        tutor,
        selectedSubjects,
        note: note.trim(),
        coinsSpent: spendCoins,
      });
    } else if (onClose) {
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <TouchableOpacity
          style={styles.backdropTap}
          activeOpacity={1}
          onPress={onClose}
        />

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardWrap}
        >
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom + 14, 24) },
            ]}
          >
            {/* Top Grabber Handle */}
            <View style={styles.grabberRow}>
              <View style={styles.grabber} />
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              bounces={false}
            >
              {/* Heading */}
              <Text style={styles.title}>
                What would you like to ask your{'\n'}teacher?
              </Text>

              {/* Select your subjects */}
              <Text style={styles.sectionLabel}>Select your subjects</Text>
              <View style={styles.chipsWrap}>
                {SUBJECT_CHIPS.map((sub) => {
                  const isSelected = selectedSubjects.includes(sub);
                  return (
                    <TouchableOpacity
                      key={sub}
                      style={[
                        styles.subjectChip,
                        isSelected && styles.subjectChipSelected,
                      ]}
                      activeOpacity={0.75}
                      onPress={() => toggleSubject(sub)}
                    >
                      <Text
                        style={[
                          styles.subjectChipText,
                          isSelected && styles.subjectChipTextSelected,
                        ]}
                      >
                        {sub}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Add a note */}
              <Text style={styles.sectionLabel}>Add a note</Text>
              <View style={styles.noteBox}>
                <TextInput
                  style={styles.noteInput}
                  value={note}
                  onChangeText={setNote}
                  placeholder={`Or write your own message to ${firstName}`}
                  placeholderTextColor="#9ca3af"
                  multiline
                  textAlignVertical="top"
                />
              </View>

              {/* Wallet Balance Summary Card */}
              <View style={styles.walletCard}>
                <TouchableOpacity
                  style={styles.walletHeaderRow}
                  activeOpacity={0.75}
                  onPress={() => setWalletExpanded((prev) => !prev)}
                >
                  <View style={styles.walletTitleLeft}>
                    <Image
                      source={require('../../assets/profile_wallet_icon.png')}
                      style={styles.walletImgIcon}
                      resizeMode="contain"
                    />
                    <Text style={styles.walletTitle}>Wallet balance</Text>
                  </View>

                  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                    <Path
                      d={walletExpanded ? 'M6 9l6 6 6-6' : 'M6 15l6-6 6 6'}
                      stroke="#374151"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </TouchableOpacity>

                {walletExpanded && (
                  <View style={styles.walletBody}>
                    <Text style={styles.spendingLabel}>Spending</Text>
                    <View style={styles.spendingAmountRow}>
                      <Image
                        source={require('../../assets/coin1.png')}
                        style={styles.spendCoinImg}
                        resizeMode="contain"
                      />
                      <Text style={styles.spendingValue}>{spendCoins}</Text>
                    </View>

                    <View style={styles.availablePill}>
                      <Text style={styles.availableLabel}>Available: </Text>
                      <Image
                        source={require('../../assets/coin1.png')}
                        style={styles.availableCoinImg}
                        resizeMode="contain"
                      />
                      <Text style={styles.availableValue}>{availableCoins}</Text>
                    </View>
                  </View>
                )}
              </View>

              {/* Blue Info Notice */}
              <View style={styles.infoBanner}>
                <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
                  <Circle
                    cx="12"
                    cy="12"
                    r="9.5"
                    stroke="#2563eb"
                    strokeWidth={1.7}
                  />
                  <Path
                    d="M12 11v5M12 7.5h.01"
                    stroke="#2563eb"
                    strokeWidth={2}
                    strokeLinecap="round"
                  />
                </Svg>
                <Text style={styles.infoBannerText}>
                  {spendCoins} coins will be spent to connect with {firstName}.
                </Text>
              </View>

              {/* Primary CTA: Spend to connect */}
              <TouchableOpacity
                style={styles.spendBtn}
                activeOpacity={0.86}
                onPress={handleConfirm}
              >
                <Image
                  source={require('../../assets/coin1.png')}
                  style={styles.btnCoinImg}
                  resizeMode="contain"
                />
                <Text style={styles.spendBtnText}>Spend to connect</Text>
              </TouchableOpacity>

              {/* Cancel Link */}
              <TouchableOpacity
                style={styles.cancelRow}
                activeOpacity={0.7}
                onPress={onClose}
              >
                <Text style={styles.cancelText}>Cancel</Text>
                <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="#0f766e"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.58)',
    justifyContent: 'flex-end',
  },
  backdropTap: {
    flex: 1,
  },
  keyboardWrap: {
    width: '100%',
  },
  sheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 10,
    maxHeight: '90%',
  },
  grabberRow: {
    alignItems: 'center',
    marginBottom: 14,
  },
  grabber: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#cbd5e1',
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 25,
    marginBottom: 14,
  },
  sectionLabel: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 10,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  subjectChip: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  subjectChipSelected: {
    backgroundColor: '#ecfdf5',
    borderColor: '#10b981',
  },
  subjectChipText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#6b7280',
  },
  subjectChipTextSelected: {
    color: '#047857',
    fontWeight: '600',
  },
  noteBox: {
    borderWidth: 1.1,
    borderColor: '#e5e7eb',
    borderRadius: 14,
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 74,
    marginBottom: 14,
  },
  noteInput: {
    fontSize: 12.5,
    color: '#111827',
    minHeight: 54,
    includeFontPadding: false,
  },
  walletCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    padding: 14,
    marginBottom: 12,
  },
  walletHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  walletTitleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  walletImgIcon: {
    width: 22,
    height: 22,
  },
  walletTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#111827',
  },
  walletBody: {
    alignItems: 'center',
    marginTop: 10,
  },
  spendingLabel: {
    fontSize: 11.5,
    color: '#6b7280',
    marginBottom: 4,
  },
  spendingAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  spendCoinImg: {
    width: 26,
    height: 26,
  },
  spendingValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
  },
  availablePill: {
    marginTop: 10,
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 7.5,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  availableLabel: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '500',
  },
  availableCoinImg: {
    width: 16,
    height: 16,
  },
  availableValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 14,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 11.5,
    fontWeight: '500',
    color: '#1e40af',
  },
  spendBtn: {
    backgroundColor: '#133134',
    borderRadius: 26,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  btnCoinImg: {
    width: 19,
    height: 19,
  },
  spendBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#ffffff',
  },
  cancelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 12,
    paddingVertical: 4,
  },
  cancelText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#0f766e',
  },
});

