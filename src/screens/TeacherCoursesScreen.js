import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect, Ellipse } from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';
import ContinueButton from '../components/ContinueButton';

const COURSES_DATA = [
  {
    id: '1',
    title: 'Algebra Essentials',
    type: 'Recorded video · 120 hours',
    details: 'CBSE · Class 9 · ₹799',
    status: 'Live',
    statusBg: '#dcfce7',
    statusColor: '#15803d',
    theme: 'math',
  },
  {
    id: '2',
    title: 'Science Revision',
    type: 'Notes · 60 hours',
    details: 'CBSE · Class 9 · ₹499',
    status: 'Inactive',
    statusBg: '#f1f5f9',
    statusColor: '#64748b',
    theme: 'science',
  },
  {
    id: '3',
    title: 'Geometry Made Easy',
    type: 'Recorded video · 40 hours',
    details: 'CBSE · Class 8 · ₹599',
    status: 'Draft',
    statusBg: '#f1f5f9',
    statusColor: '#64748b',
    theme: 'geometry',
  },
];

export default function TeacherCoursesScreen({
  onBack,
  onCreateCourse,
  onSelectCourse,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All'); // 'All' | 'Live' | 'Inactive' | 'Drafts'

  // Filter courses based on tab and search
  const filteredCourses = COURSES_DATA.filter((course) => {
    const matchesFilter =
      selectedFilter === 'All'
        ? true
        : selectedFilter === 'Drafts'
          ? course.status === 'Draft'
          : course.status.toLowerCase() === selectedFilter.toLowerCase();

    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.details.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const renderThumbnail = (theme) => {
    if (theme === 'science') {
      return (
        <View style={[styles.thumbnailBase, { backgroundColor: '#e0ecfb' }]}>
          <Svg width={64} height={64} viewBox="0 0 100 100">
            <Ellipse
              cx="50"
              cy="50"
              rx="38"
              ry="16"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.5"
              transform="rotate(-25 50 50)"
            />
            <Ellipse
              cx="50"
              cy="50"
              rx="38"
              ry="16"
              fill="none"
              stroke="#2563eb"
              strokeWidth="2.5"
              transform="rotate(45 50 50)"
            />
            <Circle cx="50" cy="50" r="5" fill="#1e3a8a" />
          </Svg>
        </View>
      );
    }

    return (
      <View style={[styles.thumbnailBase, { backgroundColor: '#f0fdf4' }]}>
        <Svg width={64} height={64} viewBox="0 0 100 100">
          <Rect x="15" y="25" width="70" height="52" rx="6" fill="#fef08a" opacity="0.4" />
          <Rect x="20" y="20" width="60" height="54" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <Path d="M 28 35 Q 40 45 60 30" stroke="#059669" strokeWidth="2.2" fill="none" />
          <Circle cx="68" cy="56" r="10" stroke="#059669" strokeWidth="2" fill="none" />
          <Circle cx="35" cy="58" r="8" fill="#10b981" opacity="0.75" />
        </Svg>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Navigation Bar: Back, Title, Notification Bell */}
        <View style={styles.topBar}>
          <BackButton onPress={onBack} size={34} />
          <Text style={styles.headerTitle}>Your Courses</Text>
          <NotificationButton onPress={() => alert('No new notifications')} size={34} />
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" style={styles.searchIcon}>
              <Circle cx="11" cy="11" r="7" stroke="#64748b" strokeWidth={2.2} />
              <Path d="M20 20l-4-4" stroke="#64748b" strokeWidth={2.2} strokeLinecap="round" />
            </Svg>
            <TextInput
              style={styles.searchInput}
              placeholder="Search your courses"
              placeholderTextColor="#64748b"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Filter Tabs Capsule */}
        <View style={styles.filterTabsWrapper}>
          <View style={styles.filterTabsCapsule}>
            {['All', 'Live', 'Inactive', 'Drafts'].map((tab) => {
              const isActive = selectedFilter === tab;
              return (
                <TouchableOpacity
                  key={tab}
                  style={[styles.filterTab, isActive && styles.filterTabActive]}
                  onPress={() => setSelectedFilter(tab)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.filterTabText, isActive && styles.filterTabTextActive]}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Main Courses List */}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: 110 + insets.bottom },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Courses Count */}
          <Text style={styles.coursesCountText}>
            {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
          </Text>

          {/* Cards */}
          {filteredCourses.map((course) => (
            <View key={course.id} style={styles.courseCard}>
              {/* Thumbnail */}
              <View style={styles.thumbnailContainer}>
                {renderThumbnail(course.theme)}
              </View>

              {/* Course Info */}
              <View style={styles.courseDetailsContainer}>
                <Text style={styles.courseTitle} numberOfLines={1}>
                  {course.title}
                </Text>
                <Text style={styles.courseType}>{course.type}</Text>
                <Text style={styles.courseMeta}>{course.details}</Text>

                {/* Bottom Row: Status Tag & View Link */}
                <View style={styles.cardFooterRow}>
                  <View style={[styles.statusBadge, { backgroundColor: course.statusBg }]}>
                    <Text style={[styles.statusText, { color: course.statusColor }]}>
                      {course.status}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.viewLinkRow}
                    activeOpacity={0.7}
                    onPress={() =>
                      onSelectCourse
                        ? onSelectCourse(course)
                        : alert(`Opening ${course.title}`)
                    }
                  >
                    <Text style={styles.viewLinkText}>View</Text>
                    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M9 18l6-6-6-6"
                        stroke="#059669"
                        strokeWidth={2.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Bottom Floating Action: Create Course Button */}
        <View
          style={[
            styles.bottomButtonContainer,
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <ContinueButton
            title="Create Course"
            onPress={onCreateCourse || (() => alert('Create Course Flow'))}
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
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.3,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 24,
    height: 46,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14.5,
    color: '#0f172a',
    includeFontPadding: false,
  },
  filterTabsWrapper: {
    paddingHorizontal: 20,
    marginBottom: 18,
  },
  filterTabsCapsule: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    borderRadius: 24,
    padding: 4,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterTabActive: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  filterTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748b',
  },
  filterTabTextActive: {
    color: '#0f172a',
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  coursesCountText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 14,
  },
  courseCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: '#e2e8f0',
    padding: 12,
    marginBottom: 14,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  thumbnailContainer: {
    width: 90,
    height: 90,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 14,
  },
  thumbnailBase: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseDetailsContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  courseTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#0f172a',
    letterSpacing: -0.2,
  },
  courseType: {
    fontSize: 12.5,
    color: '#64748b',
    marginTop: 2,
  },
  courseMeta: {
    fontSize: 13,
    fontWeight: '500',
    color: '#334155',
    marginTop: 3,
  },
  cardFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  statusText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  viewLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewLinkText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#059669',
  },
  bottomButtonContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: '#ffffff',
  },
});

