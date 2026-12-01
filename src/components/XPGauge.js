import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

/**
 * XPGauge – circular XP card with a green progress arc,
 * a lightning-bolt badge, the XP value and a label.
 *
 * Props:
 *  - value    : number shown in the centre (default 1250)
 *  - progress : 0–1, how much of the arc is filled (default 0.45)
 *  - size     : outer size in px (default 110)
 */
export default function XPGauge({ value = 1250, progress = 0.45, size = 110 }) {
  const stroke = Math.round(size * 0.065);
  const r = (size - stroke) / 2;
  const c = size / 2;

  // Arc spans 270° (open at the bottom). Starts bottom-left, goes clockwise.
  const sweep = 270;
  const startAngle = 135; // degrees, measured clockwise from +x axis

  const polar = (deg) => {
    const rad = (deg * Math.PI) / 180;
    return [c + r * Math.cos(rad), c + r * Math.sin(rad)];
  };

  const arc = (from, to) => {
    const [x1, y1] = polar(from);
    const [x2, y2] = polar(to);
    const large = to - from > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };

  const clamped = Math.min(Math.max(progress, 0), 1);
  const trackPath = arc(startAngle, startAngle + sweep);
  const valuePath = arc(startAngle, startAngle + sweep * clamped);

  const badgeSize = Math.round(size * 0.2);
  const iconSize = Math.round(badgeSize * 0.6);
  const valueFontSize = Math.round(size * 0.17);
  const labelFontSize = Math.max(11, Math.round(size * 0.092));

  const gaugeHeight = Math.round(size * 0.86);

  return (
    <View style={[styles.container, { width: size, height: gaugeHeight }]}>
      <Svg width={size} height={size} style={{ position: 'absolute', top: 0, left: 0 }}>
        <Path
          d={trackPath}
          fill="none"
          stroke="#E6E8EB"
          strokeWidth={stroke}
          strokeLinecap="round"
        />
        {clamped > 0 && (
          <Path
            d={valuePath}
            fill="none"
            stroke="#1FA463"
            strokeWidth={stroke}
            strokeLinecap="round"
          />
        )}
      </Svg>

      <View style={styles.content}>
        {/* Lightning badge */}
        <View
          style={[
            styles.badge,
            {
              width: badgeSize,
              height: badgeSize,
              borderRadius: Math.round(badgeSize * 0.32),
            },
          ]}
        >
          <Svg
            width={iconSize}
            height={iconSize}
            viewBox="0 0 24 24"
            fill="#1FA463"
            stroke="#1FA463"
            strokeWidth={1.5}
            strokeLinejoin="round"
          >
            <Path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
          </Svg>
        </View>

        <Text style={[styles.valueText, { fontSize: valueFontSize }]}>
          {typeof value === 'number' ? value.toLocaleString('en-US') : value}
        </Text>
        <Text style={[styles.labelText, { fontSize: labelFontSize }]}>
          XP points
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    backgroundColor: '#DDF5E6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  valueText: {
    fontWeight: '700',
    color: '#111827',
    letterSpacing: -0.4,
    includeFontPadding: false,
  },
  labelText: {
    fontWeight: '500',
    color: '#6B7280',
    marginTop: 1,
    includeFontPadding: false,
  },
});