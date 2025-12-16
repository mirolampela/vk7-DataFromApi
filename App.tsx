import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';
import { RandomQuoteButton } from './components/RandomQuoteButton';
import { CharacterSearch } from './components/CharacterSearch';

export default function App() {
  return (
    <PaperProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.View}>
          <RandomQuoteButton />
          <CharacterSearch />
        </View>
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  View: {
    flex: 1,
  },
});