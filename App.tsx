import React from 'react';
import { StatusBar, Text, StyleSheet, View } from 'react-native';
import { ThemeProvider, useTheme } from './src/theme/themeContext';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';



function Home() {
  const { name, colors } = useTheme();
  return (
    <SafeAreaView style={{}}>
      <StatusBar />
      <View >
        <Text >Hello, World!</Text>
      </View>
    </SafeAreaView>
  );
}



export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Home />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}




