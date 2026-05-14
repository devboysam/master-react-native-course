import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Icon, Icons } from '../components/Icon';
import { CodeBlock } from '../components/Ui';
import Screen from '../components/Screen';

export default function ScreenLessonCode({ navigation }) {
  const { theme } = useTheme();

  return (
    <Screen>
      <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: theme.card, borderRadius: 22, padding: 8 }}>
          <TouchableOpacity
            style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: theme.cardAlt, alignItems: 'center', justifyContent: 'center' }}
            onPress={() => navigation.goBack()}
          >
            <Icon d={Icons.arrowL} size={14} color={theme.text} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: theme.mute }}>Lesson 3/8 - 60% read</Text>
            <View style={{ height: 4, borderRadius: 2, backgroundColor: theme.cardAlt, marginTop: 4, position: 'relative' }}>
              <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '60%', borderRadius: 2, backgroundColor: theme.coral }} />
            </View>
          </View>
          <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: theme.cardAlt, alignItems: 'center', justifyContent: 'center' }}>
            <Icon d={Icons.bookmark} size={14} color={theme.coral} fill={theme.coral} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: 160, paddingTop: 14 }}>
        <Text style={{ fontSize: 15, lineHeight: 24, color: theme.textSoft }}>
          Children let a component wrap arbitrary content. Pair them with React.Children when you need to inspect what was passed in.
        </Text>

        <Text style={{ fontSize: 17, fontWeight: '800', color: theme.text, marginTop: 18 }}>1. Wrapping with children</Text>
        <View style={{ marginTop: 10 }}>
          <CodeBlock
            lines={[
              'function Card({ children }) {',
              '  return (',
              '    <View style={styles.card}>',
              '      {children}',
              '    </View>',
              '  )',
              '}'
            ]}
          />
        </View>

        <Text style={{ fontSize: 14, lineHeight: 22, color: theme.textSoft, marginTop: 14 }}>
          Use it like any other component. The JSX between the tags becomes props.children.
        </Text>

        <Text style={{ fontSize: 17, fontWeight: '800', color: theme.text, marginTop: 18 }}>Try it</Text>
        <View style={{ marginTop: 10, padding: 14, borderRadius: 18, backgroundColor: theme.yellowSoft, borderWidth: 1, borderColor: theme.yellow }}>
          <Text style={{ fontSize: 13, color: theme.textSoft }}>
            <Text style={{ fontWeight: '700', color: theme.text }}>Challenge:</Text> wrap two Text nodes inside Card and add a divider between them using React.Children.map.
          </Text>
        </View>
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 86,
          backgroundColor: theme.ink,
          borderRadius: 22,
          padding: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <Text style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12, fontWeight: '700', paddingLeft: 6 }}>3 / 8 lessons</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' }}>
            <Icon d={Icons.arrowL} size={16} color="#fff" />
          </View>
          <View style={{ paddingHorizontal: 16, borderRadius: 22, backgroundColor: theme.coral, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 12, letterSpacing: 0.3 }}>MARK COMPLETE</Text>
            <Icon d={Icons.check} size={14} color="#fff" strokeWidth={2.4} />
          </View>
        </View>
      </View>
    </Screen>
  );
}
