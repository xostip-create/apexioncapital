'use server';
/**
 * @fileOverview A simple text translation flow.
 *
 * - translateText - A function that handles the text translation.
 */
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  targetLanguage: z.string().describe('The target language to translate to.'),
});

type TranslateInput = z.infer<typeof TranslateInputSchema>;

export async function translateText(input: TranslateInput): Promise<string> {
  const llmResponse = await ai.generate({
    prompt: `Translate the following text to ${input.targetLanguage}: ${input.text}`,
    model: 'googleai/gemini-2.5-flash',
    config: {
      temperature: 0.3,
    }
  });

  return llmResponse.text();
}
