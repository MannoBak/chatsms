import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { radius, space, type as typeScale } from './src/theme/tokens';

function Accueil() {
  const { name, colors } = useTheme();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.surface }]}>
      <StatusBar barStyle={name === 'dark' ? 'light-content' : 'dark-content'} />
      <View style={[styles.logo, { backgroundColor: colors.laterite }]} />
      <Text style={[typeScale.display, { color: colors.ink }]}>Chatepo</Text>
      <Text style={[typeScale.body, { color: colors.inkMuted }]}>
        Messagerie hors-ligne · thème {name === 'dark' ? 'sombre' : 'clair'}
      </Text>
      <View style={styles.swatches}>
        {[colors.laterite, colors.bluetooth, colors.lan, colors.warning, colors.danger].map(c => (
          <View key={c} style={[styles.swatch, { backgroundColor: c }]} />
        ))}
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Accueil />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space[3], padding: space[5] },
  logo: { width: 64, height: 64, borderRadius: radius.lg },
  swatches: { flexDirection: 'row', gap: space[2], marginTop: space[4] },
  swatch: { width: 40, height: 40, borderRadius: radius.pill },
});
