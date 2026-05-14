import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Path, Polygon, Rect } from 'react-native-svg';
import RenderHtml from 'react-native-render-html';
import { useRoute } from '@react-navigation/native';
import { useCourseData } from '../api/useCourseData';
import { fetchLesson } from '../api/course';
import { useTheme } from '../theme/ThemeProvider';
import { Icon, Icons } from '../components/Icon';
import { Chip } from '../components/Ui';
import Screen from '../components/Screen';
import { getBookmarks, getCompleted, toggleBookmark, toggleCompleted } from '../storage';

function sanitizeHtml(html) {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '')
    .replace(/\son\w+='[^']*'/gi, '')
    .replace(/(href|src)\s*=\s*['"]\s*javascript:[^'"]*['"]/gi, '$1="#"');
}

export default function ScreenLessonReader({ navigation }) {
  const { width } = useWindowDimensions();
  const { theme } = useTheme();
  const route = useRoute();
  const { lessonId, moduleId } = route.params || {};
  const { modules, lessons } = useCourseData();
  const [lesson, setLesson] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    getBookmarks().then(setBookmarks);
    getCompleted().then(setCompleted);
  }, []);

  useEffect(() => {
    const localLesson = lessons.find((l) => l.id === lessonId);
    if (localLesson) {
      setLesson(localLesson);
    } else if (lessonId) {
      fetchLesson(lessonId).then(setLesson);
    }
  }, [lessonId, lessons]);

  const module = modules.find((m) => m.id === moduleId) || modules.find((m) => m.id === lesson?.module_id);
  const moduleLessons = lessons.filter((l) => l.module_id === (module?.id || lesson?.module_id));
  const lessonIndex = moduleLessons.findIndex((l) => l.id === lesson?.id);
  const displayIndex = lessonIndex >= 0 ? lessonIndex + 1 : 1;

  const isBookmarked = lesson ? bookmarks.includes(lesson.id) : false;
  const isCompleted = lesson ? completed.includes(lesson.id) : false;

  const handleToggleBookmark = async () => {
    if (!lesson) return;
    const next = await toggleBookmark(lesson.id);
    setBookmarks(next);
  };

  const handleToggleCompleted = async () => {
    if (!lesson) return;
    const next = await toggleCompleted(lesson.id);
    setCompleted(next);
  };

  const source = useMemo(() => {
    if (!lesson?.content) return { html: '<p>No lesson content yet.</p>' };
    return { html: sanitizeHtml(lesson.content) };
  }, [lesson]);

  const tagsStyles = {
    h2: { fontSize: 20, fontWeight: '800', color: theme.text, marginTop: 16 },
    h3: { fontSize: 16, fontWeight: '800', color: theme.text, marginTop: 14 },
    p: { fontSize: 14, lineHeight: 22, color: theme.textSoft, marginTop: 12 },
    pre: { backgroundColor: '#16110d', borderRadius: 16, padding: 14 },
    code: { color: '#f5efe6', fontFamily: 'JetBrainsMono_400Regular', fontSize: 11 },
    li: { fontSize: 14, lineHeight: 22, color: theme.textSoft }
  };

  if (!lesson) {
    return null;
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={{ position: 'relative', margin: 8, marginHorizontal: 16, borderRadius: 26, overflow: 'hidden', backgroundColor: theme.coral, padding: 16, height: 220 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <TouchableOpacity style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }} onPress={() => navigation.goBack()}>
              <Icon d={Icons.arrowL} size={16} color="#fff" />
            </TouchableOpacity>
            <Text style={{ fontSize: 13, fontWeight: '800', color: '#fff' }}>
              Lesson {displayIndex}/{moduleLessons.length || 1}
            </Text>
            <TouchableOpacity style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }} onPress={handleToggleBookmark}>
              <Icon d={Icons.heart} size={16} color="#fff" fill={isBookmarked ? '#fff' : 'none'} />
            </TouchableOpacity>
          </View>
          <Svg viewBox="0 0 280 130" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: 150 }}>
            <Path d="M-20 90 Q 80 0 320 70" stroke="#fff" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
            <Path d="M-20 110 Q 100 30 320 90" stroke="#fff" strokeOpacity="0.18" strokeWidth="1.5" fill="none" />
            <Rect x="80" y="36" width="120" height="76" rx="14" fill={theme.ink} />
            <Rect x="92" y="48" width="50" height="6" rx="3" fill={theme.yellow} />
            <Rect x="92" y="60" width="80" height="4" rx="2" fill={theme.coralSoft} opacity="0.7" />
            <Rect x="92" y="70" width="60" height="4" rx="2" fill={theme.coralSoft} opacity="0.7" />
            <Rect x="92" y="80" width="70" height="4" rx="2" fill={theme.coralSoft} opacity="0.7" />
            <Circle cx="50" cy="38" r="14" fill={theme.yellow} />
            <Polygon points="220,30 246,12 240,40" fill={theme.ink} />
          </Svg>
        </View>

        <View style={{ paddingHorizontal: 22, paddingTop: 18 }}>
          <Chip color={theme.coralSoft} textColor={theme.coralDeep}>{module?.title || 'Module'}</Chip>
          <Text style={{ fontSize: 26, fontWeight: '800', color: theme.text, lineHeight: 30, marginTop: 12 }}>{lesson.title}</Text>
          <View style={{ flexDirection: 'row', gap: 14, marginTop: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Icon d={Icons.clock} size={14} color={theme.textSoft} />
              <Text style={{ fontSize: 12, fontWeight: '700', color: theme.textSoft }}>{lesson.read_time || 5} min read</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Icon d={Icons.layers} size={14} color={theme.textSoft} />
              <Text style={{ fontSize: 12, fontWeight: '700', color: theme.textSoft }}>Examples</Text>
            </View>
          </View>
          <View style={{ marginTop: 16 }}>
            <RenderHtml contentWidth={width - 44} source={source} tagsStyles={tagsStyles} />
          </View>
          <TouchableOpacity
            style={{ marginTop: 18, backgroundColor: theme.ink, borderRadius: 22, paddingVertical: 10, paddingHorizontal: 12, alignItems: 'center' }}
            onPress={handleToggleCompleted}
          >
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 12 }}>{isCompleted ? 'MARK INCOMPLETE' : 'MARK COMPLETE'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Screen>
  );
}
