'use server';
/**
 * @fileOverview A Genkit flow for drafting structured content outlines.
 *
 * - draftContentOutlines - A function that handles the content outline drafting process.
 * - DraftContentOutlinesInput - The input type for the draftContentOutlines function.
 * - DraftContentOutlinesOutput - The return type for the draftContentOutlines function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DraftContentOutlinesInputSchema = z.object({
  topic: z.string().describe('The main topic or subject for the content.'),
  targetAudience: z
    .string()
    .describe('The intended audience for the content.'),
  format: z
    .enum(['blog post', 'landing page', 'email newsletter', 'social media post'])
    .optional()
    .describe('The desired format for the content outline (e.g., blog post, landing page). Defaults to blog post.'),
});
export type DraftContentOutlinesInput = z.infer<
  typeof DraftContentOutlinesInputSchema
>;

const DraftContentOutlinesOutputSchema = z.object({
  outline: z
    .string()
    .describe('A structured content outline based on the provided topic and target audience.'),
  suggestedKeywords: z
    .array(z.string())
    .describe('A list of suggested keywords relevant to the topic and outline.'),
  callToActionIdeas: z
    .array(z.string())
    .describe('A list of suggested call to action phrases or ideas.'),
});
export type DraftContentOutlinesOutput = z.infer<
  typeof DraftContentOutlinesOutputSchema
>;

export async function draftContentOutlines(
  input: DraftContentOutlinesInput
): Promise<DraftContentOutlinesOutput> {
  return draftContentOutlinesFlow(input);
}

const draftContentOutlinesPrompt = ai.definePrompt({
  name: 'draftContentOutlinesPrompt',
  input: {schema: DraftContentOutlinesInputSchema},
  output: {schema: DraftContentOutlinesOutputSchema},
  prompt: `You are a professional content strategist for ZENVY Marketing Agency, specializing in creating structured and engaging content outlines.

Generate a detailed content outline for a {{{format}}} based on the following information:

Topic: {{{topic}}}
Target Audience: {{{targetAudience}}}

Ensure the outline is logical, comprehensive, and tailored to the target audience. Include:
- A compelling title suggestion.
- Key sections and sub-sections with brief descriptions of the content for each.
- A suggested call to action section.
- Also, provide 3-5 relevant keywords that would be good for SEO and content optimization.
- Finally, provide 2-3 creative call to action ideas.

Format your response as a JSON object, ensuring all fields are populated according to the output schema.`,
});

const draftContentOutlinesFlow = ai.defineFlow(
  {
    name: 'draftContentOutlinesFlow',
    inputSchema: DraftContentOutlinesInputSchema,
    outputSchema: DraftContentOutlinesOutputSchema,
  },
  async (input) => {
    const {output} = await draftContentOutlinesPrompt(input);
    return output!;
  }
);
