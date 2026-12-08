import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';
import { radius, space, type as typeScale } from './src/theme/tokens';
import { Txt } from './src/component/Txt';
import { Button } from './src/component/Button';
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
      <Txt variant="body" tone="accent">
        Ceci est un texte avec le composant Txt, utilisant la couleur accentuée.
      </Txt>
      <Button title="Bouton primaire" onPress={() => { }} variant="primary" />
      <Button title="Bouton secondaire" onPress={() => { }} variant="secondary" />
      <Button title="Bouton fantôme" onPress={() => { }} variant="ghost" />
      <Button title="Bouton danger" onPress={() => { }} variant="danger" />
      <Button title="Bouton avertissement" onPress={() => { }} variant="warning" />
      <View style={{ height: 1, backgroundColor: colors.line, width: '100%' }} />
      <Txt variant="body" tone="bluetooth">
        Ceci est un texte avec le composant Txt, utilisant la couleur bluetooth.
      </Txt>
      <View style={{ height: 1, backgroundColor: colors.lineStrong, width: '100%' }} />
      <Txt variant="body" tone="onLaterie">
        Ceci est un texte avec le composant Txt, utilisant la couleur onLaterite.
      </Txt>
      <View style={{ height: 1, backgroundColor: colors.lineStrong, width: '100%' }} />
      <Txt variant="body" tone="danger">
        Ceci est un texte avec le composant Txt, utilisant la couleur danger.
      </Txt>
      <View style={{ height: 1, backgroundColor: colors.lineStrong, width: '100%' }} />
      <Txt variant="body" tone="warning">
        Ceci est un texte avec le composant Txt, utilisant la couleur warning.
      </Txt>
      <View style={{ height: 1, backgroundColor: colors.lineStrong, width: '100%' }} />
      <Txt variant="body" tone="muted">
        Ceci est un texte avec le composant Txt, utilisant la couleur muted.
      </Txt>
      <View style={{ height: 1, backgroundColor: colors.lineStrong, width: '100%' }} />
      <Txt variant="body" tone="ink">
        Ceci est un texte avec le composant Txt, utilisant la couleur ink.
      </Txt>
      <View style={{ height: 1, backgroundColor: colors.lineStrong, width: '100%' }} />
      <Txt variant="body" tone="onLaterie">
        Ceci est un texte avec le composant Txt, utilisant la couleur onLaterite.
      </Txt>
      <View style={{ height: 1, backgroundColor: colors.lineStrong, width: '100%' }} />




      <Txt variant="body" tone="lan">
        Ceci est un texte avec le composant Txt, utilisant la couleur lan.
      </Txt>
      <View style={{ height: 1, backgroundColor: colors.lineStrong, width: '100%' }} />
      <Text style={[typeScale.body, { color: colors.inkMuted }]}>
        Palette de couleurs :
      </Text>
      <View style={{ flexDirection: 'row', gap: space[2], marginTop: space[2] }}>
        <View style={[styles.swatch, { backgroundColor: colors.laterite }]} />
        <View style={[styles.swatch, { backgroundColor: colors.bluetooth }]} />
        <View style={[styles.swatch, { backgroundColor: colors.lan }]} />
        <View style={[styles.swatch, { backgroundColor: colors.warning }]} />
        <View style={[styles.swatch, { backgroundColor: colors.danger }]} />
      </View>
      <Text style={[typeScale.body, { color: colors.inkMuted }]}>
        Palette de couleurs (vue d'ensemble) :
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