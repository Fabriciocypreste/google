'use server';
/**
 * @fileOverview Dynamically adjusts video quality based on network conditions to prevent buffering.
 *
 * - adjustVideoQuality - A function that determines the optimal video quality setting.
 * - AdjustVideoQualityInput - The input type for the adjustVideoQuality function.
 * - AdjustVideoQualityOutput - The return type for the adjustVideoQuality function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustVideoQualityInputSchema = z.object({
  networkSpeed: z.number().describe('The current network speed in Mbps.'),
  currentQuality: z.string().describe('The current video quality setting (e.g., 480p, 720p, 1080p).'),
  videoCodec: z.string().describe('The video codec used (e.g., H.264, VP9).'),
  bufferLength: z.number().describe('The current buffer length in seconds.'),
});
export type AdjustVideoQualityInput = z.infer<typeof AdjustVideoQualityInputSchema>;

const AdjustVideoQualityOutputSchema = z.object({
  suggestedQuality: z.string().describe('The suggested video quality setting (e.g., 480p, 720p, 1080p).'),
  reason: z.string().describe('The reasoning behind the suggested quality setting.'),
});
export type AdjustVideoQualityOutput = z.infer<typeof AdjustVideoQualityOutputSchema>;

export async function adjustVideoQuality(input: AdjustVideoQualityInput): Promise<AdjustVideoQualityOutput> {
  return adjustVideoQualityFlow(input);
}

const adjustVideoQualityPrompt = ai.definePrompt({
  name: 'adjustVideoQualityPrompt',
  input: {schema: AdjustVideoQualityInputSchema},
  output: {schema: AdjustVideoQualityOutputSchema},
  prompt: `You are an expert in adaptive video streaming. Given the current network speed ({{networkSpeed}} Mbps), current video quality ({{currentQuality}}), video codec ({{videoCodec}}), and buffer length ({{bufferLength}} seconds), determine the optimal video quality setting to prevent buffering and ensure smooth playback.\n\nConsider the following:
*   Higher network speeds allow for higher quality settings.
*   Lower network speeds require lower quality settings to avoid buffering.
*   Shorter buffer lengths indicate a greater risk of buffering.
*   Different video codecs have different bandwidth requirements.\n\nSuggest a video quality (e.g., 480p, 720p, 1080p) and provide a brief reason for your suggestion.
`,
});

const adjustVideoQualityFlow = ai.defineFlow(
  {
    name: 'adjustVideoQualityFlow',
    inputSchema: AdjustVideoQualityInputSchema,
    outputSchema: AdjustVideoQualityOutputSchema,
  },
  async input => {
    const {output} = await adjustVideoQualityPrompt(input);
    return output!;
  }
);
