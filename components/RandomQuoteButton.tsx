import React, { useState } from 'react'
import { View, StyleSheet, Button } from 'react-native'
import { QuoteDisplay } from './QuoteDisplay'
import { QuoteWithDetails } from '../types/apiTypes'
import { api } from '../services/api'

export const RandomQuoteButton: React.FC = () => {
    const [quote, setQuote] = useState<QuoteWithDetails | null>(null);

    const handlePress = async () => {
        try {
            const randomQuote = await api.getRandomQuote()
            setQuote(randomQuote);
        } catch (error) {
            console.error('Failed to fetch quote:', error)
        }
    }

    return (
        <View style={styles.container}>
            <Button title="Random quote" onPress={handlePress} />
            {quote && <QuoteDisplay quote={quote} />}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        gap: 16,
    }
})