'use server';
/**
 * @fileOverview Verifies an adult content PIN.
 *
 * - verifyPin - A function that checks if a PIN is valid.
 * - VerifyPinInput - The input type for the verifyPin function.
 * - VerifyPinOutput - The return type for the verifyPin function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const VerifyPinInputSchema = z.object({
  pin: z.string().length(4).describe('The 4-digit PIN to verify.'),
});
export type VerifyPinInput = z.infer<typeof VerifyPinInputSchema>;

const VerifyPinOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the PIN is valid or not.'),
});
export type VerifyPinOutput = z.infer<typeof VerifyPinOutputSchema>;

// In a real application, this would be stored securely
const VALID_PIN = '1234';

export async function verifyPin(
  input: VerifyPinInput
): Promise<VerifyPinOutput> {
  return verifyPinFlow(input);
}

const verifyPinFlow = ai.defineFlow(
  {
    name: 'verifyPinFlow',
    inputSchema: VerifyPinInputSchema,
    outputSchema: VerifyPinOutputSchema,
  },
  async ({ pin }) => {
    // This is a simple synchronous check.
    // For a real app, you might have an async call to a database or a secure vault.
    const isValid = pin === VALID_PIN;
    return { isValid };
  }
);
