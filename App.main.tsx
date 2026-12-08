/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import { Text } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import RootNavigation from './src/navigation/RootNavigation';
function App() {
  return (
    <SafeAreaProvider>
      <RootNavigation />
    </SafeAreaProvider>
  );
}

export default App;
