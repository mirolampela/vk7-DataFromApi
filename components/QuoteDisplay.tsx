import React from 'react'
import { View, Text, StyleSheet } from 'react-native';
import { QuoteWithDetails } from '../types/apiTypes'

interface QuoteDisplayProps {
    quote: QuoteWithDetails;
}

export const QuoteDisplay: React.FC<QuoteDisplayProps> = ({ quote }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.dialog}>
                "{quote.dialog}"
            </Text>
            <Text style={styles.character}>
                {quote.characterName}
            </Text>
            <Text style={styles.movie}>
                {quote.movieName}
            </Text>
        </View>
    )
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        gap: 8,
    },
    dialog: {
        fontStyle: 'italic',
    },
    character: {
        fontWeight: 'bold',
    },
    movie: {
        color: '#666',
    }
})