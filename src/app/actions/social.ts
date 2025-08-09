'use server';

import { getHashtagSuggestions, type HashtagSuggestionsInput } from '@/ai/flows/hashtag-generator';

export async function generateHashtags(input: HashtagSuggestionsInput) {
  try {
    const suggestions = await getHashtagSuggestions(input);
    return { success: true, data: suggestions };
  } catch (error) {
    console.error('Error generating hashtags:', error);
    return { success: false, error: 'An unexpected error occurred while generating hashtags.' };
  }
}
