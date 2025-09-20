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
  name: z.string().describe('The visible channel name, which is the text that comes after the comma in the #EXTINF line.'),
  logo: z.string().describe('The URL for the channel logo, from the tvg-logo attribute.'),
  group: z.string().describe('The group title, from the group-title attribute.'),
  url: z.string().describe('The stream URL for the channel, which is the full content of the line immediately following the #EXTINF line.'),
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
    prompt: `You are an expert M3U playlist parser. Your task is to analyze the provided M3U content and extract channel information into a structured format.

The file starts with #EXTM3U. Each channel is represented by a two-line block.

**Line 1: Metadata (#EXTINF)**
This line starts with #EXTINF:-1 and contains several attributes. You must extract the following:
- \`tvg-logo\`: This is the URL for the channel's logo. It might be an empty string.
- \`group-title\`: This is the category of the channel.
- After all attributes and a comma (,), the rest of the line is the visible channel name. You must extract this as the 'name'. Be careful, the name itself can contain commas. The name is everything after the *first* comma that follows the attributes.
- The formatting can be inconsistent. There might not be spaces between attributes like \`group-title="..."tvg-id="..."\`. Be prepared to handle this.

**Line 2: Stream URL**
This is the line immediately following the #EXTINF line. It contains the full URL to the video stream, which often ends in .m3u8. Extract this as the 'url'.

**Example Entry:**
#EXTINF:-1 tvg-id="" tvg-name="Trece.py" tvg-logo="https://logo.url/logo.png" group-title="ARGENTINA",Trece Paraguay (1080p)
https://stream.url/playlist.m3u8

From this example, you should extract:
- name: "Trece Paraguay (1080p)"
- logo: "https://logo.url/logo.png"
- group: "ARGENTINA"
- url: "https://stream.url/playlist.m3u8"

Process the entire M3U content below and return a JSON object containing a list of channels.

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
