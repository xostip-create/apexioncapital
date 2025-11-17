'use server';
/**
 * @fileOverview A flow for translating text using Gemini.
 *
 * - translateText - A function that handles the translation.
 * - TranslateInput - The input type for the translateText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const TranslateInputSchema = z.object({
  text: z.string().describe('The text to be translated.'),
  targetLanguage: z.string().describe("The target language code (e.g., 'es' for Spanish)."),
});
export type TranslateInput = z.infer<typeof TranslateInputSchema>;

export async function translateText(input: TranslateInput): Promise<string> {
  return translateFlow(input);
}

const translateFlow = ai.defineFlow(
  {
    name: 'translateFlow',
    inputSchema: TranslateInputSchema,
    outputSchema: z.string(),
  },
  async ({ text, targetLanguage }) => {
    const prompt = `Translate the following text to ${targetLanguage}: "${text}"
    
    Return ONLY the translated text, without any additional explanations, formatting, or quotation marks.`;

    const llmResponse = await ai.generate({
      prompt: prompt,
      config: {
        // Lower temperature for more deterministic, direct translations
        temperature: 0.2, 
      },
    });

    return llmResponse.text;
  }
);
