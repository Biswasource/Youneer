import React from 'react';
import CreateAccountScreen from './CreateAccountScreen';

export default function TeacherCreateAccountScreen(props) {
  return <CreateAccountScreen {...props} initialProfileType="teacher" />;
}

