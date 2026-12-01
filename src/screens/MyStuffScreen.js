import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  Modal,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect, Polygon, Text as SvgText } from 'react-native-svg';
import BackButton from '../components/BackButton';
import NotificationButton from '../components/NotificationButton';

const INITIAL_ROADMAPS = [
  {
    id: 'r1',
    title: 'Math Number System',
    subject: 'Mathematics',
    chapters: '16 Chapters',
    daysLabel: 'Days 3/6',
    hoursLeft: '60hrs left',
    completedSteps: 3,
    totalSteps: 6,
    startedAt: '23 Oct | 14:15',
  },
  {
    id: 'r2',
    title: 'Math Number System',
    subject: 'Mathematics',
    chapters: '16 Chapters',
    daysLabel: 'Days 3/6',
    hoursLeft: '60hrs left',
    completedSteps: 3,
    totalSteps: 6,
    startedAt: '23 Oct | 14:15',
  },
  {
    id: 'r3',
    title: 'Math Number System',
    subject: 'Mathematics',
    chapters: '16 Chapters',
    daysLabel: 'Days 3/6',
    hoursLeft: '60hrs left',
    completedSteps: 3,
    totalSteps: 6,
    startedAt: '23 Oct | 14:15',
  },
  {
    id: 'r4',
    title: 'Physics Motion & Laws',
    subject: 'Science',
    chapters: '12 Chapters',
    daysLabel: 'Days 2/6',
    hoursLeft: '45hrs left',
    completedSteps: 2,
    totalSteps: 6,
    startedAt: '24 Oct | 10:30',
  },
  {
    id: 'r5',
    title: 'Quadratic Equations',
    subject: 'Mathematics',
    chapters: '10 Chapters',
    daysLabel: 'Days 4/6',
    hoursLeft: '24hrs left',
    completedSteps: 4,
    totalSteps: 6,
    startedAt: '25 Oct | 16:00',
  },
];

const INITIAL_FILES = [
  { id: 'f1', name: 'hgvuifuyv.docx', size: '25.06MB', date: '28 Oct' },
  { id: 'f2', name: 'EconomicsReport.doc', size: '25.06MB', date: '28 Oct' },
  { id: 'f3', name: 'ArtPortfolio.zip', size: '25.06MB', date: '28 Oct' },
  { id: 'f4', name: 'MathAllChapter.pdf', size: '25.06MB', date: '28 Oct' },
  { id: 'f5', name: 'HistoryTimeline.pptx', size: '25.06MB', date: '28 Oct' },
  { id: 'f6', name: 'PhysicsFormulas.xlsx', size: '25.06MB', date: '28 Oct' },
  { id: 'f7', name: 'ProgrammingTutorial.pdf', size: '25.06MB', date: '28 Oct' },
];

// Dark folded document badge icon with "PDF" text inside (matching screenshot)
function FileDocBadgeIcon() {
  return (
    <Svg width={22} height={24} viewBox="0 0 22 24" fill="none">
      <Path
        d="M3 2C2.45 2 2 2.45 2 3v18c0 .55.45 1 1 1h16c.55 0 1-.45 1-1V7.5L14.5 2H3z"
        fill="#3f3f46"
      />
      <Path d="M14.5 2v4.5c0 .55.45 1 1 1H20L14.5 2z" fill="#71717a" />
      <SvgText
        x="11"
        y="16.5"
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

// Milestone icons inside the 6-stage journey progress track
function MilestoneIcon({ index, completed }) {
  const color = completed ? '#ffffff' : '#d1d5db';

  if (index === 0) {
    // Deciduous Tree
    return (
      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="9.5" r="5.5" fill={color} />
        <Rect x="10.8" y="14" width="2.4" height="6.5" rx="1" fill={color} />
      </Svg>
    );
  }
  if (index === 1) {
    // Pine Tree
    return (
      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Polygon points="12,3 6.5,11 17.5,11" fill={color} />
        <Polygon points="12,7.5 5,16 19,16" fill={color} />
        <Rect x="10.8" y="15.5" width="2.4" height="5" rx="0.8" fill={color} />
      </Svg>
    );
  }
  if (index === 5) {
    // Summit Mountain with Flag
    return (
      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Polygon points="3,19 11.5,7 20,19" fill={color} />
        <Path d="M11.5 7V2.5" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
        <Polygon points="11.5,2.5 16.5,4.2 11.5,6" fill={color} />
      </Svg>
    );
  }
  // Twin Mountains (steps 2, 3, 4)
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Polygon points="2.5,18.5 8.5,8.5 14.5,18.5" fill={color} />
      <Polygon points="10.5,18.5 15.5,11 21.5,18.5" fill={color} />
    </Svg>
  );
}

function RoadmapJourneyBar({ completedSteps = 3, totalSteps = 6 }) {
  const fillPercent = `${Math.round((completedSteps / totalSteps) * 100)}%`;

  return (
    <View style={styles.journeyTrack}>
      {/* Green completed overlay pill */}
      <View style={[styles.journeyFill, { width: fillPercent }]} />

      {/* 6 spaced milestone icons across the track */}
      <View style={styles.journeyIconsRow}>
        {Array.from({ length: totalSteps }, (_, idx) => (
          <View key={idx} style={styles.journeyIconSlot}>
            <MilestoneIcon index={idx} completed={idx < completedSteps} />
          </View>
        ))}
      </View>
    </View>
  );
}

export default function MyStuffScreen({
  onBack,
  onNavigateTab,
  onPressAI,
  onNotifications,
}) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const isSmallScreen = windowWidth < 360;

  const [searchQuery, setSearchQuery] = useState('');
  const [activeSegment, setActiveSegment] = useState('plan'); // 'files' | 'plan'
  const [roadmaps, setRoadmaps] = useState(INITIAL_ROADMAPS);
  const [files, setFiles] = useState(INITIAL_FILES);
  const [checkedFileIds, setCheckedFileIds] = useState([]);
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);

  const filteredRoadmaps = roadmaps.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q)
    );
  });

  const filteredFiles = files.filter((file) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return file.name.toLowerCase().includes(q);
  });

  const toggleFileCheck = (id) => {
    setCheckedFileIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDeleteFile = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    setCheckedFileIds((prev) => prev.filter((item) => item !== id));
  };

  const handleAddFile = () => {
    const newFile = {
      id: `f_${Date.now()}`,
      name: `StudyNotes_${files.length + 1}.pdf`,
      size: '12.40MB',
      date: 'Today',
    };
    setFiles((prev) => [newFile, ...prev]);
  };

  const handleBuildRoadmap = () => {
    const newEntry = {
      id: `r_${Date.now()}`,
      title: 'Science Revision Plan',
      subject: 'Science',
      chapters: '14 Chapters',
      daysLabel: 'Days 1/6',
      hoursLeft: '48hrs left',
      completedSteps: 1,
      totalSteps: 6,
      startedAt: 'Just now',
    };
    setRoadmaps((prev) => [newEntry, ...prev]);
  };

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Top Soft Atmospheric Mint/Sky Gradient */}
      <LinearGradient
        colors={['#e6f5ee', '#f6fcf9', '#ffffff']}
        locations={[0, 0.22, 0.45]}
        style={styles.topGradient}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Header */}
        <View
          style={[
            styles.topBar,
            { paddingHorizontal: isSmallScreen ? 14 : 18 },
          ]}
        >
          <View style={styles.topBarLeft}>
            <BackButton onPress={onBack} size={34} />
            <Text style={styles.headerTitle}>My Stuff</Text>
          </View>
          <NotificationButton
            onPress={() =>
              onNotifications ? onNotifications() : alert('No new notifications')
            }
            size={34}
          />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: isSmallScreen ? 14 : 18,
              paddingBottom: 112 + insets.bottom,
            },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Floating Search Input Pill */}
          <View style={styles.searchPill}>
            <Svg width={17} height={17} viewBox="0 0 24 24" fill="none">
              <Circle cx="11" cy="11" r="7" stroke="#6b7280" strokeWidth={2} />
              <Path
                d="M20 20l-4-4"
                stroke="#6b7280"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </Svg>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search your files"
              placeholderTextColor="#6b7280"
              returnKeyType="search"
            />
          </View>

          {/* Segmented Toggle Pill: Files | Plan */}
          <View style={styles.segmentWrap}>
            <View style={styles.segmentTrack}>
              <TouchableOpacity
                style={[
                  styles.segmentTab,
                  activeSegment === 'files' && styles.segmentTabActive,
                ]}
                activeOpacity={0.8}
                onPress={() => setActiveSegment('files')}
              >
                <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"
                    fill={activeSegment === 'files' ? '#111827' : 'none'}
                    stroke={activeSegment === 'files' ? '#111827' : '#374151'}
                    strokeWidth={1.9}
                    strokeLinejoin="round"
                  />
                </Svg>
                <Text
                  style={[
                    styles.segmentTabText,
                    activeSegment === 'files' && styles.segmentTabTextActive,
                  ]}
                >
                  Files
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.segmentTab,
                  activeSegment === 'plan' && styles.segmentTabActive,
                ]}
                activeOpacity={0.8}
                onPress={() => setActiveSegment('plan')}
              >
                <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                  <Path
                    d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.65c.65.54 1.1 1.3 1.25 2.13l.05.22h5l.05-.22c.15-.83.6-1.59 1.25-2.13A6 6 0 0 0 12 3z"
                    fill={activeSegment === 'plan' ? '#111827' : 'none'}
                    stroke={activeSegment === 'plan' ? '#111827' : '#374151'}
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
                <Text
                  style={[
                    styles.segmentTabText,
                    activeSegment === 'plan' && styles.segmentTabTextActive,
                  ]}
                >
                  Plan
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {activeSegment === 'plan' ? (
            <>
              {/* Confuse! Mint Hero Banner Card */}
              <View style={styles.confuseCard}>
                <Text style={styles.confuseTitle}>Confuse!</Text>
                <Text style={styles.confuseSubtitle}>
                  How to plan for your studies?
                </Text>

                <TouchableOpacity
                  style={styles.roadmapCtaBtn}
                  activeOpacity={0.88}
                  onPress={handleBuildRoadmap}
                >
                  <Text style={styles.roadmapCtaText}>Build my roadmap</Text>
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="#ffffff"
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                </TouchableOpacity>
              </View>

              {/* Ongoing Roadmap Section */}
              <Text style={styles.sectionHeading}>
                Ongoing Roadmap ({filteredRoadmaps.length})
              </Text>

              {filteredRoadmaps.map((item) => (
                <View key={item.id} style={styles.roadmapCard}>
                  {/* Top Row: Title + Badges */}
                  <View style={styles.cardTopRow}>
                    <View style={styles.cardTitleCol}>
                      <Text style={styles.cardTitle} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text style={styles.cardSubtext}>
                        {item.subject}  •  {item.chapters}
                      </Text>
                    </View>

                    <View style={styles.badgesRow}>
                      <View style={styles.daysBadge}>
                        <Text style={styles.daysBadgeText}>{item.daysLabel}</Text>
                      </View>
                      <View style={styles.hoursBadge}>
                        <Text style={styles.hoursBadgeText}>{item.hoursLeft}</Text>
                      </View>
                    </View>
                  </View>

                  {/* 6-Stage Nature Journey Progress Bar */}
                  <RoadmapJourneyBar
                    completedSteps={item.completedSteps}
                    totalSteps={item.totalSteps}
                  />

                  {/* Bottom Row: Started Time Pill + Check Now Button */}
                  <View style={styles.cardBottomRow}>
                    <View style={styles.startedPill}>
                      <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
                        <Circle
                          cx="12"
                          cy="12"
                          r="9"
                          stroke="#6b7280"
                          strokeWidth={1.8}
                        />
                        <Path
                          d="M12 7v5l3 2"
                          stroke="#6b7280"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                        />
                      </Svg>
                      <Text style={styles.startedPillText}>
                        Started: {item.startedAt}
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={styles.checkNowBtn}
                      activeOpacity={0.75}
                      onPress={() => setSelectedRoadmap(item)}
                    >
                      <Text style={styles.checkNowText}>Check Now</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </>
          ) : (
            /* Files Tab View matching screenshot */
            <View style={styles.filesSection}>
              {/* Your Space Card */}
              <View style={styles.spaceCard}>
                <View style={styles.spaceHeaderRow}>
                  <Text style={styles.spaceTitle}>Your Space</Text>
                  <Text style={styles.spaceUsageText}>4.2 GB of 5GB used</Text>
                </View>

                {/* Multi-Color Segmented Progress Bar */}
                <View style={styles.spaceBarTrack}>
                  <View style={[styles.spaceSeg, { width: '36%', backgroundColor: '#f93e38' }]} />
                  <View style={[styles.spaceSeg, { width: '12%', backgroundColor: '#fb923c' }]} />
                  <View style={[styles.spaceSeg, { width: '10%', backgroundColor: '#facc15' }]} />
                  <View style={[styles.spaceSeg, { width: '17%', backgroundColor: '#a1a1aa' }]} />
                  <View style={[styles.spaceSeg, { width: '10%', backgroundColor: '#d4d4d8' }]} />
                </View>

                {/* Legend Dots */}
                <View style={styles.spaceLegendRow}>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#f93e38' }]} />
                    <Text style={styles.legendLabel}>PDF</Text>
                  </View>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#fb923c' }]} />
                    <Text style={styles.legendLabel}>JPG</Text>
                  </View>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#a1a1aa' }]} />
                    <Text style={styles.legendLabel}>Documents</Text>
                  </View>
                  <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#d4d4d8' }]} />
                    <Text style={styles.legendLabel}>Your Space</Text>
                  </View>
                </View>
              </View>

              {/* Recent Files Bar */}
              <View style={styles.recentFilesHeader}>
                <Text style={styles.recentFilesTitle}>Recent Files</Text>
                <View style={styles.dateFilterPill}>
                  <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
                    <Rect x="3" y="4" width="18" height="17" rx="2" stroke="#374151" strokeWidth={1.8} />
                    <Path d="M16 2v4M8 2v4M3 10h18" stroke="#374151" strokeWidth={1.8} strokeLinecap="round" />
                  </Svg>
                  <Text style={styles.dateFilterText}>Oct to Nov</Text>
                </View>
              </View>

              {/* Files List */}
              <View style={styles.filesList}>
                {filteredFiles.map((file) => {
                  const isChecked = checkedFileIds.includes(file.id);
                  return (
                    <View key={file.id} style={styles.fileRow}>
                      {/* Checkbox */}
                      <TouchableOpacity
                        style={[styles.fileCheckbox, isChecked && styles.fileCheckboxActive]}
                        activeOpacity={0.7}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 6 }}
                        onPress={() => toggleFileCheck(file.id)}
                      >
                        {isChecked && (
                          <Svg width={10} height={10} viewBox="0 0 24 24" fill="none">
                            <Path
                              d="M20 6L9 17l-5-5"
                              stroke="#ffffff"
                              strokeWidth={3}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </Svg>
                        )}
                      </TouchableOpacity>

                      {/* Document Icon Badge */}
                      <FileDocBadgeIcon />

                      {/* File Name + Metadata */}
                      <View style={styles.fileTextCol}>
                        <Text style={styles.fileName} numberOfLines={1}>
                          {file.name}
                        </Text>
                        <Text style={styles.fileMeta}>
                          {file.size} • {file.date}
                        </Text>
                      </View>

                      {/* Right Actions: Cloud Download + Trash Delete */}
                      <View style={styles.fileActionsRow}>
                        <TouchableOpacity
                          activeOpacity={0.7}
                          hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}
                          onPress={() => alert(`Downloading ${file.name}...`)}
                        >
                          <Svg width={19} height={19} viewBox="0 0 24 24" fill="none">
                            <Path
                              d="M12 12v7m0 0l-2.5-2.5M12 19l2.5-2.5M7 18a4.5 4.5 0 0 1-.4-8.98A5.5 5.5 0 0 1 17.4 10.5 3.5 3.5 0 0 1 17 17.5"
                              stroke="#374151"
                              strokeWidth={1.7}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </Svg>
                        </TouchableOpacity>

                        <TouchableOpacity
                          activeOpacity={0.7}
                          hitSlop={{ top: 8, bottom: 8, left: 6, right: 8 }}
                          onPress={() => handleDeleteFile(file.id)}
                        >
                          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                            <Path
                              d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"
                              stroke="#374151"
                              strokeWidth={1.7}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </Svg>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          )}
        </ScrollView>

        {/* Floating Plus Button (Shown on Files tab above Bottom Bar) */}
        {activeSegment === 'files' && (
          <TouchableOpacity
            style={[
              styles.addFileFab,
              { bottom: 86 + Math.max(insets.bottom, 12) },
            ]}
            activeOpacity={0.85}
            onPress={handleAddFile}
          >
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
              <Path
                d="M12 5v14M5 12h14"
                stroke="#064e3b"
                strokeWidth={2.4}
                strokeLinecap="round"
              />
            </Svg>
          </TouchableOpacity>
        )}

        {/* Floating Student Bottom Navigation Bar */}
        <View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <View style={styles.bottomBar}>
            {/* Tab 1: Home */}
            <TouchableOpacity
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() => (onNavigateTab ? onNavigateTab('home') : onBack && onBack())}
            >
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 0114 20v-5a2 2 0 00-4 0v5a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 013 20v-9.5z"
                  stroke="#4c4c4c"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text style={styles.tabLabel}>Home</Text>
            </TouchableOpacity>

            {/* Tab 2: My Stuff (Active - Solid Black Folder) */}
            <TouchableOpacity style={styles.tabItem} activeOpacity={0.7}>
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"
                  fill="#111827"
                />
                <Rect x="9.5" y="12.5" width="5" height="2" rx="1" fill="#ffffff" />
              </Svg>
              <Text style={[styles.tabLabel, styles.tabLabelActive]}>My Stuff</Text>
            </TouchableOpacity>

            {/* Center Floating AI Medallion */}
            <View style={styles.centerFabWrapper}>
              <TouchableOpacity
                style={styles.centerFab}
                activeOpacity={0.85}
                onPress={() => (onPressAI ? onPressAI() : alert('AI Companion Activated!'))}
              >
                <Image
                  source={require('../../assets/circle_fab_clean.png')}
                  style={styles.fabImg}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* Tab 3: Teacher */}
            <TouchableOpacity
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() =>
                onNavigateTab ? onNavigateTab('teacher') : alert('Teachers tab')
              }
            >
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Rect
                  x="3"
                  y="4"
                  width="18"
                  height="16"
                  rx="3"
                  stroke="#4c4c4c"
                  strokeWidth={1.9}
                />
                <Path d="M16 4v16" stroke="#4c4c4c" strokeWidth={1.6} />
                <Circle cx="9.5" cy="10" r="2.3" stroke="#4c4c4c" strokeWidth={1.7} />
                <Path
                  d="M5.8 16.8c0-2 1.6-3.2 3.7-3.2s3.7 1.2 3.7 3.2"
                  stroke="#4c4c4c"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.tabLabel}>Teacher</Text>
            </TouchableOpacity>

            {/* Tab 4: Profile */}
            <TouchableOpacity
              style={styles.tabItem}
              activeOpacity={0.7}
              onPress={() =>
                onNavigateTab ? onNavigateTab('profile') : alert('Profile tab')
              }
            >
              <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
                <Circle cx="12" cy="12" r="9.5" stroke="#4c4c4c" strokeWidth={1.9} />
                <Circle cx="12" cy="9.5" r="3" stroke="#4c4c4c" strokeWidth={1.8} />
                <Path
                  d="M6.8 18.2c1.2-2.2 3.1-3.2 5.2-3.2s4 1 5.2 3.2"
                  stroke="#4c4c4c"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.tabLabel}>Profile</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      {/* Quick Roadmap Details Modal */}
      {selectedRoadmap && (
        <Modal
          visible={Boolean(selectedRoadmap)}
          transparent
          animationType="fade"
          onRequestClose={() => setSelectedRoadmap(null)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setSelectedRoadmap(null)}
          >
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>{selectedRoadmap.title}</Text>
              <Text style={styles.modalSubtitle}>
                {selectedRoadmap.subject} • {selectedRoadmap.chapters}
              </Text>
              <RoadmapJourneyBar
                completedSteps={selectedRoadmap.completedSteps}
                totalSteps={selectedRoadmap.totalSteps}
              />
              <Text style={styles.modalDetail}>
                Progress: {selectedRoadmap.daysLabel} ({selectedRoadmap.hoursLeft})
              </Text>
              <TouchableOpacity
                style={styles.modalCloseBtn}
                onPress={() => setSelectedRoadmap(null)}
              >
                <Text style={styles.modalCloseText}>Close</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '36%',
  },
  safeArea: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'android' ? 10 : 6,
    paddingBottom: 10,
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#132a22',
    letterSpacing: -0.3,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 4,
  },
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 26,
    height: 48,
    paddingHorizontal: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#111827',
    includeFontPadding: false,
  },
  segmentWrap: {
    alignItems: 'center',
    marginBottom: 18,
  },
  segmentTrack: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f3f5',
    borderRadius: 28,
    padding: 5,
    gap: 8,
  },
  segmentTab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 22,
  },
  segmentTabActive: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.07,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  segmentTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  segmentTabTextActive: {
    color: '#111827',
    fontWeight: '700',
  },
  confuseCard: {
    backgroundColor: '#d1f5e3',
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 20,
  },
  confuseTitle: {
    fontSize: 27,
    fontWeight: '700',
    color: '#065f46',
    marginBottom: 4,
    letterSpacing: -0.4,
  },
  confuseSubtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 16,
  },
  roadmapCtaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#064e3b',
    borderRadius: 14,
    height: 48,
    gap: 8,
  },
  roadmapCtaText: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#ffffff',
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  roadmapCard: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    borderWidth: 1.2,
    borderColor: '#e5e7eb',
    padding: 14,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 6,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitleCol: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#111827',
  },
  cardSubtext: {
    fontSize: 12.5,
    color: '#6b7280',
    marginTop: 2,
    fontWeight: '500',
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  daysBadge: {
    backgroundColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
  },
  daysBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#374151',
  },
  hoursBadge: {
    backgroundColor: '#bae6fd',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
  },
  hoursBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#0369a1',
  },
  journeyTrack: {
    height: 28,
    backgroundColor: '#f3f4f6',
    borderRadius: 14,
    marginVertical: 12,
    position: 'relative',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  journeyFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#059669',
    borderRadius: 14,
  },
  journeyIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    zIndex: 2,
  },
  journeyIconSlot: {
    width: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  startedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#fef3c7',
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 4.5,
  },
  startedPillText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#4b5563',
  },
  checkNowBtn: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4.5,
  },
  checkNowText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#111827',
  },
  filesSection: {
    marginTop: 2,
  },
  spaceCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  spaceHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  spaceTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#111827',
  },
  spaceUsageText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  spaceBarTrack: {
    height: 20,
    borderRadius: 6,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 12,
  },
  spaceSeg: {
    height: '100%',
  },
  spaceLegendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 14,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  recentFilesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#e9eaec',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 4,
  },
  recentFilesTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  dateFilterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dateFilterText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  filesList: {
    marginTop: 2,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  fileCheckbox: {
    width: 16,
    height: 16,
    borderRadius: 3,
    borderWidth: 1.4,
    borderColor: '#9ca3af',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileCheckboxActive: {
    backgroundColor: '#059669',
    borderColor: '#059669',
  },
  fileTextCol: {
    flex: 1,
    minWidth: 0,
  },
  fileName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  fileMeta: {
    fontSize: 12,
    color: '#6b7280',
  },
  fileActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addFileFab: {
    position: 'absolute',
    right: 20,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    zIndex: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.14,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  bottomBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#ffffff',
    width: '92%',
    height: 66,
    borderRadius: 33,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.09,
        shadowRadius: 14,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#4c4c4c',
  },
  tabLabelActive: {
    color: '#111827',
    fontWeight: '700',
  },
  centerFabWrapper: {
    width: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerFab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#0284c7',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.22,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  fabImg: {
    width: 50,
    height: 50,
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
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 13,
    color: '#6b7280',
  },
  modalDetail: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#059669',
    marginBottom: 16,
  },
  modalCloseBtn: {
    backgroundColor: '#064e3b',
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
  },
  modalCloseText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
});

