'use server';
/**
 * @fileOverview Parses M3U playlist content into a structured list of channels.
 *
 * - parseM3uContent - A function that parses M3U content.
 * - M3uParserInput - The input type for the parseM3uContent function.
 * - M3uParserOutput - The return type for the parseM3uContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ChannelSchema = z.object({
  name: z.string().describe('The channel name, extracted from the line after #EXTINF.'),
  logo: z.string().describe('The URL for the channel logo, from the tvg-logo attribute.'),
  group: z.string().describe('The group title, from the group-title attribute.'),
  url: z.string().describe('The stream URL for the channel, from the line after the #EXTINF metadata.'),
});

const M3uParserInputSchema = z.object({
  m3uContent: z.string().describe('The full text content of the M3U playlist file.'),
});
export type M3uParserInput = z.infer<typeof M3uParserInputSchema>;

const M3uParserOutputSchema = z.object({
  channels: z.array(ChannelSchema).describe('An array of channels parsed from the M3U content.'),
});
export type M3uParserOutput = z.infer<typeof M3uParserOutputSchema>;


export async function parseM3uContent(input: M3uParserInput): Promise<M3uParserOutput> {
    return parseM3uFlow(input);
}

const prompt = ai.definePrompt({
    name: 'm3uParserPrompt',
    input: { schema: M3uParserInputSchema },
    output: { schema: M3uParserOutputSchema },
    prompt: `You are an M3U playlist parser. Analyze the following M3U content and extract the channel information for each entry.

Each entry starts with #EXTINF. From this line, you must extract:
- 'tvg-logo': This is the channel logo URL.
- 'group-title': This is the channel's category or group.
- The text after the comma is the channel's name.
- The URL in the line immediately following the #EXTINF line is the stream URL.

Return the data as a structured list of channel objects.

M3U Content:
{{{m3uContent}}}
`,
});

const parseM3uFlow = ai.defineFlow(
  {
    name: 'parseM3uFlow',
    inputSchema: M3uParserInputSchema,
    outputSchema: M3uParserOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
