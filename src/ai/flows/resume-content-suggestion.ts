'use server';

/**
 * @fileOverview AI-powered content suggestions for the Resume/Biodata maker.
 *
 * - getResumeContentSuggestions - A function that generates resume content suggestions.
 * - ResumeContentSuggestionsInput - The input type for the getResumeContentSuggestions function.
 * - ResumeContentSuggestionsOutput - The return type for the getResumeContentSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeContentSuggestionsInputSchema = z.object({
  jobTitle: z.string().describe('The job title for the resume.'),
  skills: z.string().describe('A list of skills possessed by the user.'),
  experience: z.string().describe('A description of the user\'s work experience.'),
  education: z.string().describe('A description of the user\'s education.'),
});
export type ResumeContentSuggestionsInput = z.infer<typeof ResumeContentSuggestionsInputSchema>;

const ResumeContentSuggestionsOutputSchema = z.object({
  summary: z.string().describe('A suggested summary for the resume.'),
  experienceSuggestions: z.array(z.string()).describe('Suggested improvements to the experience section.'),
  educationSuggestions: z.array(z.string()).describe('Suggested improvements to the education section.'),
  skillsSuggestions: z.array(z.string()).describe('Suggested skills to include.'),
});
export type ResumeContentSuggestionsOutput = z.infer<typeof ResumeContentSuggestionsOutputSchema>;

export async function getResumeContentSuggestions(
  input: ResumeContentSuggestionsInput
): Promise<ResumeContentSuggestionsOutput> {
  return resumeContentSuggestionFlow(input);
}

const resumeContentSuggestionPrompt = ai.definePrompt({
  name: 'resumeContentSuggestionPrompt',
  input: {schema: ResumeContentSuggestionsInputSchema},
  output: {schema: ResumeContentSuggestionsOutputSchema},
  prompt: `You are an AI resume expert. You will be provided with the job title, skills, experience, and education of a user and you will provide suggestions for their resume.

Job Title: {{{jobTitle}}}
Skills: {{{skills}}}
Experience: {{{experience}}}
Education: {{{education}}}

Provide a summary, suggestions for improvements to the experience section, suggestions for improvements to the education section, and suggested skills to include.

Format your response as a JSON object.
`,
});

const resumeContentSuggestionFlow = ai.defineFlow(
  {
    name: 'resumeContentSuggestionFlow',
    inputSchema: ResumeContentSuggestionsInputSchema,
    outputSchema: ResumeContentSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await resumeContentSuggestionPrompt(input);
    return output!;
  }
);
