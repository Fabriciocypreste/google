'use server';

import { adjustVideoQuality, AdjustVideoQualityInput } from '@/ai/flows/adaptive-streaming';
import { recommendContent, RecommendContentInput } from '@/ai/flows/content-recommendations';
import { verifyPin as verifyPinFlow, VerifyPinOutput } from '@/ai/flows/pin-verification';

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