import React, { useMemo } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Icon, Icons } from '../components/Icon';
import { Chip } from '../components/Ui';
import Screen from '../components/Screen';

export default function ScreenProfile({ navigation }) {
  const { theme } = useTheme();
  const stats = useMemo(() => ([
    ['12', 'Lessons'],
    ['2', 'Modules'],
    ['1h 18m', 'Read time']
  ]), []);

  const menu = [
    ['Bookmarked lessons', Icons.bookmark, '12', () => navigation.navigate('Bookmarks')],
    ['Completed', Icons.check, '12', null],
    ['Downloads', Icons.download, '4', null],
    ['Achievements', Icons.star, 'Level 3', null],
    ['Notifications', Icons.bell, 'On', null]
  ];

  return (
    <Screen>
      <View style={{ paddingHorizontal: 20, paddingTop: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}>
          <Icon d={Icons.arrowL} size={16} color={theme.text} />
        </View>
        <Text style={{ fontSize: 14, fontWeight: '800', color: theme.text }}>Profile</Text>
        <TouchableOpacity
          style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}
          onPress={() => navigation.navigate('Settings')}
        >
          <Icon d={Icons.gear} size={16} color={theme.text} strokeWidth={1.6} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 140, paddingTop: 16 }}>
        <View style={{ backgroundColor: theme.coral, borderRadius: 26, padding: 18, position: 'relative', overflow: 'hidden' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: theme.ink, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#fff' }}>
              <Text style={{ color: theme.coral, fontWeight: '800', fontSize: 24 }}>J</Text>
            </View>
            <View>
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: '800' }}>John Carter</Text>
              <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: '600' }}>@johnc - joined Mar 2026</Text>
              <View style={{ marginTop: 6, flexDirection: 'row', gap: 6 }}>
                <Chip color="rgba(255,255,255,0.25)" textColor="#fff">Level 3</Chip>
                <Chip color="rgba(255,255,255,0.25)" textColor="#fff">12-day streak</Chip>
              </View>
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
          {stats.map(([n, label]) => (
            <View key={label} style={{ flex: 1, backgroundColor: theme.card, borderRadius: 16, paddingVertical: 12, alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: '800', color: theme.text }}>{n}</Text>
              <Text style={{ fontSize: 10, fontWeight: '700', color: theme.mute, letterSpacing: 0.3, marginTop: 2 }}>{label.toUpperCase()}</Text>
            </View>
          ))}
        </View>

        <View style={{ marginTop: 16, backgroundColor: theme.card, borderRadius: 22, overflow: 'hidden' }}>
          {menu.map(([title, icon, right, onPress], index) => (
            <TouchableOpacity
              key={title}
              onPress={onPress}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 14,
                paddingHorizontal: 14,
                borderBottomWidth: index < menu.length - 1 ? 1 : 0,
                borderBottomColor: theme.rule
              }}
            >
              <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: theme.cardAlt, alignItems: 'center', justifyContent: 'center' }}>
                <Icon d={icon} size={16} color={theme.text} />
              </View>
              <Text style={{ flex: 1, fontSize: 14, fontWeight: '700', color: theme.text }}>{title}</Text>
              <Text style={{ fontSize: 12, fontWeight: '700', color: theme.mute }}>{right}</Text>
              <Icon d={Icons.arrowR} size={14} color={theme.mute} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}
