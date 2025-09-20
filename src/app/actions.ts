'use server';

import { adjustVideoQuality, AdjustVideoQualityInput } from '@/ai/flows/adaptive-streaming';
import { recommendContent, RecommendContentInput } from '@/ai/flows/content-recommendations';
import { verifyPin as verifyPinFlow, VerifyPinOutput } from '@/ai/flows/pin-verification';
import { parseM3uContent, M3uParserInput, M3uParserOutput } from '@/ai/flows/m3u-parser';


export async function getAdaptiveQuality(input: AdjustVideoQualityInput) {
  try {
    const result = await adjustVideoQuality(input);
    return { data: result };
  } catch (error) {
    console.error('Error in getAdaptiveQuality:', error);
    return { error: 'Failed to get video quality suggestion.' };
  }
}

export async function getRecommendations(input: RecommendContentInput) {
  try {
    const result = await recommendContent(input);
    return { data: result };
  } catch (error) {
    console.error('Error in getRecommendations:', error);
    return { error: 'Failed to get recommendations.' };
  }
}

export async function verifyPin(pin: string): Promise<{ data?: VerifyPinOutput; error?: string }> {
  try {
    const result = await verifyPinFlow({ pin });
    return { data: result };
  } catch (error) {
    console.error('Error in verifyPin:', error);
    return { error: 'Failed to verify PIN.' };
  }
}


export async function processM3u(input: M3uParserInput): Promise<{ data?: M3uParserOutput; error?: string }> {
    try {
        const result = await parseM3uContent(input);
        // Explicitly check for null/undefined result or empty channels array from the AI
        if (!result || !result.channels) {
            throw new Error("AI parser returned an empty or invalid result. The M3U content might be malformed or empty.");
        }
        return { data: result };
    } catch (error: any) {
        console.error("Error processing M3U content:", error);
        // Ensure a consistent error message is returned.
        const errorMessage = error instanceof Error ? error.message : "Failed to parse M3U content due to an unknown error.";
        return { error: errorMessage };
    }
}

export async function fetchM3uFromUrl(input: { url: string }): Promise<{ data?: M3uParserOutput; error?: string }> {
  try {
    const response = await fetch(input.url);
    if (!response.ok) {
      throw new Error(`Failed to fetch from URL: ${response.status} ${response.statusText}`);
    }
    const m3uContent = await response.text();
    if (!m3uContent) {
        throw new Error("The URL returned empty content.");
    }
    
    // Call processM3u and check its result
    const processResult = await processM3u({ m3uContent });
    if (processResult.error) {
        // Propagate the error from processM3u
        throw new Error(processResult.error);
    }

    return { data: processResult.data };

  } catch (error: any) {
    console.error("Error fetching or processing M3U from URL:", error);
    const errorMessage = error instanceof Error ? error.message : "Could not load list from URL.";
    return { error: errorMessage };
  }
}
