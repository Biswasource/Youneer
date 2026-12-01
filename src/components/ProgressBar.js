import React from 'react';
import { View, StyleSheet } from 'react-native';

/**
 * Exact 3-Segment Progress Bar Component matching design reference:
 * - Completed Step: Solid emerald green pill (#0EC445) with darker emerald edge (#00AB34)
 * - Active Step: Outlined emerald capsule (#00AB34) containing centered solid green pill (#0EC445)
 * - Inactive Step: Solid neutral grey pill (#B9B9B9)
 *
 * @param {number} step - Current active step (1-indexed: 1, 2, 3...)
 * @param {number} totalSteps - Total number of steps (default 3)
 * @param {object} style - Optional additional container styles
 */
export default function ProgressBar({ step = 1, totalSteps = 3, style }) {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <View style={[styles.container, style]}>
      {steps.map((num) => {
        const isCompleted = num < step;
        const isActive = num === step;

        return (
          <View key={num} style={styles.segmentWrapper}>
            {isActive ? (
              <View style={styles.activeOuterPill}>
                <View style={styles.activeInnerPill} />
              </View>
            ) : isCompleted ? (
              <View style={styles.completedPill} />
            ) : (
              <View style={styles.inactivePill} />
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 16,
    gap: 8,
  },
  segmentWrapper: {
    flex: 1,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeOuterPill: {
    width: '100%',
    height: 14,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: '#00AB34',
    backgroundColor: 'transparent',
    paddingHorizontal: 3.5,
    paddingVertical: 1.8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeInnerPill: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#0EC445',
    borderWidth: 0.8,
    borderColor: '#00AB34',
  },
  completedPill: {
    width: '100%',
    height: 7.5,
    borderRadius: 999,
    backgroundColor: '#0EC445',
    borderWidth: 0.8,
    borderColor: '#00AB34',
  },
  inactivePill: {
    width: '100%',
    height: 7.5,
    borderRadius: 999,
    backgroundColor: '#B9B9B9',
  },
});

