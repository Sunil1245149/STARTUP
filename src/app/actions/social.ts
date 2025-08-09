'use server';

import { getHashtagSuggestions, type HashtagSuggestionsInput } from '@/ai/flows/hashtag-generator';
import { generateSocialPost as generateSocialPostFlow, type SocialPostInput } from '@/ai/flows/social-post-generator';

// Note: In a real app, you'd want to handle errors more gracefully.
// This is a simplified example.

export async function generateHashtags(input: HashtagSuggestionsInput) {
  try {
    const suggestions = await getHashtagSuggestions(input);
    return { success: true, data: suggestions };
  } catch (error) {
    console.error('Error generating hashtags:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { success: false, error: errorMessage };
  }
}

export async function generateSocialPost(input: SocialPostInput) {
    try {
        const post = await generateSocialPostFlow(input);
        return { success: true, data: post };
    } catch (error) {
        console.error('Error generating social post:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
        return { success: false, error: errorMessage };
    }
}
