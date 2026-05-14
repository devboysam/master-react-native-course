import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { Icon, Icons } from '../components/Icon';
import { CodeBlock, Chip } from '../components/Ui';
import Screen from '../components/Screen';

export default function ScreenAIChat() {
  const { theme } = useTheme();

  return (
    <Screen>
      <View style={{ paddingHorizontal: 20, paddingTop: 14, paddingBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}>
          <Icon d={Icons.arrowL} size={16} color={theme.text} />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: theme.ink, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ color: theme.coral, fontFamily: 'JetBrainsMono_700Bold', fontWeight: '800' }}>{'<>'}</Text>
          </View>
          <View>
            <Text style={{ fontSize: 14, fontWeight: '800', color: theme.text, lineHeight: 16 }}>Native AI</Text>
            <Text style={{ fontSize: 10, fontWeight: '700', color: theme.ok }}>online</Text>
          </View>
        </View>
        <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: theme.card, alignItems: 'center', justifyContent: 'center' }}>
          <Icon d={Icons.more} size={18} color={theme.text} />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 160, gap: 10 }}>
        <View style={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
          <View style={{ backgroundColor: theme.card, borderRadius: 20, borderTopLeftRadius: 6, padding: 12 }}>
            <Text style={{ fontSize: 13.5, color: theme.textSoft, lineHeight: 20 }}>
              Hey John - want a quick recap of useEffect, or are you stuck on something specific?
            </Text>
          </View>
          <Text style={{ fontSize: 10, color: theme.mute, marginTop: 4, marginLeft: 6, fontWeight: '600' }}>9:41 AM</Text>
        </View>

        <View style={{ alignSelf: 'flex-end', maxWidth: '85%' }}>
          <View style={{ backgroundColor: theme.coral, borderRadius: 20, borderTopRightRadius: 6, padding: 12 }}>
            <Text style={{ fontSize: 13.5, color: '#fff', lineHeight: 20, fontWeight: '600' }}>
              Why does my effect run twice on mount?
            </Text>
          </View>
        </View>

        <View style={{ alignSelf: 'flex-start', maxWidth: '92%' }}>
          <View style={{ backgroundColor: theme.card, borderRadius: 20, borderTopLeftRadius: 6, padding: 12 }}>
            <Text style={{ fontSize: 13.5, color: theme.textSoft, lineHeight: 20 }}>
              That is StrictMode in dev. React mounts, unmounts, then mounts again to surface side-effect bugs. Try this pattern:
            </Text>
            <View style={{ marginTop: 10 }}>
              <CodeBlock lines={["useEffect(() => {", "  const sub = api.on(...) ", "  return () => sub.off()", "}, [])"]} />
            </View>
            <Text style={{ marginTop: 10, fontSize: 13, color: theme.textSoft }}>The cleanup makes double invocation safe.</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
          <Chip color={theme.cardAlt} textColor={theme.text}>Show me an example</Chip>
          <Chip color={theme.cardAlt} textColor={theme.text}>What is StrictMode?</Chip>
        </View>
      </ScrollView>

      <View style={{ position: 'absolute', left: 14, right: 14, bottom: 90, backgroundColor: theme.card, borderRadius: 26, paddingVertical: 8, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', gap: 8, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, elevation: 8 }}>
        <Text style={{ flex: 1, fontSize: 13, color: theme.mute, fontWeight: '600' }}>Ask anything about React Native...</Text>
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: theme.coral, alignItems: 'center', justifyContent: 'center' }}>
          <Icon d={Icons.send} size={16} color="#fff" />
        </View>
      </View>
    </Screen>
  );
}
