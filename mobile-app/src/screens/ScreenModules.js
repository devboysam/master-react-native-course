import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useCourseData } from '../api/useCourseData';
import { useTheme } from '../theme/ThemeProvider';
import { Icon, Icons } from '../components/Icon';
import { ImageSlot } from '../components/Ui';
import Screen from '../components/Screen';
import { getCompleted } from '../storage';

export default function ScreenModules({ navigation }) {
  const { theme } = useTheme();
  const { modules, lessons } = useCourseData();
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    getCompleted().then(setCompleted);
  }, []);

  const totals = useMemo(() => {
    const totalLessons = lessons.length;
    const totalMinutes = lessons.reduce((sum, lesson) => sum + Number(lesson.read_time || 0), 0);
    return { totalLessons, totalMinutes };
  }, [lessons]);

  const moduleCards = useMemo(() => {
    return modules.map((mod) => {
      const modLessons = lessons.filter((l) => l.module_id === mod.id);
      const totalTime = modLessons.reduce((sum, l) => sum + Number(l.read_time || 0), 0);
      const doneCount = modLessons.filter((l) => completed.includes(l.id)).length;
      const pct = modLessons.length ? Math.round((doneCount / modLessons.length) * 100) : 0;
      return { mod, modLessons, totalTime, doneCount, pct };
    });
  }, [modules, lessons, completed]);

  return (
    <Screen>
      <View style={{ paddingHorizontal: 20, paddingTop: 14, paddingBottom: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <TouchableOpacity
            style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}
            onPress={() => navigation.goBack()}
          >
            <Icon d={Icons.arrowL} size={18} color={theme.text} />
          </TouchableOpacity>
          <Text style={{ fontSize: 14, fontWeight: '700', color: theme.text }}>All Modules</Text>
          <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}>
            <Icon d={Icons.filter} size={16} color={theme.text} />
          </View>
        </View>
        <Text style={{ marginTop: 14, fontSize: 30, fontWeight: '800', color: theme.text, letterSpacing: -0.6 }}>Learning Path</Text>
        <Text style={{ marginTop: 4, fontSize: 13, color: theme.mute, fontWeight: '500' }}>
          {totals.totalLessons} lessons - {Math.round(totals.totalMinutes / 60)}h {String(totals.totalMinutes % 60).padStart(2, '0')}m total
        </Text>
      </View>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 140, paddingTop: 14, gap: 12 }}>
        {moduleCards.map(({ mod, modLessons, totalTime, pct }) => (
          <TouchableOpacity
            key={mod.id}
            onPress={() => navigation.navigate('ModuleDetail', { moduleId: mod.id })}
            style={{
              backgroundColor: theme.card,
              borderRadius: 22,
              padding: 14,
              flexDirection: 'row',
              gap: 12,
              alignItems: 'center'
            }}
          >
            <View style={{ width: 70, height: 78, borderRadius: 16, overflow: 'hidden', flexShrink: 0 }}>
              <ImageSlot uri={mod.image_url} background={mod.background_color || theme.cardAlt} />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ fontFamily: 'JetBrainsMono_600SemiBold', fontSize: 10, fontWeight: '700', color: theme.coralDeep, letterSpacing: 1 }}>
                MODULE {String(mod.order_index || 0).padStart(2, '0')}
              </Text>
              <Text style={{ fontSize: 16, fontWeight: '800', color: theme.text, marginTop: 2 }}>{mod.title}</Text>
              <Text style={{ fontSize: 11, color: theme.mute, fontWeight: '600', marginTop: 2 }}>
                {modLessons.length} lessons - {Math.round(totalTime / 60)}h {String(totalTime % 60).padStart(2, '0')}m
              </Text>
              <View style={{ marginTop: 8, height: 5, borderRadius: 3, backgroundColor: theme.cardAlt, position: 'relative' }}>
                <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pct}%`, borderRadius: 3, backgroundColor: pct === 100 ? theme.ok : theme.coral }} />
              </View>
            </View>
            <Text style={{ fontSize: 11, fontWeight: '800', color: theme.textSoft }}>{pct}%</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </Screen>
  );
}
