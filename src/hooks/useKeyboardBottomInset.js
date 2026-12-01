import { Platform } from 'react-native';

/**
 * Returns fixed bottom inset so bottom buttons stay at the bottom of the screen
 * rather than floating up above the keyboard.
 */
export function useKeyboardBottomInset(defaultBottom = Platform.OS === 'ios' ? 10 : 18) {
  return defaultBottom;
}
