import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
  ScrollView,
  KeyboardAvoidingView,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import BackButton from '../components/BackButton';
import ProgressBar from '../components/ProgressBar';
import ContinueButton from '../components/ContinueButton';

const EDUCATION_TYPES = [
  'Full-time',
  'Part-time',
  'Open',
  'Diploma',
  'Internship',
];

export default function GoalsScreen({
  userProfile = {},
  onBack,
  onContinue,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  // Education Type selection
  const [selectedEducationType, setSelectedEducationType] = useState(
    userProfile.selectedEducationType !== undefined
      ? userProfile.selectedEducationType
      : 'Full-time'
  );

  // What do you want to become? (Top 3)
  const [careerGoals, setCareerGoals] = useState(
    userProfile.careerGoals || [

    ]
  );
  const [newCareerInput, setNewCareerInput] = useState('');

  // Any College or University you want to go? (Any 3)
  const [targetColleges, setTargetColleges] = useState(
    userProfile.targetColleges || [

    ]
  );
  const [newCollegeInput, setNewCollegeInput] = useState('');

  // Any course or degree in your mind? (Any 3)
  const [targetCourses, setTargetCourses] = useState(
    userProfile.targetCourses || [

    ]
  );
  const [newCourseInput, setNewCourseInput] = useState('');

  // Where do you see yourself in 5 years?
  const [fiveYearVision, setFiveYearVision] = useState(
    userProfile.fiveYearVision || ''
  );
  const [errors, setErrors] = useState({});

  const clearError = (field) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));
  };

  // Handlers for Career Goals
  const handleAddCareer = () => {
    if (!newCareerInput.trim() || careerGoals.length >= 3) return;
    setCareerGoals((prev) => [...prev, newCareerInput.trim()]);
    setNewCareerInput('');
    clearError('careerGoals');
  };
  const handleRemoveCareer = (index) => {
    setCareerGoals((prev) => prev.filter((_, i) => i !== index));
  };

  // Handlers for Target Colleges
  const handleAddCollege = () => {
    if (!newCollegeInput.trim() || targetColleges.length >= 3) return;
    setTargetColleges((prev) => [...prev, newCollegeInput.trim()]);
    setNewCollegeInput('');
  };
  const handleRemoveCollege = (index) => {
    setTargetColleges((prev) => prev.filter((_, i) => i !== index));
  };

  // Handlers for Target Courses
  const handleAddCourse = () => {
    if (!newCourseInput.trim() || targetCourses.length >= 3) return;
    setTargetCourses((prev) => [...prev, newCourseInput.trim()]);
    setNewCourseInput('');
  };
  const handleRemoveCourse = (index) => {
    setTargetCourses((prev) => prev.filter((_, i) => i !== index));
  };

  const handleContinue = () => {
    const finalCareers = [...careerGoals];
    if (newCareerInput.trim() && finalCareers.length < 3) {
      finalCareers.push(newCareerInput.trim());
      setCareerGoals(finalCareers);
      setNewCareerInput('');
    }

    const finalColleges = [...targetColleges];
    if (newCollegeInput.trim() && finalColleges.length < 3) {
      finalColleges.push(newCollegeInput.trim());
      setTargetColleges(finalColleges);
      setNewCollegeInput('');
    }

    const finalCourses = [...targetCourses];
    if (newCourseInput.trim() && finalCourses.length < 3) {
      finalCourses.push(newCourseInput.trim());
      setTargetCourses(finalCourses);
      setNewCourseInput('');
    }

    const nextErrors = {};
    if (!selectedEducationType) {
      nextErrors.selectedEducationType = 'Please select an education type';
    }
    if (finalCareers.length === 0) {
      nextErrors.careerGoals = 'Please add at least one career goal';
    }
    if (!fiveYearVision.trim()) {
      nextErrors.fiveYearVision = 'Please describe your 5-year vision';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    if (onContinue) {
      onContinue({
        selectedEducationType,
        careerGoals: finalCareers,
        targetColleges: finalColleges,
        targetCourses: finalCourses,
        fiveYearVision: fiveYearVision.trim(),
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
        {/* Top Header: Back Button & 3-Step Progress Bar (Step 3 Active) */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={32} />

          {/* 3-Step Progress Indicator (Step 3 Active) */}
          <ProgressBar step={3} style={styles.progressContainer} />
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
                  Please complete all required fields marked with *
                </Text>
              </View>
            )}

            {/* Section: Goals */}
            <Text style={styles.sectionHeader}>Goals</Text>

            {/* Field 1: What kind of education type you are looking for? */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                What kind of education type you are looking for?{' '}
                <Text style={styles.asterisk}>*</Text>
              </Text>

              <View style={styles.chipsContainer}>
                {EDUCATION_TYPES.map((type) => {
                  const isSelected = selectedEducationType === type;
                  return (
                    <TouchableOpacity
                      key={type}
                      style={[
                        styles.typeChip,
                        isSelected && styles.typeChipSelected,
                      ]}
                      activeOpacity={0.75}
                      onPress={() => {
                        setSelectedEducationType(isSelected ? null : type);
                        if (!isSelected) clearError('selectedEducationType');
                      }}
                    >
                      <Text
                        style={[
                          styles.typeChipText,
                          isSelected && styles.typeChipTextSelected,
                        ]}
                      >
                        {type}
                      </Text>
                      {isSelected && (
                        <View style={{ marginLeft: 6 }}>
                          <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                            <Circle cx="12" cy="12" r="9.5" stroke="#059669" strokeWidth={1.5} />
                            <Path
                              d="M9 9l6 6M15 9l-6 6"
                              stroke="#059669"
                              strokeWidth={1.5}
                              strokeLinecap="round"
                            />
                          </Svg>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
              {!!errors.selectedEducationType && (
                <Text style={styles.errorText}>
                  {errors.selectedEducationType}
                </Text>
              )}
            </View>

            {/* Field 2: What do you want to become? (Top 3) */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                What do you want to become? (Top 3){' '}
                <Text style={styles.asterisk}>*</Text>
              </Text>

              {/* Input Box */}
              <View
                style={[styles.inputBox, errors.careerGoals && styles.inputBoxError]}
              >
                <TextInput
                  style={[
                    styles.textInput,
                    (careerGoals.length >= 3 || !newCareerInput) && styles.italicInput,
                  ]}
                  value={careerGoals.length >= 3 ? '' : newCareerInput}
                  onChangeText={(val) => {
                    setNewCareerInput(val);
                    if (val.trim()) clearError('careerGoals');
                  }}
                  placeholder={
                    careerGoals.length >= 3
                      ? 'to add more, please delete some items.'
                      : 'add'
                  }
                  placeholderTextColor="#9ca3af"
                  editable={careerGoals.length < 3}
                  onSubmitEditing={handleAddCareer}
                />
                {careerGoals.length < 3 && (
                  <TouchableOpacity
                    style={styles.plusIconButton}
                    activeOpacity={0.7}
                    onPress={handleAddCareer}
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
              {!!errors.careerGoals && (
                <Text style={styles.errorText}>{errors.careerGoals}</Text>
              )}

              {/* Tag Badges List */}
              {careerGoals.length > 0 && (
                <View style={styles.tagsRow}>
                  {careerGoals.map((item, index) => (
                    <View key={index} style={styles.tagBadge}>
                      <Text style={styles.tagBadgeText}>{item}</Text>
                      <TouchableOpacity
                        activeOpacity={0.65}
                        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                        onPress={() => handleRemoveCareer(index)}
                      >
                        <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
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
                  ))}
                </View>
              )}
            </View>

            {/* Field 3: Any College or University you want to go? (Any 3) */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Any College or University you want to go? (Any 3)
              </Text>

              {/* Input Box */}
              <View style={styles.inputBox}>
                <TextInput
                  style={[
                    styles.textInput,
                    (targetColleges.length >= 3 || !newCollegeInput) && styles.italicInput,
                  ]}
                  value={targetColleges.length >= 3 ? '' : newCollegeInput}
                  onChangeText={setNewCollegeInput}
                  placeholder={
                    targetColleges.length >= 3
                      ? 'to add more, please delete some items.'
                      : 'add'
                  }
                  placeholderTextColor="#9ca3af"
                  editable={targetColleges.length < 3}
                  onSubmitEditing={handleAddCollege}
                />
                {targetColleges.length < 3 && (
                  <TouchableOpacity
                    style={styles.plusIconButton}
                    activeOpacity={0.7}
                    onPress={handleAddCollege}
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

              {/* Tag Badges List */}
              {targetColleges.length > 0 && (
                <View style={styles.tagsRow}>
                  {targetColleges.map((item, index) => (
                    <View key={index} style={styles.tagBadge}>
                      <Text style={styles.tagBadgeText}>{item}</Text>
                      <TouchableOpacity
                        activeOpacity={0.65}
                        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                        onPress={() => handleRemoveCollege(index)}
                      >
                        <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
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
                  ))}
                </View>
              )}
            </View>

            {/* Field 4: Any course or degree in your mind? (Any 3) */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Any course or degree in your mind? (Any 3)
              </Text>

              {/* Input Box */}
              <View style={styles.inputBox}>
                <TextInput
                  style={[
                    styles.textInput,
                    (targetCourses.length >= 3 || !newCourseInput) && styles.italicInput,
                  ]}
                  value={targetCourses.length >= 3 ? '' : newCourseInput}
                  onChangeText={setNewCourseInput}
                  placeholder={
                    targetCourses.length >= 3
                      ? 'to add more, please delete some items.'
                      : 'type...|'
                  }
                  placeholderTextColor="#9ca3af"
                  editable={targetCourses.length < 3}
                  onSubmitEditing={handleAddCourse}
                  returnKeyType="done"
                />
                {targetCourses.length < 3 && newCourseInput.trim().length > 0 && (
                  <TouchableOpacity
                    style={styles.plusIconButton}
                    activeOpacity={0.7}
                    onPress={handleAddCourse}
                  >
                    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M12 5v14M5 12h14"
                        stroke="#059669"
                        strokeWidth={2}
                        strokeLinecap="round"
                      />
                    </Svg>
                  </TouchableOpacity>
                )}
              </View>

              {/* Tag Badges List */}
              {targetCourses.length > 0 && (
                <View style={styles.tagsRow}>
                  {targetCourses.map((item, index) => (
                    <View key={index} style={styles.tagBadge}>
                      <Text style={styles.tagBadgeText}>{item}</Text>
                      <TouchableOpacity
                        activeOpacity={0.65}
                        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                        onPress={() => handleRemoveCourse(index)}
                      >
                        <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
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
                  ))}
                </View>
              )}
            </View>

            {/* Field 5: Where do you see yourself in 5 years? */}
            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>
                Where do you see yourself in 5 years?{' '}
                <Text style={styles.asterisk}>*</Text>
              </Text>

              <View
                style={[
                  styles.textAreaBox,
                  errors.fiveYearVision && styles.inputBoxError,
                ]}
              >
                <TextInput
                  style={[styles.textAreaInput, !fiveYearVision && styles.italicInput]}
                  value={fiveYearVision}
                  onChangeText={(val) => {
                    setFiveYearVision(val);
                    if (val.trim()) clearError('fiveYearVision');
                  }}
                  placeholder="type...|"
                  placeholderTextColor="#9ca3af"
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              </View>
              {!!errors.fiveYearVision && (
                <Text style={styles.errorText}>{errors.fiveYearVision}</Text>
              )}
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
  fieldGroup: {
    marginBottom: 16,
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
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 2,
  },
  typeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: '#d1d5db',
    backgroundColor: '#f4f4f5',
  },
  typeChipSelected: {
    borderColor: '#10b981',
    backgroundColor: '#ecfdf5',
  },
  typeChipText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#6b7280',
  },
  typeChipTextSelected: {
    color: '#047857',
    fontWeight: '700',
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
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  tagBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f4f4f5',
    borderWidth: 1,
    borderColor: '#e4e4e7',
    maxWidth: '100%',
  },
  tagBadgeText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#334155',
    flexShrink: 1,
    includeFontPadding: false,
  },
  textAreaBox: {
    minHeight: 90,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  textAreaInput: {
    fontSize: 13.5,
    color: '#18181b',
    minHeight: 70,
    includeFontPadding: false,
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
