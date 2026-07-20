import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Rect, RadialGradient, Stop } from 'react-native-svg';
import { aurora, colors } from '@/theme';

export function AuroraBackground() {
  return (
    <View style={[StyleSheet.absoluteFill, styles.base]} pointerEvents="none">
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
        <Defs>
          {aurora.map((blob, i) => (
            <RadialGradient key={i} id={`aurora-${i}`} cx={blob.cx} cy={blob.cy} r={blob.r}>
              <Stop offset="0" stopColor={blob.color} stopOpacity={blob.opacity} />
              <Stop offset="1" stopColor={blob.color} stopOpacity={0} />
            </RadialGradient>
          ))}
        </Defs>
        {aurora.map((_, i) => (
          <Rect key={i} x="0" y="0" width="100%" height="100%" fill={`url(#aurora-${i})`} />
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { backgroundColor: colors.bg },
});
