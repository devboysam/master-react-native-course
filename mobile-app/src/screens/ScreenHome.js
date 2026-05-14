import React, { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Path, Polygon } from 'react-native-svg';
import { useTheme } from '../theme/ThemeProvider';
import TopHeader from '../components/TopHeader';
import { Icon, Icons } from '../components/Icon';
import { Chip, PillButton } from '../components/Ui';
import Screen from '../components/Screen';
import { getAuthStatus, setAuthStatus } from '../storage';

export default function ScreenHome() {
  const { theme } = useTheme();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    getAuthStatus().then(setIsLoggedIn);
  }, []);

  const handleLoginPress = async () => {
    await setAuthStatus(true);
    setIsLoggedIn(true);
  };

  return (
    <Screen>
      <TopHeader isLoggedIn={isLoggedIn} onLoginPress={handleLoginPress} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 140 }}>
        <View style={{ backgroundColor: theme.card, borderRadius: 26, padding: 18 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Chip color={theme.coralSoft} textColor={theme.coralDeep}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Icon d={Icons.refresh} size={12} strokeWidth={2.2} color={theme.coralDeep} />
                <Text style={{ fontSize: 11, fontWeight: '700', color: theme.coralDeep }}>Continue Lesson</Text>
              </View>
            </Chip>
            <Text style={{ fontSize: 12, fontWeight: '700', color: theme.mute }}>3/5</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
            <Text style={{ fontSize: 20, fontWeight: '800', lineHeight: 24, color: theme.text, maxWidth: 180 }}>
              Quick access to{'\n'}the next lesson
            </Text>
            <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: theme.ink, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: 13, fontWeight: '800' }}>GO!</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 16 }}>
            {[1, 2, 3, 4, 5].map((n) => {
              const done = n < 3;
              const current = n === 3;
              return (
                <View key={n} style={{ flex: 1, alignItems: 'center' }}>
                  <View
                    style={{
                      height: 44,
                      width: '100%',
                      borderRadius: 12,
                      backgroundColor: current ? theme.coralSoft : theme.cardAlt,
                      borderWidth: current ? 2 : 0,
                      borderColor: current ? theme.coral : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Svg width="22" height="22" viewBox="0 0 24 24">
                      <Polygon
                        points="12,2 14.5,9 22,9 16,13.5 18,21 12,17 6,21 8,13.5 2,9 9.5,9"
                        fill={done || current ? theme.yellow : theme.cardAlt}
                        stroke={theme.coralDeep}
                        strokeWidth={done || current ? 1.2 : 1.5}
                      />
                    </Svg>
                  </View>
                  <Text style={{ fontSize: 10, fontWeight: '700', color: theme.textSoft, marginTop: 6 }}>Day {n}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 22 }}>
          <Text style={{ fontSize: 22, fontWeight: '800', color: theme.text }}>Path View</Text>
          <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}>
            <Icon d={Icons.search} size={18} color={theme.text} />
          </View>
        </View>

        <View style={{ marginTop: 14, position: 'relative', height: 174 }}>
          <View style={{ position: 'absolute', top: 18, left: 12, right: 12, height: 150, backgroundColor: theme.cardAlt, borderRadius: 22, opacity: 0.6 }} />
          <View style={{ position: 'absolute', top: 10, left: 6, right: 6, height: 158, backgroundColor: theme.coral, borderRadius: 24, opacity: 0.5 }} />
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0, borderRadius: 24, overflow: 'hidden', backgroundColor: theme.yellow, padding: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Chip color="#fff8dc" textColor={theme.text}>Module 03 - Hooks</Chip>
              <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: theme.ink, alignItems: 'center', justifyContent: 'center' }}>
                <Icon d={Icons.arrowUp} size={14} color="#fff" style={{ transform: [{ rotate: '45deg' }] }} />
              </View>
            </View>
            <Text style={{ marginTop: 10, fontSize: 22, fontWeight: '800', lineHeight: 24, color: theme.text, maxWidth: 200 }}>
              useState, useEffect, useMemo
            </Text>
            <View style={{ marginTop: 12 }}>
              <PillButton dark>START NOW</PillButton>
            </View>
            <View style={{ position: 'absolute', right: 14, bottom: 6, width: 74, height: 74, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ width: 68, height: 68, borderRadius: 34, backgroundColor: theme.ink, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontFamily: 'JetBrainsMono_700Bold', fontSize: 20, fontWeight: '800', color: theme.coral }}>{'<>'}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
