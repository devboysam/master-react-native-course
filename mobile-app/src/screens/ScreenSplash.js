import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Text, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';
import Screen from '../components/Screen';

export default function ScreenSplash({ navigation }) {
  const scale = useRef(new Animated.Value(0.92)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const coral = '#F26A4A';
  const ink = '#16110d';

  useEffect(() => {
    Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true
      })
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, 1600);

    return () => clearTimeout(timer);
  }, [navigation, opacity, scale]);

  return (
    <Screen style={{ backgroundColor: ink, alignItems: 'center', justifyContent: 'center' }} edges={[]}>
      <Animated.View style={{ alignItems: 'center', paddingHorizontal: 36, transform: [{ scale }], opacity }}>
        <Svg width={96} height={96} viewBox="0 0 220 220">
          <Path d="M110 6c52 0 78 0 92 14s14 40 14 92-0 78-14 92-40 14-92 14-78 0-92-14S4 174 4 122s-0-78 14-92S58 6 110 6Z" fill={coral} />
          <G fill="none" stroke={ink} strokeWidth={6}>
            <Ellipse cx="110" cy="110" rx="84" ry="32" />
            <Ellipse cx="110" cy="110" rx="84" ry="32" transform="rotate(60 110 110)" />
            <Ellipse cx="110" cy="110" rx="84" ry="32" transform="rotate(120 110 110)" />
          </G>
          <Circle cx="110" cy="110" r="14" fill={ink} />
        </Svg>
        <Text
          style={{
            marginTop: 16,
            fontSize: 30,
            fontFamily: 'Manrope_800ExtraBold',
            fontWeight: '800',
            letterSpacing: -0.8,
            color: '#fff'
          }}
        >
          Master <Text style={{ color: coral }}>RN</Text>
        </Text>
        <Text
          style={{
            marginTop: 16,
            fontFamily: 'JetBrainsMono_700Bold',
            fontSize: 10,
            fontWeight: '700',
            color: 'rgba(255,255,255,0.55)',
            letterSpacing: 2
          }}
        >
          // LEARN · SHIP · NATIVE
        </Text>
      </Animated.View>
    </Screen>
  );
}
