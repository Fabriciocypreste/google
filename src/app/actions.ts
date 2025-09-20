'use server';

import { adjustVideoQuality, AdjustVideoQualityInput } from '@/ai/flows/adaptive-streaming';
import { recommendContent, RecommendContentInput } from '@/ai/flows/content-recommendations';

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
