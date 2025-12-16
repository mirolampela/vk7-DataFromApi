import React, { useState } from 'react'
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import { Searchbar } from 'react-native-paper'
import { QuoteDisplay } from './QuoteDisplay'
import { Character, QuoteWithDetails } from '../types/apiTypes'
import { api } from '../services/api'

export const CharacterSearch: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [characters, setCharacters] = useState<Character[]>([]);
    const [selectedQuote, setSelectedQuote] = useState<QuoteWithDetails | null>(null);

    const handleSearch = async (query: string) => {
        setSearchQuery(query)

        if (query.trim().length === 0) {
            setCharacters([])
            return
        }

        try {
            const results = await api.searchCharacters(query)
            setCharacters(results)
        } catch (error) {
            console.error('Failed to search characters:', error)
        }
    };

    const handleCharacterPress = async (character: Character) => {
      try {
        const quote = await api.getRandomQuoteByCharacter(character._id);
        setSelectedQuote(quote);
        setSearchQuery('');
        setCharacters([]);
      } catch (error) {
        console.error('Failed to fetch character quote:', error);
      }
    };

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search characters"
        onChangeText={handleSearch}
        value={searchQuery}
      />

      {searchQuery.length > 0 && (
        <FlatList
          data={characters}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.characterItem}
              onPress={() => handleCharacterPress(item)}
            >
              <Text>{item.name}</Text>
            </TouchableOpacity>
          )}
          style={styles.list}
        />
      )}

      {selectedQuote && <QuoteDisplay quote={selectedQuote} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 16,
  },
  list: {
    maxHeight: 200,
  },
  characterItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ffffff',
  },
});

