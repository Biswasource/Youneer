import React, { useState, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './src/screens/SplashScreen';
import LanguageScreen from './src/screens/LanguageScreen';
import CreateAccountScreen from './src/screens/CreateAccountScreen';
import AccountDetailsScreen from './src/screens/AccountDetailsScreen';
import OtpScreen from './src/screens/OtpScreen';
import SetPasswordScreen from './src/screens/SetPasswordScreen';
import HomeScreen from './src/screens/HomeScreen';
import EducationScreen from './src/screens/EducationScreen';
import SkillsScreen from './src/screens/SkillsScreen';
import GoalsScreen from './src/screens/GoalsScreen';
import TeacherContactScreen from './src/screens/TeacherContactScreen';
import TeacherOtpScreen from './src/screens/TeacherOtpScreen';
import TeacherPasswordScreen from './src/screens/TeacherPasswordScreen';
import TeacherApprovalScreen from './src/screens/TeacherApprovalScreen';
import TeacherHomeScreen from './src/screens/TeacherHomeScreen';
import TeacherCoursesScreen from './src/screens/TeacherCoursesScreen';
import CourseDetailsScreen from './src/screens/CourseDetailsScreen';
import TeacherCourseDetailsScreen from './src/screens/TeacherCourseDetailsScreen';
import TeacherEditCourseScreen from './src/screens/TeacherEditCourseScreen';
import TeacherStudentsScreen from './src/screens/TeacherStudentsScreen';
import StudentProfileScreen from './src/screens/StudentProfileScreen';
import ConnectStudentScreen from './src/screens/ConnectStudentScreen';
import CoinsSpentScreen from './src/screens/CoinsSpentScreen';
import TeacherChatScreen from './src/screens/TeacherChatScreen';
import TeacherMessagesScreen from './src/screens/TeacherMessagesScreen';
import StudentRequestScreen from './src/screens/StudentRequestScreen';
import TeacherProfileScreen from './src/screens/TeacherProfileScreen';
import TeacherPremiumScreen from './src/screens/TeacherPremiumScreen';
import TeacherPremiumPlansScreen from './src/screens/TeacherPremiumPlansScreen';
import AICompanionScreen from './src/screens/AICompanionScreen';
import MyStuffScreen from './src/screens/MyStuffScreen';
import ProfileCompletedScreen from './src/screens/ProfileCompletedScreen';
import StudentMyProfileScreen from './src/screens/StudentMyProfileScreen';
import AnimatedScreenWrapper from './src/components/AnimatedScreenWrapper';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash'); // 'splash' | 'language' | 'createAccount' | 'accountDetails' | 'otp' | 'setPassword' | 'home'
  const [aiReturnScreen, setAiReturnScreen] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [userProfile, setUserProfile] = useState({
    language: 'en',
    profileType: 'student',
    studentAvatarIndex: 0,
    studentGender: 'boy',
    institutionType: '',
    schoolName: '',
    class: '',
    country: '',
    board: '',
    parentOnboard: false,
    fullName: '',
    rawNumber: '',
    mobileNumber: '',
    email: '',
  });

  const navigateTo = (screen) => {
    setCurrentScreen(screen);
  };

  const openAICompanion = (fromScreen) => {
    setAiReturnScreen(fromScreen || currentScreen || 'home');
    navigateTo('aiCompanion');
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onContinue={() => navigateTo('language')} />;

      case 'language':
        return (
          <LanguageScreen
            onBack={() => navigateTo('splash')}
            onSelectLanguage={(lang) => {
              setUserProfile((prev) => ({ ...prev, language: lang }));
            }}
            onContinue={(lang) => {
              setUserProfile((prev) => ({ ...prev, language: lang }));
              navigateTo('createAccount');
            }}
          />
        );

      case 'createAccount':
        return (
          <CreateAccountScreen
            onBack={() => navigateTo('language')}
            onContinue={(accountData) => {
              setUserProfile((prev) => ({ ...prev, ...accountData }));
              if (accountData.profileType === 'teacher') {
                navigateTo('teacherContact');
              } else {
                navigateTo('accountDetails');
              }
            }}
          />
        );

      case 'teacherContact':
        return (
          <TeacherContactScreen
            accountData={userProfile}
            onBack={() => navigateTo('createAccount')}
            onContinue={(contactData) => {
              setUserProfile((prev) => ({ ...prev, ...contactData }));
              navigateTo('teacherOtp');
            }}
            onLogin={() => {
              alert('Redirecting to Login');
            }}
          />
        );

      case 'teacherOtp':
        return (
          <TeacherOtpScreen
            contactInfo={
              userProfile.contactInfo ||
              userProfile.email ||
              userProfile.mobileNumber ||
              'meera@example.com'
            }
            onBack={() => navigateTo('teacherContact')}
            onContinue={(otpData) => {
              setUserProfile((prev) => ({ ...prev, ...otpData }));
              navigateTo('teacherPassword');
            }}
          />
        );

      case 'teacherPassword':
        return (
          <TeacherPasswordScreen
            accountData={userProfile}
            onBack={() => navigateTo('teacherOtp')}
            onContinue={(passwordData) => {
              setUserProfile((prev) => ({ ...prev, ...passwordData }));
              navigateTo('teacherApproval');
            }}
            onLogin={() => {
              alert('Redirecting to Login');
            }}
          />
        );

      case 'teacherApproval':
        return (
          <TeacherApprovalScreen
            accountData={userProfile}
            onBack={() => navigateTo('teacherPassword')}
            onContinue={(approvalData) => {
              setUserProfile((prev) => ({ ...prev, ...approvalData }));
              navigateTo('home');
            }}
          />
        );

      case 'accountDetails':
        return (
          <AccountDetailsScreen
            accountData={userProfile}
            onBack={() => navigateTo('createAccount')}
            onContinue={(fullData) => {
              setUserProfile((prev) => ({ ...prev, ...fullData }));
              navigateTo('otp');
            }}
            onLogin={() => {
              alert('Redirecting to Login');
            }}
          />
        );

      case 'otp':
        return (
          <OtpScreen
            phoneNumber={userProfile.mobileNumber || '+91 784 813 0003'}
            onBack={() => navigateTo('accountDetails')}
            onContinue={(otpData) => {
              navigateTo('setPassword');
            }}
          />
        );

      case 'setPassword':
        return (
          <SetPasswordScreen
            accountData={userProfile}
            onBack={() =>
              navigateTo(
                userProfile.profileType === 'teacher' ? 'teacherOtp' : 'otp'
              )
            }
            onContinue={(finalData) => {
              setUserProfile((prev) => ({ ...prev, ...finalData }));
              navigateTo('home');
            }}
            onLogin={() => {
              alert('Redirecting to Login');
            }}
          />
        );

      case 'home':
        if (userProfile.profileType === 'teacher') {
          return (
            <TeacherHomeScreen
              userProfile={userProfile}
              onBack={() => navigateTo('teacherApproval')}
              onViewAllCourses={() => navigateTo('teacherCourses')}
              onSelectCourse={(course) => {
                setSelectedCourse(course);
                navigateTo('courseDetails');
              }}
              onNavigateTab={(tab) => {
                if (tab === 'students') navigateTo('teacherStudents');
                if (tab === 'messages') navigateTo('teacherMessages');
                if (tab === 'profile') navigateTo('teacherProfile');
                if (tab === 'ai') openAICompanion('home');
              }}
            />
          );
        }
        return (
          <HomeScreen
            userProfile={userProfile}
            onBack={() => navigateTo('setPassword')}
            onNavigateTab={(tab) => {
              if (tab === 'myStuff') navigateTo('myStuff');
              if (tab === 'profile') navigateTo('studentMyProfile');
            }}
            onPressEducation={() => navigateTo('education')}
            onPressSkills={() => navigateTo('skills')}
            onPressGoals={() => navigateTo('goals')}
            onPressAI={() => openAICompanion('home')}
          />
        );

      case 'myStuff':
        return (
          <MyStuffScreen
            onBack={() => navigateTo('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home');
              if (tab === 'profile') navigateTo('studentMyProfile');
            }}
            onPressAI={() => openAICompanion('myStuff')}
          />
        );

      case 'studentMyProfile':
        return (
          <StudentMyProfileScreen
            userProfile={userProfile}
            onBack={() => navigateTo('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home');
              if (tab === 'myStuff') navigateTo('myStuff');
            }}
            onPressCompleteProfile={() => navigateTo('education')}
            onPressAI={() => openAICompanion('studentMyProfile')}
            onLogout={() => navigateTo('splash')}
          />
        );

      case 'teacherStudents':
        return (
          <TeacherStudentsScreen
            onBack={() => navigateTo('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home');
              if (tab === 'messages') navigateTo('teacherMessages');
              if (tab === 'profile') navigateTo('teacherProfile');
              if (tab === 'ai') openAICompanion('teacherStudents');
            }}
            onSelectStudent={(student) => {
              setSelectedStudent(student);
              navigateTo('studentProfile');
            }}
            onMessageStudent={(student) => {
              setSelectedStudent(student);
              navigateTo('connectStudent');
            }}
            onViewRequest={(req) => {
              setSelectedRequest(req);
              navigateTo('studentRequest');
            }}
          />
        );

      case 'studentRequest':
        return (
          <StudentRequestScreen
            request={selectedRequest || {}}
            onBack={() => navigateTo('teacherStudents')}
            onConnect={() => {
              setSelectedStudent({
                name: selectedRequest?.studentName || 'Zain Ahmed',
                coins: '59 coins',
              });
              navigateTo('connectStudent');
            }}
          />
        );

      case 'studentProfile':
        return (
          <StudentProfileScreen
            student={selectedStudent || {}}
            onBack={() => navigateTo('teacherStudents')}
            onMessage={() => navigateTo('connectStudent')}
          />
        );

      case 'connectStudent':
        return (
          <ConnectStudentScreen
            student={selectedStudent || {}}
            onBack={() => navigateTo('studentProfile')}
            onNotNow={() => navigateTo('studentProfile')}
            onConfirm={() => navigateTo('coinsSpent')}
          />
        );

      case 'coinsSpent':
        return (
          <CoinsSpentScreen
            student={selectedStudent || {}}
            spentAmount={59}
            beforeBalance={100}
            onContinueToChat={() => navigateTo('teacherChat')}
          />
        );

      case 'teacherChat':
        return (
          <TeacherChatScreen
            student={selectedStudent || {}}
            onBack={() => navigateTo('teacherMessages')}
          />
        );

      case 'teacherMessages':
        return (
          <TeacherMessagesScreen
            onBack={() => navigateTo('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home');
              if (tab === 'students') navigateTo('teacherStudents');
              if (tab === 'profile') navigateTo('teacherProfile');
              if (tab === 'ai') openAICompanion('teacherMessages');
            }}
            onSelectConversation={(student) => {
              setSelectedStudent(student);
              navigateTo('teacherChat');
            }}
          />
        );

      case 'teacherProfile':
        return (
          <TeacherProfileScreen
            userProfile={userProfile}
            onBack={() => navigateTo('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home');
              if (tab === 'students') navigateTo('teacherStudents');
              if (tab === 'messages') navigateTo('teacherMessages');
              if (tab === 'ai') openAICompanion('teacherProfile');
            }}
            onExplorePremium={() => navigateTo('teacherPremium')}
            onOpenWallet={() => alert('Wallet details')}
          />
        );

      case 'teacherPremium':
        return (
          <TeacherPremiumScreen
            onBack={() => navigateTo('teacherProfile')}
            onMaybeLater={() => navigateTo('teacherProfile')}
            onExplorePlans={() => navigateTo('teacherPremiumPlans')}
          />
        );

      case 'teacherPremiumPlans':
        return (
          <TeacherPremiumPlansScreen
            onBack={() => navigateTo('teacherPremium')}
            onContinueWithPlan={(plan) => {
              alert(`Subscribed to ${plan} plan!`);
              navigateTo('teacherProfile');
            }}
            onSetUpGroup={() => {
              alert('Set up group collaborative flow');
            }}
          />
        );

      case 'teacherCourses':
        return (
          <TeacherCoursesScreen
            onBack={() => navigateTo('home')}
            onCreateCourse={() => {
              setSelectedCourse(null);
              navigateTo('editCourse');
            }}
            onSelectCourse={(course) => {
              setSelectedCourse(course);
              navigateTo('courseDetails');
            }}
          />
        );

      case 'courseDetails':
        return (
          <TeacherCourseDetailsScreen
            course={selectedCourse || {}}
            onBack={() => navigateTo('teacherCourses')}
            onEditCourse={() => navigateTo('editCourse')}
          />
        );

      case 'editCourse':
        return (
          <TeacherEditCourseScreen
            course={selectedCourse || {}}
            onBack={() => {
              if (selectedCourse) navigateTo('courseDetails');
              else navigateTo('teacherCourses');
            }}
            onSave={(updatedCourse) => {
              setSelectedCourse((prev) => ({ ...(prev || {}), ...updatedCourse }));
            }}
            onViewCourse={() => {
              navigateTo('courseDetails');
            }}
          />
        );

      case 'education':
        return (
          <EducationScreen
            userProfile={userProfile}
            onBack={() => navigateTo('home')}
            onContinue={(educationData) => {
              setUserProfile((prev) => ({ ...prev, ...educationData }));
              navigateTo('skills');
            }}
          />
        );

      case 'skills':
        return (
          <SkillsScreen
            userProfile={userProfile}
            onBack={() => navigateTo('home')}
            onContinue={(skillsData) => {
              setUserProfile((prev) => ({ ...prev, ...skillsData }));
              navigateTo('goals');
            }}
          />
        );

      case 'goals':
        return (
          <GoalsScreen
            userProfile={userProfile}
            onBack={() => navigateTo('home')}
            onContinue={(goalsData) => {
              setUserProfile((prev) => ({ ...prev, ...goalsData }));
              navigateTo('profileCompleted');
            }}
          />
        );

      case 'profileCompleted':
        return (
          <ProfileCompletedScreen
            userProfile={userProfile}
            onBack={() => navigateTo('goals')}
            onContinue={() => navigateTo('home')}
          />
        );

      case 'aiCompanion':
        return (
          <AICompanionScreen
            userProfile={userProfile}
            onBack={() => navigateTo(aiReturnScreen || 'home')}
          />
        );

      default:
        return <SplashScreen onContinue={() => navigateTo('language')} />;
    }
  };

  return (
    <SafeAreaProvider>
      <View
        style={[
          styles.container,
          currentScreen === 'splash' ? styles.bgSplash : styles.bgLight,
        ]}
      >
        <AnimatedScreenWrapper key={currentScreen}>
          {renderCurrentScreen()}
        </AnimatedScreenWrapper>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgSplash: {
    backgroundColor: '#04472e',
  },
  bgLight: {
    backgroundColor: '#ffffff',
  },
  screenWrapper: {
    flex: 1,
  },
});
