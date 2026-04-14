'use server';
/**
 * @fileOverview A Genkit flow for generating ad copy suggestions for various platforms.
 *
 * - suggestAdCopy - A function that handles the ad copy generation process.
 * - SuggestAdCopyInput - The input type for the suggestAdCopy function.
 * - SuggestAdCopyOutput - The return type for the suggestAdCopy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAdCopyInputSchema = z.object({
  productDescription: z
    .string()
    .describe('A detailed description of the product or service.'),
  targetPlatforms: z
    .array(z.string())
    .describe('An array of target advertising platforms (e.g., "Google Ads", "Social Media").'),
});
export type SuggestAdCopyInput = z.infer<typeof SuggestAdCopyInputSchema>;

const AdCopySuggestionSchema = z.object({
  platform: z.string().describe('The advertising platform the copy is for.'),
  headline: z.string().describe('A suggested headline for the ad.'),
  body: z.string().describe('The main body copy for the ad.'),
  callToAction: z.string().describe('A clear call to action for the ad.'),
});

const SuggestAdCopyOutputSchema = z.object({
  adCopySuggestions: z
    .array(AdCopySuggestionSchema)
    .describe('An array of ad copy suggestions, one for each target platform.'),
});
export type SuggestAdCopyOutput = z.infer<typeof SuggestAdCopyOutputSchema>;

export async function suggestAdCopy(input: SuggestAdCopyInput): Promise<SuggestAdCopyOutput> {
  return suggestAdCopyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAdCopyPrompt',
  input: {schema: SuggestAdCopyInputSchema},
  output: {schema: SuggestAdCopyOutputSchema},
  prompt: `You are an expert copywriter for Zenvy Marketing Agency. Your goal is to generate engaging and compelling ad copy suggestions for a given product or service, tailored for specific advertising platforms.

Product/Service Description: {{{productDescription}}}

Generate ad copy suggestions for the following platforms:
{{#each targetPlatforms}}
- {{{this}}}
{{/each}}

For each platform, provide a compelling headline, a concise body, and a clear call to action. The output should be a JSON array of objects, where each object has 'platform', 'headline', 'body', and 'callToAction' fields.`,
});

const suggestAdCopyFlow = ai.defineFlow(
  {
    name: 'suggestAdCopyFlow',
    inputSchema: SuggestAdCopyInputSchema,
    outputSchema: SuggestAdCopyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
