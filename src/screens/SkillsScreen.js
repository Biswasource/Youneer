import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
  ScrollView,
  Modal,
  KeyboardAvoidingView,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Text as SvgText } from 'react-native-svg';
import BackButton from '../components/BackButton';
import ProgressBar from '../components/ProgressBar';
import ContinueButton from '../components/ContinueButton';

const STANDARDIZED_TESTS = [
  'GMAT',
  'GRE',
  'IELTS',
  'TOEFL',
  'PTE Academic',
  'Duolingo English Test',
  'STEP',
  'Cambridge English',
];

const SAMPLE_CERT_FILES = [
  'Mathematics_Olympiad.pdf',
  'Science_Fair_Winner.pdf',
  'Python_Bootcamp_Certificate.pdf',
  'Debate_Championship.pdf',
];

function PdfFileIcon({ size = 20 }) {
  return (
    <Svg width={size} height={size * 1.1} viewBox="0 0 22 24" fill="none">
      <Path
        d="M3 2C2.45 2 2 2.45 2 3v18c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V7.5L14.5 2H3z"
        fill="#dc2626"
      />
      <Path d="M14.5 2v4.5c0 .55.45 1 1 1H20L14.5 2z" fill="#fca5a5" />
      <SvgText
        x="11"
        y="16.8"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="6.5"
        fontWeight="bold"
      >
        PDF
      </SvgText>
    </Svg>
  );
}

function RatingMeter({ score = 7, max = 10 }) {
  const bars = Array.from({ length: max }, (_, i) => i + 1);
  const activeCount = Math.round(score);

  return (
    <View style={styles.meterContainer}>
      {bars.map((barNum) => {
        const isActive = barNum <= activeCount;
        return (
          <View
            key={barNum}
            style={[
              styles.meterBar,
              isActive ? styles.meterBarActive : styles.meterBarInactive,
            ]}
          />
        );
      })}
    </View>
  );
}

export default function SkillsScreen({
  userProfile = {},
  onBack,
  onContinue,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const [skills, setSkills] = useState(
    Array.isArray(userProfile.skills) ? userProfile.skills : []
  );

  const [newSkillText, setNewSkillText] = useState('');
  const [newSkillScore, setNewSkillScore] = useState('7');

  const [certificates, setCertificates] = useState(
    Array.isArray(userProfile.certificates) ? userProfile.certificates : []
  );

  const [certInputText, setCertInputText] = useState('');
  const [certPickerVisible, setCertPickerVisible] = useState(false);
  const [selectedTests, setSelectedTests] = useState(
    Array.isArray(userProfile.takenTests) ? userProfile.takenTests : []
  );
  const [errors, setErrors] = useState({});

  const clearError = (field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
  };

  const toggleTest = (testName) => {
    setSelectedTests((prev) =>
      prev.includes(testName)
        ? prev.filter((item) => item !== testName)
        : [...prev, testName]
    );
  };

  // Add new skill (max 5)
  const handleAddSkill = () => {
    if (!newSkillText.trim() || skills.length >= 5) return;
    const scoreVal = parseFloat(newSkillScore) || 7;
    const newEntry = {
      id: Date.now().toString(),
      name: newSkillText.trim(),
      score: Math.min(Math.max(scoreVal, 1), 10),
    };
    setSkills((prev) => [...prev, newEntry]);
    setNewSkillText('');
    clearError('skills');
  };

  // Remove a skill
  const handleRemoveSkill = (id) => {
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  // Add certificate (max 3)
  const handleAddCertificate = (overrideName) => {
    const raw = typeof overrideName === 'string' ? overrideName : certInputText;
    if (!raw.trim() || certificates.length >= 3) return;
    const name = raw.trim().toLowerCase().endsWith('.pdf')
      ? raw.trim()
      : `${raw.trim()}.pdf`;
    setCertificates((prev) => [...prev, { id: Date.now().toString(), name }]);
    clearError('certificates');
    if (typeof overrideName !== 'string') {
      setCertInputText('');
    }
    setCertPickerVisible(false);
  };

  // Remove certificate
  const handleRemoveCertificate = (id) => {
    setCertificates((prev) => prev.filter((c) => c.id !== id));
  };

  const isMaxSkills = skills.length >= 5;
  const isMaxCertificates = certificates.length >= 3;

  const handleContinue = () => {
    let finalSkills = [...skills];
    if (newSkillText.trim() && finalSkills.length < 5) {
      const scoreVal = parseFloat(newSkillScore) || 7;
      finalSkills.push({
        id: `${Date.now()}_skill`,
        name: newSkillText.trim(),
        score: Math.min(Math.max(scoreVal, 1), 10),
      });
      setSkills(finalSkills);
      setNewSkillText('');
    }

    let finalCertificates = [...certificates];
    if (certInputText.trim() && finalCertificates.length < 3) {
      const name = certInputText.trim().toLowerCase().endsWith('.pdf')
        ? certInputText.trim()
        : `${certInputText.trim()}.pdf`;
      finalCertificates.push({ id: `${Date.now()}_cert`, name });
      setCertificates(finalCertificates);
      setCertInputText('');
    }

    const nextErrors = {};
    if (finalSkills.length === 0) {
      nextErrors.skills = 'Please add at least one skill';
    }
    if (finalCertificates.length === 0) {
      nextErrors.certificates = 'Please add at least one certification';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (onContinue) {
      onContinue({
        skills: finalSkills,
        certificates: finalCertificates,
        takenTests: selectedTests,
      });
    } else if (onBack) {
      onBack();
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Atmospheric Sky Gradient at Top */}
      <LinearGradient
        colors={['#ccebfa', '#e8f6fe', '#f8fcff', '#ffffff']}
        locations={[0.0, 0.16, 0.35, 0.55]}
        style={styles.backgroundGradient}
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Header: Back Button & 3-Step Progress Bar (Step 2 Active) */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={32} />

          {/* 3-Step Progress Indicator (Step 2 Active) */}
          <ProgressBar step={2} style={styles.progressContainer} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Screen Main Title */}
            <Text style={styles.screenTitle}>Completing Profile</Text>

            {Object.keys(errors).length > 0 && (
              <View style={styles.errorBanner}>
                <Text style={styles.errorBannerText}>
                  Please complete all required sections marked with *
                </Text>
              </View>
            )}

            {/* Section: Skills */}
            <Text style={styles.sectionHeader}>Skills</Text>

            {/* Sub-label: What skills do you already have? (Top 5) */}
            <Text style={styles.fieldLabel}>
              What skills do you already have? (Top 5){' '}
              <Text style={styles.asterisk}>*</Text>
            </Text>

            {/* Skill Input Box */}
            <View style={[styles.inputBox, errors.skills && styles.inputBoxError]}>
              <TextInput
                style={[
                  styles.textInput,
                  (isMaxSkills || !newSkillText) && styles.italicInput,
                ]}
                value={isMaxSkills ? '' : newSkillText}
                onChangeText={(val) => {
                  setNewSkillText(val);
                  if (val.trim()) clearError('skills');
                }}
                placeholder={
                  isMaxSkills
                    ? 'to add more, please delete some items.'
                    : 'add your skills'
                }
                placeholderTextColor="#9ca3af"
                editable={!isMaxSkills}
                onSubmitEditing={handleAddSkill}
              />
              {!isMaxSkills && (
                <TouchableOpacity
                  style={styles.plusIconButton}
                  activeOpacity={0.7}
                  onPress={handleAddSkill}
                >
                  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M12 5v14M5 12h14"
                      stroke="#64748b"
                      strokeWidth={2}
                      strokeLinecap="round"
                    />
                  </Svg>
                </TouchableOpacity>
              )}
            </View>
            {!!errors.skills && (
              <Text style={styles.errorText}>{errors.skills}</Text>
            )}

            {/* Skills Numbered List with Rating Meter & Delete */}
            <View style={styles.skillsListContainer}>
              {skills.map((skill, index) => (
                <View key={skill.id} style={styles.skillRow}>
                  {/* Left: Number + Skill Name */}
                  <View style={styles.skillInfoLeft}>
                    <Text
                      style={styles.skillNameText}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      {index + 1}. {skill.name}
                    </Text>

                    {/* Score Badge [ 6 / 10 ] */}
                    <View style={styles.scoreBadge}>
                      <Text style={styles.scoreBadgeText}>
                        {skill.score} / 10
                      </Text>
                    </View>
                  </View>

                  {/* Right: 10-Segment Rating Meter + (x) Delete Icon */}
                  <View style={styles.skillRowRight}>
                    <RatingMeter score={skill.score} max={10} />

                    {/* Delete Icon (x) in Circle */}
                    <TouchableOpacity
                      activeOpacity={0.65}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      onPress={() => handleRemoveSkill(skill.id)}
                    >
                      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                        <Circle cx="12" cy="12" r="9.5" stroke="#94a3b8" strokeWidth={1.5} />
                        <Path
                          d="M9 9l6 6M15 9l-6 6"
                          stroke="#94a3b8"
                          strokeWidth={1.5}
                          strokeLinecap="round"
                        />
                      </Svg>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>

            {/* Section: Certifications */}
            <View style={styles.certSection}>
              <Text style={styles.fieldLabel}>
                Do you have any certification? (Add 3 certificate){' '}
                <Text style={styles.asterisk}>*</Text>
              </Text>

              {/* File Upload Input Box */}
              <View
                style={[
                  styles.inputBox,
                  errors.certificates && styles.inputBoxError,
                ]}
              >
                <View style={styles.certUploadLeft}>
                  <PdfFileIcon size={18} />
                  <TextInput
                    style={[styles.textInput, !certInputText && styles.italicInput]}
                    value={certInputText}
                    onChangeText={(val) => {
                      setCertInputText(val);
                      if (val.trim()) clearError('certificates');
                    }}
                    placeholder={
                      isMaxCertificates
                        ? 'Maximum 3 certificates added'
                        : 'Choose or type PDF file'
                    }
                    placeholderTextColor="#9ca3af"
                    editable={!isMaxCertificates}
                    onSubmitEditing={() => handleAddCertificate()}
                  />
                </View>

                <View style={styles.certIconsRow}>
                  {/* Upload / Browse File Icon */}
                  {!isMaxCertificates && (
                    <TouchableOpacity
                      style={styles.uploadFileBtn}
                      activeOpacity={0.7}
                      onPress={() => setCertPickerVisible(true)}
                    >
                      <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"
                          stroke="#059669"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </TouchableOpacity>
                  )}

                  {/* Plus Add Button */}
                  {!isMaxCertificates && (
                    <TouchableOpacity
                      style={styles.iconHit}
                      activeOpacity={0.7}
                      onPress={() => handleAddCertificate()}
                    >
                      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M12 5v14M5 12h14"
                          stroke="#1e293b"
                          strokeWidth={2}
                          strokeLinecap="round"
                        />
                      </Svg>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
              {!!errors.certificates && (
                <Text style={styles.errorText}>{errors.certificates}</Text>
              )}

              {/* Uploaded Certificates List with PDF File Icons */}
              <View style={styles.certsListContainer}>
                {certificates.map((cert, index) => (
                  <View key={cert.id} style={styles.certRow}>
                    <View style={styles.certRowLeft}>
                      <Text style={styles.certIndexText}>{index + 1}.</Text>
                      <PdfFileIcon size={18} />
                      <Text
                        style={styles.certNameText}
                        numberOfLines={1}
                        ellipsizeMode="tail"
                      >
                        {cert.name}
                      </Text>
                    </View>

                    {/* Trash Delete Icon Button */}
                    <TouchableOpacity
                      style={styles.certDeleteBtn}
                      activeOpacity={0.65}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      onPress={() => handleRemoveCertificate(cert.id)}
                    >
                      <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                        <Path
                          d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"
                          stroke="#ef4444"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>

            {/* Section: Standardized Tests Question */}
            <View style={styles.testsSection}>
              <View style={styles.testsLabelRow}>
                <Svg width={17} height={17} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22V5.5zM22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5a2.5 2.5 0 0 1 2.5 2V5.5z"
                    stroke="#1e293b"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
                <Text style={styles.testsQuestionText}>
                  Have you taken any of these tests?
                </Text>
              </View>

              <View style={styles.testsGrid}>
                {STANDARDIZED_TESTS.map((testName) => {
                  const isSelected = selectedTests.includes(testName);
                  return (
                    <TouchableOpacity
                      key={testName}
                      activeOpacity={0.75}
                      onPress={() => toggleTest(testName)}
                      style={[
                        styles.testPill,
                        isSelected && styles.testPillSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.testPillText,
                          isSelected && styles.testPillTextSelected,
                        ]}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.82}
                      >
                        {testName}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={{ height: 24 }} />
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Bottom Fixed Continue Button (always at the bottom of the screen) */}
        <View
          style={[
            styles.bottomContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <ContinueButton
            title="Continue"
            hasArrow={true}
            onPress={handleContinue}
          />
        </View>
      </SafeAreaView>

      {/* PDF Certificate File Picker Modal */}
      <Modal
        visible={certPickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCertPickerVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setCertPickerVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Select Certificate (PDF)</Text>
            {SAMPLE_CERT_FILES.map((fileName) => (
              <TouchableOpacity
                key={fileName}
                style={styles.modalFileRow}
                activeOpacity={0.75}
                onPress={() => handleAddCertificate(fileName)}
              >
                <PdfFileIcon size={18} />
                <Text style={styles.modalFileName} numberOfLines={1}>
                  {fileName}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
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
    paddingBottom: 10,
  },
  progressContainer: {
    marginLeft: 14,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 16,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#18181b',
    letterSpacing: -0.3,
    marginBottom: 16,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: '#18181b',
    marginTop: 6,
    marginBottom: 12,
    letterSpacing: -0.2,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#475569',
    marginBottom: 8,
  },
  asterisk: {
    color: '#ef4444',
  },
  inputBox: {
    minHeight: 48,
    height: 'auto',
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 13.5,
    color: '#18181b',
    includeFontPadding: false,
  },
  italicInput: {
    fontStyle: 'italic',
  },
  plusIconButton: {
    padding: 4,
    marginLeft: 6,
  },
  skillsListContainer: {
    marginTop: 4,
    marginBottom: 18,
    gap: 12,
  },
  skillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  skillInfoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    minWidth: 0,
    marginRight: 8,
  },
  skillNameText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#18181b',
    flexShrink: 1,
    includeFontPadding: false,
  },
  scoreBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    flexShrink: 0,
  },
  scoreBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#475569',
  },
  skillRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexShrink: 0,
  },
  meterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2.5,
  },
  meterBar: {
    width: 3.2,
    height: 12,
    borderRadius: 2,
  },
  meterBarActive: {
    backgroundColor: '#0a8657',
  },
  meterBarInactive: {
    backgroundColor: '#e5e7eb',
  },
  certSection: {
    marginTop: 8,
  },
  certUploadLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginRight: 8,
  },
  certIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  uploadFileBtn: {
    padding: 5,
    borderRadius: 8,
    backgroundColor: '#ecfdf5',
  },
  iconHit: {
    padding: 3,
  },
  certsListContainer: {
    marginTop: 6,
    gap: 10,
  },
  certRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  certRowLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginRight: 8,
    minWidth: 0,
  },
  certIndexText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#475569',
  },
  certNameText: {
    fontSize: 13.5,
    color: '#334155',
    fontWeight: '500',
    flex: 1,
    includeFontPadding: false,
  },
  certDeleteBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#fef2f2',
    alignItems: 'center',
    justifyContent: 'center',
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
    maxWidth: 380,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 18,
  },
  modalTitle: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
    textAlign: 'center',
  },
  modalFileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalFileName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#1e293b',
  },
  testsSection: {
    marginTop: 22,
  },
  testsLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 12,
  },
  testsQuestionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1e293b',
  },
  testsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  testPill: {
    width: '48.5%',
    minHeight: 44,
    backgroundColor: '#e9edf4',
    borderWidth: 1.2,
    borderColor: '#d4dbe6',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  testPillSelected: {
    backgroundColor: '#ecfdf5',
    borderColor: '#10b981',
  },
  testPillText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#334155',
    textAlign: 'center',
  },
  testPillTextSelected: {
    color: '#059669',
    fontWeight: '700',
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 14 : 20,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  inputBoxError: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  errorText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#dc2626',
    marginTop: 5,
  },
  errorBanner: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 14,
  },
  errorBannerText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#dc2626',
  },
});

