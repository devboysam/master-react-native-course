import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeProvider';

export default function Screen({ children, style, edges = ['top'] }) {
  const { theme } = useTheme();

  return (
    <SafeAreaView style={[{ flex: 1, backgroundColor: theme.background }, style]} edges={edges}>
      {children}
    </SafeAreaView>
  );
}
