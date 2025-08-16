import React from 'react';
import { StyleSheet } from 'react-native';

import AppNavigator from './AppNavigator';
import { TamaguiProvider } from 'tamagui';
import tamaguiConfig from './tamagui.config';


export default function App() {
  return (
    <TamaguiProvider config={tamaguiConfig}>
      <AppNavigator />
    </TamaguiProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

