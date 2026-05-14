import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useRoute } from '@react-navigation/native';
import { useCourseData } from '../api/useCourseData';
import { useTheme } from '../theme/ThemeProvider';
import { Icon, Icons } from '../components/Icon';
import { Chip } from '../components/Ui';
import Screen from '../components/Screen';
import { getBookmarks, getCompleted, toggleBookmark } from '../storage';

export default function ScreenModuleDetail({ navigation }) {
  const { theme } = useTheme();
  const route = useRoute();
  const { moduleId } = route.params || {};
  const { modules, lessons } = useCourseData();
  const [bookmarks, setBookmarks] = useState([]);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    getBookmarks().then(setBookmarks);
    getCompleted().then(setCompleted);
  }, []);

  const module = modules.find((m) => m.id === moduleId) || modules[0];

  const moduleLessons = useMemo(() => {
    if (!module) return [];
    return lessons.filter((lesson) => lesson.module_id === module.id).sort((a, b) => (a.lesson_order || 0) - (b.lesson_order || 0));
  }, [lessons, module]);

  const totalTime = moduleLessons.reduce((sum, lesson) => sum + Number(lesson.read_time || 0), 0);
  const currentLessonId = moduleLessons.find((lesson) => !completed.includes(lesson.id))?.id;

  const handleToggleBookmark = async (lessonId) => {
    const next = await toggleBookmark(lessonId);
    setBookmarks(next);
  };

  if (!module) {
    return null;
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={{ margin: 8, marginHorizontal: 16, borderRadius: 26, overflow: 'hidden', backgroundColor: module.background_color || theme.coral, padding: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <TouchableOpacity
              style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }}
              onPress={() => navigation.goBack()}
            >
              <Icon d={Icons.arrowL} size={18} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }}
              onPress={() => navigation.navigate('Bookmarks')}
            >
              <Icon d={Icons.heart} size={18} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={{ fontFamily: 'JetBrainsMono_600SemiBold', fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.85)', marginTop: 8, letterSpacing: 1 }}>
            MODULE {String(module.order_index || 0).padStart(2, '0')}
          </Text>
          <Text style={{ fontSize: 28, fontWeight: '800', color: '#fff', lineHeight: 30, marginTop: 4 }}>
            {module.title}
          </Text>
          <View style={{ marginTop: 12, flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            <Chip color="rgba(255,255,255,0.25)" textColor="#fff">{moduleLessons.length} lessons</Chip>
            <Chip color="rgba(255,255,255,0.25)" textColor="#fff">{Math.round(totalTime / 60)}h {String(totalTime % 60).padStart(2, '0')}m</Chip>
            <Chip color="rgba(255,255,255,0.25)" textColor="#fff">Beginner</Chip>
          </View>
          <Svg viewBox="0 0 200 80" style={{ position: 'absolute', right: -10, top: -10, width: 140, height: 80, opacity: 0.35 }}>
            <Circle cx="160" cy="20" r="28" fill={theme.ink} />
            <Path d="M0 60 Q 80 0 200 50" stroke="#fff" strokeWidth="1.5" fill="none" />
          </Svg>
        </View>

        <View style={{ paddingHorizontal: 20, paddingTop: 18 }}>
          <Text style={{ fontSize: 12, fontWeight: '700', color: theme.mute, letterSpacing: 0.4 }}>PREREQUISITES</Text>
          <View style={{ flexDirection: 'row', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
            {(module.prerequisites || '').split(',').filter(Boolean).map((p) => (
              <Chip key={p} color={theme.cardAlt} textColor={theme.text}>{p.trim()}</Chip>
            ))}
          </View>
        </View>

        <View style={{ paddingHorizontal: 16, paddingTop: 14 }}>
          <Text style={{ fontSize: 14, fontWeight: '800', color: theme.text, paddingHorizontal: 4, paddingBottom: 8 }}>Lessons</Text>
          <View style={{ backgroundColor: theme.card, borderRadius: 22, padding: 6 }}>
            {moduleLessons.map((lesson, index) => {
              const isDone = completed.includes(lesson.id);
              const isCurrent = lesson.id === currentLessonId;
              const isBookmarked = bookmarks.includes(lesson.id);
              return (
                <TouchableOpacity
                  key={lesson.id}
                  onPress={() => navigation.navigate('LessonReader', { lessonId: lesson.id, moduleId: module.id })}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    paddingVertical: 12,
                    paddingHorizontal: 12,
                    borderBottomWidth: index < moduleLessons.length - 1 ? 1 : 0,
                    borderBottomColor: theme.rule
                  }}
                >
                  <View
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 17,
                      backgroundColor: isDone ? theme.ok : (isCurrent ? theme.coral : theme.cardAlt),
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {isDone ? (
                      <Icon d={Icons.check} size={16} color="#fff" strokeWidth={2.4} />
                    ) : (
                      <Text style={{ fontSize: 12, fontWeight: '800', color: isCurrent ? '#fff' : theme.textSoft }}>{lesson.lesson_order || index + 1}</Text>
                    )}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: '700', color: theme.text }}>{lesson.title}</Text>
                    <Text style={{ fontSize: 11, color: theme.mute, fontWeight: '600', marginTop: 2 }}>
                      {lesson.read_time || 5} min{isDone ? ' - Completed' : isCurrent ? ' - In progress' : ''}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => handleToggleBookmark(lesson.id)}>
                    <Icon d={Icons.bookmark} size={18} color={isBookmarked ? theme.coral : theme.mute} fill={isBookmarked ? theme.coral : 'none'} />
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
