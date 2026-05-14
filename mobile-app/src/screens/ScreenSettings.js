import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Icon, Icons } from '../components/Icon';
import { clearLocalData, getBookmarks, getCompleted } from '../storage';
import Screen from '../components/Screen';

export default function ScreenSettings({ navigation }) {
  const { theme, preference, setPreference } = useTheme();
  const [bookmarks, setBookmarks] = useState([]);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    getBookmarks().then(setBookmarks);
    getCompleted().then(setCompleted);
  }, []);

  const themeOptions = useMemo(() => ([
    { id: 'light', label: 'Light' },
    { id: 'dark', label: 'Dark' },
    { id: 'system', label: 'System' }
  ]), []);

  const handleReset = async () => {
    await clearLocalData();
    setBookmarks([]);
    setCompleted([]);
  };

  return (
    <Screen>
      <View style={{ paddingHorizontal: 20, paddingTop: 14, paddingBottom: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <TouchableOpacity
          style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}
          onPress={() => navigation.goBack()}
        >
          <Icon d={Icons.arrowL} size={16} color={theme.text} />
        </TouchableOpacity>
        <Text style={{ fontSize: 14, fontWeight: '800', color: theme.text }}>Settings</Text>
        <View style={{ width: 38 }} />
      </View>
      <View style={{ paddingHorizontal: 20, paddingTop: 8 }}>
        <Text style={{ fontSize: 30, fontWeight: '800', color: theme.text, letterSpacing: -0.6 }}>Preferences</Text>
        <Text style={{ fontSize: 13, color: theme.mute, fontWeight: '600', marginTop: 2 }}>Tweak how the app looks and behaves</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 140, paddingTop: 16 }}>
        <View style={{ backgroundColor: theme.card, borderRadius: 22, padding: 16 }}>
          <Text style={{ fontSize: 12, fontWeight: '700', color: theme.mute, letterSpacing: 0.4 }}>APPEARANCE</Text>
          <View style={{ marginTop: 10, flexDirection: 'row', gap: 8 }}>
            {themeOptions.map((opt) => {
              const isActive = preference === opt.id;
              return (
                <TouchableOpacity
                  key={opt.id}
                  onPress={() => setPreference(opt.id)}
                  style={{ flex: 1, borderRadius: 14, padding: 10, backgroundColor: theme.cardAlt, borderWidth: 2, borderColor: isActive ? theme.coral : 'transparent' }}
                >
                  <View style={{ height: 56, borderRadius: 10, backgroundColor: opt.id === 'dark' ? theme.ink : theme.cream, overflow: 'hidden' }}>
                    <View style={{ position: 'absolute', top: 6, left: 6, width: 18, height: 3, borderRadius: 2, backgroundColor: opt.id === 'dark' ? '#fff' : theme.ink, opacity: 0.6 }} />
                    <View style={{ position: 'absolute', top: 12, left: 6, width: 28, height: 3, borderRadius: 2, backgroundColor: opt.id === 'dark' ? '#fff' : theme.ink, opacity: 0.3 }} />
                  </View>
                  <Text style={{ marginTop: 6, fontSize: 12, fontWeight: '800', color: theme.text, textAlign: 'center' }}>{opt.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <Text style={{ marginTop: 16, fontSize: 11, fontWeight: '700', color: theme.mute, letterSpacing: 0.4, paddingHorizontal: 4 }}>GENERAL</Text>
        <View style={{ marginTop: 8, backgroundColor: theme.card, borderRadius: 22, overflow: 'hidden' }}>
          {[
            ['Notifications', Icons.bell, 'toggle-on'],
            ['Reduced motion', Icons.sparkle, 'toggle-off'],
            ['Offline downloads', Icons.download, `${completed.length} lessons`],
            ['Account and data', Icons.shield, ''],
            ['Reset local data', Icons.trash, '', true]
          ].map(([title, icon, right, danger], index, arr) => (
            <TouchableOpacity
              key={title}
              onPress={danger ? handleReset : undefined}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 14,
                paddingHorizontal: 14,
                borderBottomWidth: index < arr.length - 1 ? 1 : 0,
                borderBottomColor: theme.rule
              }}
            >
              <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: danger ? '#fcd9cf' : theme.cardAlt, alignItems: 'center', justifyContent: 'center' }}>
                <Icon d={icon} size={16} color={danger ? theme.coralDeep : theme.text} />
              </View>
              <Text style={{ flex: 1, fontSize: 14, fontWeight: '700', color: danger ? theme.coralDeep : theme.text }}>{title}</Text>
              {right === 'toggle-on' && (
                <View style={{ width: 44, height: 26, borderRadius: 13, backgroundColor: theme.coral, position: 'relative' }}>
                  <View style={{ position: 'absolute', top: 3, right: 3, width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' }} />
                </View>
              )}
              {right === 'toggle-off' && (
                <View style={{ width: 44, height: 26, borderRadius: 13, backgroundColor: theme.cardAlt, position: 'relative' }}>
                  <View style={{ position: 'absolute', top: 3, left: 3, width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' }} />
                </View>
              )}
              {typeof right === 'string' && right && !['toggle-on', 'toggle-off'].includes(right) && (
                <Text style={{ fontSize: 12, fontWeight: '700', color: theme.mute }}>{right}</Text>
              )}
              {!danger && <Icon d={Icons.arrowR} size={14} color={theme.mute} />}
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ marginTop: 14, alignItems: 'center' }}>
          <Text style={{ fontSize: 11, color: theme.mute, fontWeight: '600' }}>v1.0.0 - API connected</Text>
        </View>
      </ScrollView>
    </Screen>
  );
}
