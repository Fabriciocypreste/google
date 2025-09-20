'use server';

/**
 * @fileOverview Recommends content to users based on their viewing history.
 *
 * - recommendContent - A function that recommends content.
 * - RecommendContentInput - The input type for the recommendContent function.
 * - RecommendContentOutput - The return type for the recommendContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendContentInputSchema = z.object({
  viewingHistory: z
    .array(z.string())
    .describe('An array of content titles the user has previously watched.'),
  genrePreferences: z
    .array(z.string())
    .optional()
    .describe('An optional array of the users preferred genres.'),
  contentCatalog: z
    .array(z.string())
    .describe('An array of all possible content titles available.'),
});
export type RecommendContentInput = z.infer<typeof RecommendContentInputSchema>;

const RecommendContentOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('An array of content titles recommended to the user.'),
});
export type RecommendContentOutput = z.infer<typeof RecommendContentOutputSchema>;

export async function recommendContent(input: RecommendContentInput): Promise<RecommendContentOutput> {
  return recommendContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendContentPrompt',
  input: {schema: RecommendContentInputSchema},
  output: {schema: RecommendContentOutputSchema},
  prompt: `You are a content recommendation expert.

  Based on the user's viewing history and genre preferences, recommend content from the available catalog.

  Viewing History: {{#if viewingHistory}}{{#each viewingHistory}}- {{{this}}}\n{{/each}}{{else}}None{{/if}}
  Genre Preferences: {{#if genrePreferences}}{{#each genrePreferences}}- {{{this}}}\n{{/each}}{{else}}None{{/if}}
  Available Content: {{#each contentCatalog}}- {{{this}}}\n{{/each}}

  Recommendations:`, 
});

const recommendContentFlow = ai.defineFlow(
  {
    name: 'recommendContentFlow',
    inputSchema: RecommendContentInputSchema,
    outputSchema: RecommendContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
