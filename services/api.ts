import { Character, Quote, Movie, QuoteWithDetails } from '../types/apiTypes';

const API_BASE_URL = 'https://the-one-api.dev/v2';
//Insert here API key
const API_KEY = '******';

class apiService {
  private headers = {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
  };

  private async getCharacterById(characterId: string): Promise<Character> {
    const response = await fetch(`${API_BASE_URL}/character/${characterId}`, {
      headers: this.headers,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch character: ${response.status}`);
    }

    const data = await response.json();
    return data.docs[0];
  }

  private async getMovieById(movieId: string): Promise<Movie> {
    const response = await fetch(`${API_BASE_URL}/movie/${movieId}`, {
      headers: this.headers,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch movie: ${response.status}`);
    }

    const data = await response.json();
    return data.docs[0];
  }

  async getRandomQuote(): Promise<QuoteWithDetails> {
    try {
      const response = await fetch(`${API_BASE_URL}/quote`, {
        headers: this.headers,
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch quotes: ${response.status}`);
      }

      const data = await response.json();

      if (!data.docs || data.docs.length === 0) {
        throw new Error('No quotes found');
      }

      const randomIndex = Math.floor(Math.random() * data.docs.length);
      const randomQuote: Quote = data.docs[randomIndex];

      const [character, movie] = await Promise.all([
        this.getCharacterById(randomQuote.character),
        this.getMovieById(randomQuote.movie),
      ]);

      return {
        dialog: randomQuote.dialog,
        characterName: character.name,
        movieName: movie.name,
      };
    } catch (error) {
      console.error('Error in getRandomQuote:', error);
      throw error;
    }
  }

    async searchCharacters(query: string): Promise<Character[]> {
    try {
      if (!query || query.trim().length === 0) {
        return [];
      }

      const response = await fetch(
        `${API_BASE_URL}/character?name=/${query}/i`,
        {
          headers: this.headers,
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to search characters: ${response.status}`);
      }

      const data = await response.json();

      return data.docs || [];
    } catch (error) {
      console.error('Error in searchCharacters:', error);
      throw error;
    }
  }

    async getRandomQuoteByCharacter(characterId: string): Promise<QuoteWithDetails> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/character/${characterId}/quote`,
        {
          headers: this.headers,
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch character quotes: ${response.status}`);
      }

      const data = await response.json();

      if (!data.docs || data.docs.length === 0) {
        throw new Error('No quotes found for this character');
      }

      const randomIndex = Math.floor(Math.random() * data.docs.length);
      const randomQuote: Quote = data.docs[randomIndex];

      const [character, movie] = await Promise.all([
        this.getCharacterById(randomQuote.character),
        this.getMovieById(randomQuote.movie),
      ]);

      return {
        dialog: randomQuote.dialog,
        characterName: character.name,
        movieName: movie.name,
      };
    } catch (error) {
      console.error('Error in getRandomQuoteByCharacter:', error);
      throw error;
    }
  }
}

export const api = new apiService();
