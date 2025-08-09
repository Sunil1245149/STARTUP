'use server';

import { getResumeContentSuggestions, type ResumeContentSuggestionsInput } from '@/ai/flows/resume-content-suggestion';

export async function generateResumeSuggestions(input: ResumeContentSuggestionsInput) {
  try {
    const suggestions = await getResumeContentSuggestions(input);
    return { success: true, data: suggestions };
  } catch (error) {
    console.error('Error generating resume suggestions:', error);
    return { success: false, error: 'An unexpected error occurred while generating suggestions.' };
  }
}
