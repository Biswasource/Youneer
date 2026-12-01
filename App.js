import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  BackHandler,
  Platform,
  ToastAndroid,
} from 'react-native';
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
import SubjectDetailScreen from './src/screens/SubjectDetailScreen';
import FindTutorScreen from './src/screens/FindTutorScreen';
import TutorDetailScreen from './src/screens/TutorDetailScreen';
import AnimatedScreenWrapper from './src/components/AnimatedScreenWrapper';

export default function App() {
  const [history, setHistory] = useState(['splash']);
  const [transitionDir, setTransitionDir] = useState('push');
  const historyRef = useRef(history);
  const backOverrideRef = useRef(null);
  const lastBackPressRef = useRef(0);

  const currentScreen = history[history.length - 1] || 'splash';
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [selectedTutor, setSelectedTutor] = useState(null);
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
    dob: '',
    pinCode: '',
    selectedEducationType: '',
    boardName: '',
    subject: '',
    academicScore: '',
    skills: [],
    certificates: [],
    takenTests: [],
    careerGoals: [],
    targetColleges: [],
    targetCourses: [],
    fiveYearVision: '',
    isProfileCompleted: false,
  });

  const commitHistory = useCallback((updater, dir = 'push') => {
    const next = updater(historyRef.current);
    const safeNext = next.length > 0 ? next : ['language'];
    historyRef.current = safeNext;
    setTransitionDir(dir);
    setHistory(safeNext);
  }, []);

  const navigateTo = useCallback(
    (screen, options = {}) => {
      const { replace = false, resetRoot = false, isTabSwitch = false, setStack } = options;

      if (setStack && Array.isArray(setStack) && setStack.length > 0) {
        commitHistory(() => setStack, 'push');
        return;
      }

      if (resetRoot) {
        commitHistory(() => [screen], 'fade');
        return;
      }

      if (isTabSwitch) {
        commitHistory(
          () => (screen === 'home' ? ['home'] : ['home', screen]),
          'fade'
        );
        return;
      }

      if (replace) {
        commitHistory((prev) => [...prev.slice(0, -1), screen], 'push');
        return;
      }

      commitHistory(
        (prev) => (prev[prev.length - 1] === screen ? prev : [...prev, screen]),
        'push'
      );
    },
    [commitHistory]
  );

  const registerBackHandler = useCallback((fn) => {
    backOverrideRef.current = fn;
    return () => {
      if (backOverrideRef.current === fn) {
        backOverrideRef.current = null;
      }
    };
  }, []);

  const goBack = useCallback(
    (fallbackScreen) => {
      if (backOverrideRef.current && backOverrideRef.current()) {
        return true;
      }

      if (historyRef.current.length > 1) {
        commitHistory((prev) => prev.slice(0, -1), 'pop');
        return true;
      }

      const active = historyRef.current[historyRef.current.length - 1];
      if (fallbackScreen && fallbackScreen !== active) {
        commitHistory(() => [fallbackScreen], 'pop');
        return true;
      }

      return false;
    },
    [commitHistory]
  );

  useEffect(() => {
    if (Platform.OS !== 'android') return undefined;

    const onHardwareBackPress = () => {
      if (goBack()) {
        return true;
      }

      const now = Date.now();
      if (now - lastBackPressRef.current < 2000) {
        BackHandler.exitApp();
        return true;
      }

      lastBackPressRef.current = now;
      ToastAndroid.show('Press back again to exit', ToastAndroid.SHORT);
      return true;
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      onHardwareBackPress
    );

    return () => subscription.remove();
  }, [goBack]);

  const openAICompanion = useCallback(() => {
    navigateTo('aiCompanion');
  }, [navigateTo]);

  const canGoBack = history.length > 1 || currentScreen === 'editCourse';

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return (
          <SplashScreen
            onContinue={() => navigateTo('language', { resetRoot: true })}
          />
        );

      case 'language':
        return (
          <LanguageScreen
            onBack={() => goBack()}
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
            onBack={() => goBack('language')}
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
            onBack={() => goBack('createAccount')}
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
            onBack={() => goBack('teacherContact')}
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
            onBack={() => goBack('teacherOtp')}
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
            onBack={() => goBack('teacherPassword')}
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
            onBack={() => goBack('createAccount')}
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
            onBack={() => goBack('accountDetails')}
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
              goBack(userProfile.profileType === 'teacher' ? 'teacherOtp' : 'otp')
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
              onBack={() => goBack('teacherApproval')}
              onViewAllCourses={() => navigateTo('teacherCourses')}
              onSelectCourse={(course) => {
                setSelectedCourse(course);
                navigateTo('courseDetails');
              }}
              onNavigateTab={(tab) => {
                if (tab === 'students') {
                  navigateTo('teacherStudents', { isTabSwitch: true });
                }
                if (tab === 'messages') {
                  navigateTo('teacherMessages', { isTabSwitch: true });
                }
                if (tab === 'profile') {
                  navigateTo('teacherProfile', { isTabSwitch: true });
                }
                if (tab === 'ai') openAICompanion();
              }}
            />
          );
        }
        return (
          <HomeScreen
            userProfile={userProfile}
            onBack={() => goBack('setPassword')}
            onNavigateTab={(tab) => {
              if (tab === 'myStuff') navigateTo('myStuff', { isTabSwitch: true });
              if (tab === 'teacher') navigateTo('findTutor');
              if (tab === 'profile') {
                navigateTo('studentMyProfile', { isTabSwitch: true });
              }
            }}
            onPressEducation={() => navigateTo('education')}
            onPressSkills={() => navigateTo('skills')}
            onPressGoals={() => navigateTo('goals')}
            onPressAI={() => openAICompanion()}
            onPressSubject={(subj) => {
              setSelectedSubject(subj);
              navigateTo('subjectDetail');
            }}
            onSelectTutor={(tutor) => {
              setSelectedTutor(tutor);
              navigateTo('tutorDetail');
            }}
          />
        );

      case 'subjectDetail':
        return (
          <SubjectDetailScreen
            subject={selectedSubject || {}}
            onBack={() => goBack('home')}
            onSeeAllMentors={() => navigateTo('findTutor')}
            onSelectTutor={(tutor) => {
              setSelectedTutor(tutor);
              navigateTo('tutorDetail');
            }}
          />
        );

      case 'findTutor':
        return (
          <FindTutorScreen
            onBack={() => goBack('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home', { isTabSwitch: true });
              if (tab === 'myStuff') navigateTo('myStuff', { isTabSwitch: true });
              if (tab === 'profile') {
                navigateTo('studentMyProfile', { isTabSwitch: true });
              }
            }}
            onPressAI={() => openAICompanion()}
            onSelectTutor={(tutor) => {
              setSelectedTutor(tutor);
              navigateTo('tutorDetail');
            }}
          />
        );

      case 'tutorDetail':
        return (
          <TutorDetailScreen
            tutor={selectedTutor || {}}
            onBack={() => goBack('findTutor')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home', { isTabSwitch: true });
              if (tab === 'myStuff') navigateTo('myStuff', { isTabSwitch: true });
              if (tab === 'teacher') navigateTo('findTutor');
              if (tab === 'profile') {
                navigateTo('studentMyProfile', { isTabSwitch: true });
              }
            }}
            onPressAI={() => openAICompanion()}
          />
        );

      case 'myStuff':
        return (
          <MyStuffScreen
            onBack={() => goBack('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home', { isTabSwitch: true });
              if (tab === 'teacher') navigateTo('findTutor');
              if (tab === 'profile') {
                navigateTo('studentMyProfile', { isTabSwitch: true });
              }
            }}
            onPressAI={() => openAICompanion()}
          />
        );

      case 'studentMyProfile':
        return (
          <StudentMyProfileScreen
            userProfile={userProfile}
            onBack={() => goBack('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home', { isTabSwitch: true });
              if (tab === 'myStuff') navigateTo('myStuff', { isTabSwitch: true });
              if (tab === 'teacher') navigateTo('findTutor');
            }}
            onPressCompleteProfile={() => navigateTo('education')}
            onPressAI={() => openAICompanion()}
            onLogout={() => navigateTo('language', { resetRoot: true })}
          />
        );

      case 'teacherStudents':
        return (
          <TeacherStudentsScreen
            onBack={() => goBack('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home', { isTabSwitch: true });
              if (tab === 'messages') {
                navigateTo('teacherMessages', { isTabSwitch: true });
              }
              if (tab === 'profile') {
                navigateTo('teacherProfile', { isTabSwitch: true });
              }
              if (tab === 'ai') openAICompanion();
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
            onBack={() => goBack('teacherStudents')}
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
            onBack={() => goBack('teacherStudents')}
            onMessage={() => navigateTo('connectStudent')}
          />
        );

      case 'connectStudent':
        return (
          <ConnectStudentScreen
            student={selectedStudent || {}}
            onBack={() => goBack('studentProfile')}
            onNotNow={() => goBack('studentProfile')}
            onConfirm={() => navigateTo('coinsSpent')}
          />
        );

      case 'coinsSpent':
        return (
          <CoinsSpentScreen
            student={selectedStudent || {}}
            spentAmount={59}
            beforeBalance={100}
            onContinueToChat={() =>
              navigateTo('teacherChat', {
                setStack: ['home', 'teacherMessages', 'teacherChat'],
              })
            }
          />
        );

      case 'teacherChat':
        return (
          <TeacherChatScreen
            student={selectedStudent || {}}
            onBack={() => goBack('teacherMessages')}
          />
        );

      case 'teacherMessages':
        return (
          <TeacherMessagesScreen
            onBack={() => goBack('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home', { isTabSwitch: true });
              if (tab === 'students') {
                navigateTo('teacherStudents', { isTabSwitch: true });
              }
              if (tab === 'profile') {
                navigateTo('teacherProfile', { isTabSwitch: true });
              }
              if (tab === 'ai') openAICompanion();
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
            onBack={() => goBack('home')}
            onNavigateTab={(tab) => {
              if (tab === 'home') navigateTo('home', { isTabSwitch: true });
              if (tab === 'students') {
                navigateTo('teacherStudents', { isTabSwitch: true });
              }
              if (tab === 'messages') {
                navigateTo('teacherMessages', { isTabSwitch: true });
              }
              if (tab === 'ai') openAICompanion();
            }}
            onExplorePremium={() => navigateTo('teacherPremium')}
            onOpenWallet={() => alert('Wallet details')}
            onLogout={() => navigateTo('language', { resetRoot: true })}
          />
        );

      case 'teacherPremium':
        return (
          <TeacherPremiumScreen
            onBack={() => goBack('teacherProfile')}
            onMaybeLater={() => goBack('teacherProfile')}
            onExplorePlans={() => navigateTo('teacherPremiumPlans')}
          />
        );

      case 'teacherPremiumPlans':
        return (
          <TeacherPremiumPlansScreen
            onBack={() => goBack('teacherPremium')}
            onContinueWithPlan={(plan) => {
              alert(`Subscribed to ${plan} plan!`);
              navigateTo('teacherProfile', {
                setStack: ['home', 'teacherProfile'],
              });
            }}
            onSetUpGroup={() => {
              alert('Set up group collaborative flow');
            }}
          />
        );

      case 'teacherCourses':
        return (
          <TeacherCoursesScreen
            onBack={() => goBack('home')}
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
            onBack={() => goBack('teacherCourses')}
            onEditCourse={() => navigateTo('editCourse')}
          />
        );

      case 'editCourse':
        return (
          <TeacherEditCourseScreen
            course={selectedCourse || {}}
            onBack={() => goBack(selectedCourse ? 'courseDetails' : 'teacherCourses')}
            onRegisterBackHandler={registerBackHandler}
            onSave={(updatedCourse) => {
              setSelectedCourse((prev) => ({ ...(prev || {}), ...updatedCourse }));
            }}
            onViewCourse={() => {
              navigateTo('courseDetails', { replace: true });
            }}
          />
        );

      case 'education':
        return (
          <EducationScreen
            userProfile={userProfile}
            onBack={() => goBack('home')}
            onContinue={(educationData) => {
              setUserProfile((prev) => ({
                ...prev,
                ...educationData,
                board: educationData.boardName || educationData.board || prev.board,
              }));
              navigateTo('skills');
            }}
          />
        );

      case 'skills':
        return (
          <SkillsScreen
            userProfile={userProfile}
            onBack={() => goBack('home')}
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
            onBack={() => goBack('home')}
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
            onBack={() => goBack('goals')}
            onContinue={() => {
              setUserProfile((prev) => ({ ...prev, isProfileCompleted: true }));
              navigateTo('home', { resetRoot: true });
            }}
          />
        );

      case 'aiCompanion':
        return (
          <AICompanionScreen
            userProfile={userProfile}
            onBack={() => goBack('home')}
          />
        );

      default:
        return (
          <SplashScreen
            onContinue={() => navigateTo('language', { resetRoot: true })}
          />
        );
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
        <AnimatedScreenWrapper
          key={currentScreen}
          direction={transitionDir}
          canGoBack={canGoBack}
          onSwipeBack={goBack}
        >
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
