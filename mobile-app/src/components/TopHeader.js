import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeProvider';
import { Icon, Icons } from './Icon';

export default function TopHeader({ name = 'John', pct = 31, isLoggedIn = true, onLoginPress }) {
  const { theme } = useTheme();
  const [barWidth, setBarWidth] = useState(0);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 8 }}>
      <LinearGradient
        colors={[theme.coral, theme.yellow]}
        style={{ width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' }}
      >
        <Text style={{ color: '#fff', fontWeight: '800', fontSize: 17 }}>{name[0]}</Text>
      </LinearGradient>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 13, fontWeight: '600', color: theme.textSoft, lineHeight: 16 }}>
          Welcome back, <Text style={{ color: theme.text, fontWeight: '800' }}>{name}</Text>
        </Text>
        {isLoggedIn ? (
          <View
            style={{ marginTop: 8, height: 6, borderRadius: 6, backgroundColor: theme.cardAlt, position: 'relative' }}
            onLayout={(event) => setBarWidth(event.nativeEvent.layout.width)}
          >
            <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, borderRadius: 6, backgroundColor: theme.coral }} />
            <View
              style={{
                position: 'absolute',
                top: -6,
                left: Math.max(0, barWidth * (pct / 100) - 18),
                backgroundColor: theme.ink,
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 10
              }}
            >
              <Text style={{ fontSize: 10, fontWeight: '800', color: '#fff' }}>{pct}%</Text>
            </View>
          </View>
        ) : (
          <TouchableOpacity
            onPress={onLoginPress}
            style={{
              marginTop: 8,
              alignSelf: 'flex-start',
              paddingHorizontal: 10,
              paddingVertical: 6,
              borderRadius: 999,
              backgroundColor: theme.coral
            }}
          >
            <Text style={{ fontSize: 11, fontWeight: '800', color: '#fff' }}>Login to see progress</Text>
          </TouchableOpacity>
        )}
      </View>
      <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}>
        <Icon d={Icons.bell} size={20} color={theme.ink} />
        <View style={{ position: 'absolute', top: 9, right: 11, width: 7, height: 7, borderRadius: 4, backgroundColor: theme.coral, borderWidth: 2, borderColor: theme.card }} />
      </View>
    </View>
  );
}
