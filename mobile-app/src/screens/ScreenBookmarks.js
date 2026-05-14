import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useCourseData } from '../api/useCourseData';
import { useTheme } from '../theme/ThemeProvider';
import { Icon, Icons } from '../components/Icon';
import { ImageSlot } from '../components/Ui';
import Screen from '../components/Screen';
import { getBookmarks } from '../storage';

export default function ScreenBookmarks() {
  const { theme } = useTheme();
  const { lessons } = useCourseData();
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    getBookmarks().then(setBookmarks);
  }, []);

  const bookmarkedLessons = useMemo(() => {
    return lessons.filter((lesson) => bookmarks.includes(lesson.id));
  }, [lessons, bookmarks]);

  const totalMinutes = bookmarkedLessons.reduce((sum, lesson) => sum + Number(lesson.read_time || 0), 0);

  return (
    <Screen>
      <View style={{ paddingHorizontal: 20, paddingTop: 14, paddingBottom: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 30, fontWeight: '800', letterSpacing: -0.6, color: theme.text }}>Saved</Text>
          <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}>
            <Icon d={Icons.filter} size={16} color={theme.text} />
          </View>
        </View>
        <Text style={{ fontSize: 13, color: theme.mute, fontWeight: '600', marginTop: 2 }}>Lessons you bookmarked</Text>
      </View>

      <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
        <View style={{ backgroundColor: theme.ink, borderRadius: 22, padding: 18, position: 'relative', overflow: 'hidden' }}>
          <View style={{ flexDirection: 'row', gap: 18 }}>
            <View>
              <Text style={{ fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.55)', letterSpacing: 0.4 }}>BOOKMARKS</Text>
              <Text style={{ fontSize: 30, fontWeight: '800', color: '#fff' }}>{bookmarkedLessons.length}</Text>
            </View>
            <View style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.18)' }} />
            <View>
              <Text style={{ fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.55)', letterSpacing: 0.4 }}>TOTAL READ</Text>
              <Text style={{ fontSize: 30, fontWeight: '800', color: '#fff' }}>{Math.round(totalMinutes / 60)}h {String(totalMinutes % 60).padStart(2, '0')}m</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 16, paddingBottom: 140, gap: 10 }}>
        {bookmarkedLessons.map((lesson) => (
          <View key={lesson.id} style={{ flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: theme.card, borderRadius: 20, padding: 12 }}>
            <View style={{ width: 56, height: 56, borderRadius: 14, overflow: 'hidden', flexShrink: 0 }}>
              <ImageSlot uri={lesson.moduleImageUrl} background={lesson.moduleColor || theme.cardAlt} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, fontWeight: '700', color: theme.coralDeep, letterSpacing: 0.5 }}>{lesson.moduleTitle?.toUpperCase() || 'MODULE'}</Text>
              <Text style={{ fontSize: 14, fontWeight: '800', color: theme.text, marginTop: 2 }}>{lesson.title}</Text>
              <Text style={{ fontSize: 11, color: theme.mute, fontWeight: '600', marginTop: 2 }}>{lesson.read_time || 5} min read</Text>
            </View>
            <View style={{ color: theme.coral }}>
              <Icon d={Icons.bookmark} size={18} color={theme.coral} fill={theme.coral} />
            </View>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}
