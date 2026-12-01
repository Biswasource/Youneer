import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  Platform,
  ScrollView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import Svg, {
  Path,
  Circle,
  Rect,
  G,
  Line,
  Polygon,
  Defs,
  LinearGradient as SvgGradient,
  Stop,
} from "react-native-svg";
import XPGauge from "../components/XPGauge";

// 3D Isometric Book Component for "Your courses"
function IsometricBookCard({
  title = "Algebra Essentials",
  status = "Live",
  subject = "Mathematics",
  language = "Hindi",
  board = "CBSE Board",
  chapters = "10 Chapters",
  duration = "180 hrs",
  onPress,
}) {
  const isLive = status === "Live";

  return (
    <View style={styles.courseCardWrapper}>
      <View style={styles.bookCanvas}>
        <Svg width={152} height={125} viewBox="0 0 180 124" style={{ width: "100%", height: "100%" }}>
          <Defs>
            <SvgGradient id={`bookCoverGrad_${status}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#1e3a5f" />
              <Stop offset="50%" stopColor="#1e293b" />
              <Stop offset="100%" stopColor="#0f172a" />
            </SvgGradient>
            <SvgGradient id={`bookPagesGrad_${status}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor="#f1f5f9" />
              <Stop offset="100%" stopColor="#cbd5e1" />
            </SvgGradient>
            <SvgGradient id={`shadowGrad_${status}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="rgba(0,0,0,0.25)" />
              <Stop offset="100%" stopColor="rgba(0,0,0,0.02)" />
            </SvgGradient>
          </Defs>

          {/* Cast Shadow */}
          <Polygon
            points="24,116 160,118 174,104 42,100"
            fill={`url(#shadowGrad_${status})`}
          />

          {/* Book Spine / Pages Depth (Bottom & Left) */}
          <Polygon
            points="26,104 154,106 156,112 26,110"
            fill={`url(#bookPagesGrad_${status})`}
          />
          <Polygon points="18,34 26,42 26,110 18,102" fill="#0f172a" />

          {/* Main Book Top Cover (3D perspective plane) */}
          <Polygon
            points="22,32 148,22 162,96 30,104"
            fill={`url(#bookCoverGrad_${status})`}
          />

          {/* Golden Orange Cross Mark 'X' at Top Right */}
          <Line
            x1="130"
            y1="36"
            x2="142"
            y2="48"
            stroke="#f59e0b"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <Line
            x1="142"
            y1="36"
            x2="130"
            y2="48"
            stroke="#f59e0b"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Embossed Math Title */}
          <G transform="rotate(3, 40, 48)">
            <Rect
              x="36"
              y="38"
              width="68"
              height="7"
              rx="1.5"
              fill="#ffffff"
              opacity="0.9"
            />
            <Rect
              x="36"
              y="48"
              width="82"
              height="7"
              rx="1.5"
              fill="#ffffff"
              opacity="0.9"
            />
          </G>

          {/* Coordinate diagram & geometry blueprint */}
          <G opacity="0.6">
            <Line
              x1="60"
              y1="74"
              x2="114"
              y2="70"
              stroke="#38bdf8"
              strokeWidth="1.2"
              strokeDasharray="2,2"
            />
            <Line
              x1="84"
              y1="62"
              x2="88"
              y2="92"
              stroke="#38bdf8"
              strokeWidth="1.2"
              strokeDasharray="2,2"
            />
            {/* Parabola curve */}
            <Path
              d="M 64 88 Q 86 64 108 84"
              stroke="#fbbf24"
              strokeWidth="2"
              fill="none"
            />
            {/* Compass / circular dial */}
            <Circle
              cx="120"
              cy="80"
              r="12"
              stroke="#38bdf8"
              strokeWidth="1.2"
              fill="none"
              opacity="0.7"
            />
          </G>
        </Svg>

        {/* Status Pill Badge at bottom-left */}
        <View
          style={[
            styles.coursePillBadge,
            isLive ? styles.pillBadgeLive : styles.pillBadgeDraft,
          ]}
        >
          <Text
            style={[
              styles.coursePillText,
              isLive ? styles.pillTextLive : styles.pillTextDraft,
            ]}
          >
            {status}
          </Text>
        </View>
      </View>

      {/* Course Card Body */}
      <View style={styles.courseCardBody}>
        <Text style={styles.courseCardTitle} numberOfLines={1}>
          {title}
        </Text>

        {/* Tags Row */}
        <View style={styles.courseTagsRow}>
          <View style={styles.courseTagPill}>
            <Text style={styles.courseTagSymbol}>ƒx</Text>
            <Text style={styles.courseTagLabel}>{subject}</Text>
          </View>
          <View style={styles.courseTagPill}>
            <Text style={styles.courseTagSymbol}>ƒx</Text>
            <Text style={styles.courseTagLabel}>{language}</Text>
          </View>
        </View>

        {/* Board */}
        <Text style={styles.courseBoardText}>{board}</Text>

        {/* Chapters & Hours */}
        <View style={styles.courseMetaRow}>
          <Text style={styles.courseMetaIcon}>📖</Text>
          <Text style={styles.courseMetaText}>{chapters}</Text>
          <Text style={styles.courseMetaBullet}>•</Text>
          <Text style={styles.courseMetaIcon}>🕒</Text>
          <Text style={styles.courseMetaText}>{duration}</Text>
        </View>

        {/* Action Button: View course */}
        <TouchableOpacity
          style={styles.cardActionBtn}
          activeOpacity={0.88}
          onPress={onPress}
        >
          <Text style={styles.cardActionBtnText}>View course</Text>
          <View style={styles.actionArrowCircle}>
            <Svg width={10} height={10} viewBox="0 0 24 24" fill="none">
              <Path
                d="M5 12h14M12 5l7 7-7 7"
                stroke="#0f172a"
                strokeWidth={2.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function TeacherHomeScreen({
  userProfile = {},
  onBack,
  onNavigateTab,
  onViewAllCourses,
  onSelectCourse,
}) {
  const insets = useSafeAreaInsets();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("home");

  const fullName = userProfile.fullName || "Meera Sharma";

  // State to handle image load fallback for Zain Ahmed
  const [zainImageError, setZainImageError] = useState(false);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Dreamy blue sky header background, fading to white towards the bottom */}
      <View
        style={[
          styles.backgroundContainer,
          { height: Math.max(300, 260 + insets.top) },
        ]}
        pointerEvents="none"
      >
        <Image
          source={require("../../assets/Dreamy Blue Sky Gradient.png")}
          style={styles.backgroundImage}
          resizeMode="cover"
        />

        {/* White layer: solid at the bottom → transparent at the top */}
        <LinearGradient
          start={{ x: 0.5, y: 0 }} // TOP
          end={{ x: 0.5, y: 1 }} // BOTTOM
          colors={[
            "rgba(255, 255, 255, 0.0)", // top: transparent (image visible)
            "rgba(255, 255, 255, 0.20)",
            "rgba(255, 255, 255, 0.55)",
            "rgba(255, 255, 255, 0.90)",
            "#ffffff", // bottom: solid white
          ]}
          locations={[0.0, 0.28, 0.55, 0.8, 1.0]}
          style={styles.backgroundFade}
        />
      </View>

      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Top Centered Search Bar */}
        <View style={styles.searchBarContainer}>
          <View style={styles.searchBar}>
            <Svg
              width={18}
              height={18}
              viewBox="0 0 24 24"
              fill="none"
              style={styles.searchIcon}
            >
              <Circle
                cx="11"
                cy="11"
                r="7"
                stroke="#475569"
                strokeWidth={2.2}
              />
              <Path
                d="M20 20l-4-4"
                stroke="#475569"
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            </Svg>
            <TextInput
              style={styles.searchInput}
              placeholder="Search courses or students"
              placeholderTextColor="#64748b"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: 110 + insets.bottom },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Welcome Text */}
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeSub}>Welcome Back,</Text>
            <Text style={styles.welcomeName}>{fullName}!</Text>
          </View>

          {/* Your overview Card */}
          <View style={styles.overviewCard}>
            <Text style={styles.cardHeader}>Your overview</Text>

            <View style={styles.overviewStatsRow}>
              {/* Stat 1: Coins */}
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>100</Text>
                <Text style={styles.statLabel}>Coins</Text>
              </View>

              {/* Stat 2: Centered Speedometer / XP Gauge */}
              <View style={styles.gaugeContainer}>
                <XPGauge value={1250} progress={0.45} size={110} />
              </View>

              {/* Stat 3: Students */}
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>42</Text>
                <Text style={styles.statLabel}>Students</Text>
              </View>
            </View>
          </View>

          {/* Your Coaching Section */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Your coaching</Text>
            <TouchableOpacity
              onPress={onViewAllCourses}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.viewAllText}>View all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {/* Coaching Card 1: Zain Ahmed */}
            <View style={styles.coachingCard}>
              <View style={styles.cardImageContainer}>
                <Image
                  source={
                    zainImageError
                      ? require("../../assets/avatar_teacher_hd.png")
                      : {
                        uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
                      }
                  }
                  onError={() => setZainImageError(true)}
                  style={styles.cardCoverImage}
                  resizeMode="cover"
                />

                {/* Red Starts in 2 min pill */}
                <View style={styles.timerBadge}>
                  <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                    <Circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="#ffffff"
                      strokeWidth={2.4}
                    />
                    <Path
                      d="M12 7v5l3 3"
                      stroke="#ffffff"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                    />
                  </Svg>
                  <Text style={styles.timerText}>Starts in 2 min</Text>
                </View>

                {/* Dark Gradient Overlay for Student Name */}
                <LinearGradient
                  colors={["transparent", "rgba(0,0,0,0.65)"]}
                  style={styles.studentNameOverlay}
                >
                  <Text style={styles.studentNameText}>Zain Ahmed</Text>
                </LinearGradient>
              </View>

              <View style={styles.cardBody}>
                {/* Subject */}
                <View style={styles.subjectRow}>
                  <Text style={styles.subjectIcon}>📖</Text>
                  <Text style={styles.subjectTitle}>Mathematics</Text>
                </View>
                <Text style={styles.modeSubText}>🎥 Online · 1:1</Text>

                {/* 3 Metric Columns with Dividers */}
                <View style={styles.metaRow}>
                  <View style={styles.metaCol}>
                    <Text style={styles.metaVal}>2 min</Text>
                    <Text style={styles.metaLbl}>away</Text>
                  </View>
                  <View style={styles.metaDivider} />
                  <View style={styles.metaCol}>
                    <Text style={styles.metaVal}>1:1</Text>
                    <Text style={styles.metaLbl}>mode</Text>
                  </View>
                  <View style={styles.metaDivider} />
                  <View style={styles.metaCol}>
                    <Text style={styles.metaVal}>4 PM</Text>
                    <Text style={styles.metaLbl}>today</Text>
                  </View>
                </View>

                {/* Join Now Button */}
                <TouchableOpacity
                  style={styles.cardActionBtn}
                  activeOpacity={0.88}
                >
                  <Text style={styles.cardActionBtnText}>Join now</Text>
                  <View style={styles.actionArrowCircle}>
                    <Svg width={10} height={10} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M5 12h14M12 5l7 7-7 7"
                        stroke="#0f172a"
                        strokeWidth={2.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            {/* Coaching Card 2: Omar Khan */}
            <View style={styles.coachingCard}>
              <View style={styles.cardImageContainer}>
                <Image
                  source={require("../../assets/avatar_student_hd.png")}
                  style={styles.cardCoverImage}
                  resizeMode="cover"
                />

                {/* Red Starts in 30 min pill */}
                <View style={styles.timerBadge}>
                  <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                    <Circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="#ffffff"
                      strokeWidth={2.4}
                    />
                    <Path
                      d="M12 7v5l3 3"
                      stroke="#ffffff"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                    />
                  </Svg>
                  <Text style={styles.timerText}>Starts in 30 min</Text>
                </View>

                {/* Dark Gradient Overlay for Student Name */}
                <LinearGradient
                  colors={["transparent", "rgba(0,0,0,0.65)"]}
                  style={styles.studentNameOverlay}
                >
                  <Text style={styles.studentNameText}>Omar Khan</Text>
                </LinearGradient>
              </View>

              <View style={styles.cardBody}>
                {/* Subject */}
                <View style={styles.subjectRow}>
                  <Text style={styles.subjectIcon}>📖</Text>
                  <Text style={styles.subjectTitle}>Science</Text>
                </View>
                <Text style={styles.modeSubText}>🎥 Online · 1:1</Text>

                {/* 3 Metric Columns with Dividers */}
                <View style={styles.metaRow}>
                  <View style={styles.metaCol}>
                    <Text style={styles.metaVal}>30 min</Text>
                    <Text style={styles.metaLbl}>away</Text>
                  </View>
                  <View style={styles.metaDivider} />
                  <View style={styles.metaCol}>
                    <Text style={styles.metaVal}>1:1</Text>
                    <Text style={styles.metaLbl}>mode</Text>
                  </View>
                  <View style={styles.metaDivider} />
                  <View style={styles.metaCol}>
                    <Text style={styles.metaVal}>4:30</Text>
                    <Text style={styles.metaLbl}>today</Text>
                  </View>
                </View>

                {/* View session Button */}
                <TouchableOpacity
                  style={styles.cardActionBtn}
                  activeOpacity={0.88}
                >
                  <Text style={styles.cardActionBtnText}>View session</Text>
                  <View style={styles.actionArrowCircle}>
                    <Svg width={10} height={10} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M5 12h14M12 5l7 7-7 7"
                        stroke="#0f172a"
                        strokeWidth={2.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            {/* Coaching Card 3: Sara (Partially visible) */}
            <View style={styles.coachingCard}>
              <View style={styles.cardImageContainer}>
                <Image
                  source={require("../../assets/girl.png")}
                  style={styles.cardCoverImage}
                  resizeMode="cover"
                />

                {/* Red Starts in 5 min pill */}
                <View style={styles.timerBadge}>
                  <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
                    <Circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="#ffffff"
                      strokeWidth={2.4}
                    />
                    <Path
                      d="M12 7v5l3 3"
                      stroke="#ffffff"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                    />
                  </Svg>
                  <Text style={styles.timerText}>Starts in 5 min</Text>
                </View>

                <LinearGradient
                  colors={["transparent", "rgba(0,0,0,0.65)"]}
                  style={styles.studentNameOverlay}
                >
                  <Text style={styles.studentNameText}>Sara Ali</Text>
                </LinearGradient>
              </View>

              <View style={styles.cardBody}>
                <View style={styles.subjectRow}>
                  <Text style={styles.subjectIcon}>📖</Text>
                  <Text style={styles.subjectTitle}>Science</Text>
                </View>
                <Text style={styles.modeSubText}>🎥 Online · 1:1</Text>

                <View style={styles.metaRow}>
                  <View style={styles.metaCol}>
                    <Text style={styles.metaVal}>5 min</Text>
                    <Text style={styles.metaLbl}>late</Text>
                  </View>
                  <View style={styles.metaDivider} />
                  <View style={styles.metaCol}>
                    <Text style={styles.metaVal}>1:1</Text>
                    <Text style={styles.metaLbl}>mode</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.cardActionBtn}
                  activeOpacity={0.88}
                >
                  <Text style={styles.cardActionBtnText}>Join now</Text>
                  <View style={styles.actionArrowCircle}>
                    <Svg width={10} height={10} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M5 12h14M12 5l7 7-7 7"
                        stroke="#0f172a"
                        strokeWidth={2.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>

          {/* Your Courses Section */}
          <View style={[styles.sectionHeaderRow, { marginTop: 24 }]}>
            <Text style={styles.sectionTitle}>Your courses</Text>
            <TouchableOpacity
              onPress={onViewAllCourses}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.viewAllText}>View all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {/* Course Card 1: Live */}
            <IsometricBookCard
              title="Algebra Essentials"
              status="Live"
              subject="Mathematics"
              language="Hindi"
              board="CBSE Board"
              chapters="10 Chapters"
              duration="180 hrs"
              onPress={() =>
                onSelectCourse
                  ? onSelectCourse({
                    title: "Algebra Essentials",
                    status: "Live",
                    price: "₹799",
                    duration: "180 hrs",
                    targetClass: "CBSE · Class 9",
                  })
                  : null
              }
            />

            {/* Course Card 2: Draft */}
            <IsometricBookCard
              title="Science Revision"
              status="Draft"
              subject="Science"
              language="Hindi"
              board="CBSE Board"
              chapters="10 Chapters"
              duration="180 hrs"
              onPress={() =>
                onSelectCourse
                  ? onSelectCourse({
                    title: "Science Revision",
                    status: "Draft",
                    price: "₹499",
                    duration: "180 hrs",
                    targetClass: "CBSE · Class 9",
                  })
                  : null
              }
            />
          </ScrollView>
        </ScrollView>

        {/* Floating Bottom Navigation Bar */}
        <View
          style={[
            styles.bottomBarContainer,
            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <View style={styles.bottomBar}>
            {/* Tab 1: Home (Active) */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() => setActiveTab("home")}
              activeOpacity={0.7}
            >
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="#0f172a">
                <Path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </Svg>
              <Text style={[styles.navTabText, styles.navTabTextActive]}>
                Home
              </Text>
            </TouchableOpacity>

            {/* Tab 2: Students */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() =>
                onNavigateTab
                  ? onNavigateTab("students")
                  : setActiveTab("students")
              }
              activeOpacity={0.7}
            >
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
                  stroke="#64748b"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Circle
                  cx="9"
                  cy="7"
                  r="4"
                  stroke="#64748b"
                  strokeWidth={1.9}
                />
                <Path
                  d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
                  stroke="#64748b"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <Text style={styles.navTabText}>Students</Text>
            </TouchableOpacity>

            {/* Center Floating AI Companion Medallion */}
            <View style={styles.centerFabWrapper}>
              <TouchableOpacity
                style={styles.centerFab}
                activeOpacity={0.85}
                onPress={() =>
                  onNavigateTab
                    ? onNavigateTab("ai")
                    : alert("AI Companion Activated!")
                }
              >
                <Image
                  source={require("../../assets/circle_fab_clean.png")}
                  style={styles.centerFabImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>

            {/* Tab 4: Messages */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() =>
                onNavigateTab
                  ? onNavigateTab("messages")
                  : setActiveTab("messages")
              }
              activeOpacity={0.7}
            >
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                  stroke="#64748b"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Line
                  x1="8"
                  y1="9"
                  x2="16"
                  y2="9"
                  stroke="#64748b"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
                <Line
                  x1="8"
                  y1="13"
                  x2="13"
                  y2="13"
                  stroke="#64748b"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.navTabText}>Messages</Text>
            </TouchableOpacity>

            {/* Tab 5: Profile */}
            <TouchableOpacity
              style={styles.navTab}
              onPress={() =>
                onNavigateTab
                  ? onNavigateTab("profile")
                  : setActiveTab("profile")
              }
              activeOpacity={0.7}
            >
              <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                <Circle
                  cx="12"
                  cy="12"
                  r="9.5"
                  stroke="#64748b"
                  strokeWidth={1.9}
                />
                <Circle
                  cx="12"
                  cy="9.5"
                  r="3.2"
                  stroke="#64748b"
                  strokeWidth={1.8}
                />
                <Path
                  d="M6.5 17.5c1.4-2.2 3.3-3.2 5.5-3.2s4.1 1 5.5 3.2"
                  stroke="#64748b"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.navTabText}>Profile</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  backgroundContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    overflow: "hidden",
    backgroundColor: "#ffffff",
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  backgroundFade: {
    ...StyleSheet.absoluteFillObject,
  },
  safeArea: {
    flex: 1,
  },
  searchBarContainer: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? 14 : 6,
    paddingBottom: 12,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    borderRadius: 26,
    height: 48,
    paddingHorizontal: 20,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1.2,
    borderColor: "#f1f5f9",
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    fontSize: 14.5,
    color: "#0f172a",
    includeFontPadding: false,
    paddingVertical: 0,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
  },
  welcomeSection: {
    marginBottom: 16,
  },
  welcomeSub: {
    fontSize: 13.5,
    color: "#334155",
    fontWeight: "500",
  },
  welcomeName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#000000ff",
    letterSpacing: -0.3,
    marginTop: 2,
  },
  overviewCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1.2,
    borderColor: "#bebfc0ff",
    marginBottom: 2,
  },
  cardHeader: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 12,
  },
  overviewStatsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 13,
    color: "#64748b",
    fontWeight: "500",
  },
  gaugeContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1.4,
  },
  gaugeImage: {
    width: 108,
    height: 92,
  },
  gaugeRing: {
    width: 130,
    height: 78,
    alignItems: "center",
    justifyContent: "flex-start",
    position: "relative",
  },
  gaugeContent: {
    position: "absolute",
    top: 10,
    alignItems: "center",
  },
  gaugeValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0f172a",
    letterSpacing: -0.4,
    marginTop: 1,
  },
  gaugeLabel: {
    fontSize: 11,
    color: "#64748b",
    fontWeight: "500",
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0f172a",
  },
  viewAllText: {
    fontSize: 13.5,
    fontWeight: "600",
    color: "#18181b",
  },
  horizontalList: {
    paddingRight: 20,
    gap: 14,
  },
  coachingCard: {
    width: 172,
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 10,
    borderWidth: 1.2,
    borderColor: "#e5e7eb",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardImageContainer: {
    height: 155,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "#e2e8f0",
    position: "relative",
  },
  cardCoverImage: {
    width: "100%",
    height: "100%",
  },
  timerBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#dc2626",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
    zIndex: 2,
  },
  timerText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#ffffff",
  },
  studentNameOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 52,
    justifyContent: "flex-end",
    paddingHorizontal: 10,
    paddingBottom: 8,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  studentNameText: {
    fontSize: 14.5,
    fontWeight: "700",
    color: "#ffffff",
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  cardBody: {
    paddingTop: 10,
    paddingHorizontal: 2,
    paddingBottom: 2,
  },
  subjectRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 2,
  },
  subjectIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  subjectTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0f172a",
  },
  modeSubText: {
    fontSize: 11,
    color: "#64748b",
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#f8fafc",
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 6,
    marginBottom: 10,
  },
  metaCol: {
    alignItems: "center",
  },
  metaVal: {
    fontSize: 10.5,
    fontWeight: "700",
    color: "#0f172a",
  },
  metaLbl: {
    fontSize: 9,
    color: "#94a3b8",
  },
  metaDivider: {
    width: 1,
    height: 16,
    backgroundColor: "#e2e8f0",
  },
  cardActionBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#162b32",
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  cardActionBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#ffffff",
  },
  actionArrowCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  courseCardWrapper: {
    width: 172,
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 10,
    borderWidth: 1.2,
    borderColor: "#e5e7eb",
    shadowColor: "#0f172a",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  bookCanvas: {
    width: "100%",
    height: 125,
    borderRadius: 18,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#0d2b45",
    alignItems: "center",
    justifyContent: "center",
  },
  coursePillBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    zIndex: 2,
  },
  pillBadgeLive: {
    backgroundColor: "#d1fae5",
  },
  pillBadgeDraft: {
    backgroundColor: "#d1fae5",
  },
  coursePillText: {
    fontSize: 10,
    fontWeight: "700",
  },
  pillTextLive: {
    color: "#059669",
  },
  pillTextDraft: {
    color: "#059669",
  },
  courseCardBody: {
    paddingTop: 10,
    paddingHorizontal: 2,
    paddingBottom: 2,
  },
  courseCardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 8,
  },
  courseTagsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  courseTagPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    gap: 3,
  },
  courseTagSymbol: {
    fontSize: 10,
    fontStyle: "italic",
    fontWeight: "700",
    color: "#64748b",
  },
  courseTagLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#334155",
  },
  courseBoardText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#64748b",
    marginBottom: 6,
  },
  courseMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 10,
  },
  courseMetaIcon: {
    fontSize: 11,
  },
  courseMetaText: {
    fontSize: 11,
    color: "#64748b",
    fontWeight: "500",
  },
  courseMetaBullet: {
    fontSize: 10,
    color: "#94a3b8",
    marginHorizontal: 2,
  },
  bottomBarContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "#ffffff",
    width: "92%",
    maxWidth: 460,
    height: 66,
    borderRadius: 33,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.09,
    shadowRadius: 14,
    elevation: 8,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  navTab: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  navTabText: {
    fontSize: 10.5,
    fontWeight: "500",
    color: "#64748b",
    marginTop: 3,
  },
  navTabTextActive: {
    color: "#0f172a",
    fontWeight: "700",
  },
  centerFabWrapper: {
    top: -14,
    alignItems: "center",
    justifyContent: "center",
  },
  centerFab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#2563eb",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  centerFabImage: {
    width: 56,
    height: 56,
  },
});