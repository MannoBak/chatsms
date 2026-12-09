import React from 'react';
import { StatusBar } from 'react-native';
import RootNavigation from './src/navigation/RootNavigation';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/theme/ThemeContext';



function ThemedApp () {
  const { name } = useTheme();

  return (
    <>
      <StatusBar barStyle={name === 'dark' ? 'light-content' : 'dark-content'} />
      <RootNavigation />
    </>
  );
}


export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ThemedApp />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
