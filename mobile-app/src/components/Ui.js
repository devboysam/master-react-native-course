import React from 'react';
import { Image, Text, View } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

export function Chip({ children, color, textColor, style, textStyle }) {
  const { theme } = useTheme();
  const isText = typeof children === 'string' || typeof children === 'number';
  return (
    <View
      style={[
        {
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 999,
          backgroundColor: color || theme.card,
          alignSelf: 'flex-start'
        },
        style
      ]}
    >
      {isText ? (
        <Text style={[{ fontSize: 11, fontWeight: '700', color: textColor || theme.text }, textStyle]}>
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

export function PillButton({ children, dark, style }) {
  const { theme } = useTheme();
  return (
    <View
      style={[
        {
          paddingHorizontal: 18,
          paddingVertical: 12,
          borderRadius: 999,
          backgroundColor: dark ? theme.ink : theme.coral,
          alignSelf: 'flex-start'
        },
        style
      ]}
    >
      <Text style={{ fontSize: 13, fontWeight: '800', color: '#fff' }}>{children}</Text>
    </View>
  );
}

export function CodeBlock({ lines }) {
  return (
    <View
      style={{
        backgroundColor: '#16110d',
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 16
      }}
    >
      {lines.map((line, index) => (
        <View key={`${line}-${index}`} style={{ flexDirection: 'row', gap: 12, marginBottom: 2 }}>
          <Text style={{ color: 'rgba(245,239,230,0.35)', width: 16, textAlign: 'right', fontFamily: 'JetBrainsMono_400Regular', fontSize: 11 }}>{index + 1}</Text>
          <Text style={{ color: '#f5efe6', fontFamily: 'JetBrainsMono_400Regular', fontSize: 11 }}>{line}</Text>
        </View>
      ))}
    </View>
  );
}

export function ImageSlot({ uri, background, style, imageStyle }) {
  if (uri) {
    return <Image source={{ uri }} style={[{ width: '100%', height: '100%' }, imageStyle, style]} resizeMode="cover" />;
  }

  return (
    <View
      style={[
        {
          width: '100%',
          height: '100%',
          backgroundColor: background || '#F1E9DC'
        },
        style
      ]}
    />
  );
}
