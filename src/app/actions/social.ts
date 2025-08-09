'use server';

import { getHashtagSuggestions, type HashtagSuggestionsInput } from '@/ai/flows/hashtag-generator';
import { generateSocialPost as generateSocialPostFlow, type SocialPostInput } from '@/ai/flows/social-post-generator';

export async function generateHashtags(input: HashtagSuggestionsInput) {
  try {
    const suggestions = await getHashtagSuggestions(input);
    return { success: true, data: suggestions };
  } catch (error) {
    console.error('Error generating hashtags:', error);
    return { success: false, error: 'An unexpected error occurred while generating hashtags.' };
  }
}

export async function generateSocialPost(input: SocialPostInput) {
    try {
        const post = await generateSocialPostFlow(input);
        return { success: true, data: post };
    } catch (error) {
        console.error('Error generating social post:', error);
        return { success: false, error: 'An unexpected error occurred while generating the post.' };
    }
}
