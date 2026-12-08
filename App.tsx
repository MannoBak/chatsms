import React from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { radius, space } from './src/theme/tokens';
import { Icon, IconName } from './src/component/Icon';

const ALL: IconName[] = [
  'nearby', 'lan', 'offline', 'scan', 'send', 'attach', 'file', 'download',
  'check', 'checks', 'clock', 'alert', 'retry', 'pause', 'play', 'close',
  'user', 'chat', 'settings', 'lock', 'back', 'mic', 'search', 'plus',
  'megaphone', 'route', 'qr', 'globe', 'shield', 'chevron',
];

function Galerie() {
  const { name, colors } = useTheme();
  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.surface }]}>
      <StatusBar barStyle={name === 'dark' ? 'light-content' : 'dark-content'} />
      <ScrollView contentContainerStyle={styles.grid}>
        <Text style={[styles.title, { color: colors.ink }]}>{ALL.length} icônes</Text>
        {ALL.map(n => (
          <View key={n} style={[styles.cell, { backgroundColor: colors.surfaceRaised }]}>
            <Icon name={n} size={28} color={n === 'nearby' ? colors.bluetooth : n === 'lan' ? colors.lan : colors.ink} />
            <Text style={[styles.label, { color: colors.inkMuted }]}>{n}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Galerie />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2], padding: space[4] },
  title: { width: '100%', fontSize: 24, fontWeight: '700', marginBottom: space[2] },
  cell: { width: 96, height: 80, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', gap: space[1] },
  label: { fontSize: 12 },
});
