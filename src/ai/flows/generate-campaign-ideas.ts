'use server';
/**
 * @fileOverview A Genkit flow for generating marketing campaign ideas.
 *
 * - generateCampaignIdeas - A function that generates marketing campaign ideas based on industry and marketing objectives.
 * - GenerateCampaignIdeasInput - The input type for the generateCampaignIdeas function.
 * - GenerateCampaignIdeasOutput - The return type for the generateCampaignIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCampaignIdeasInputSchema = z.object({
  industry: z.string().describe("The client's industry (e.g., 'e-commerce', 'healthcare', 'SaaS')."),
  marketingObjectives: z
    .string()
    .describe("The client's marketing objectives (e.g., 'increase brand awareness', 'drive leads', 'boost sales')."),
});
export type GenerateCampaignIdeasInput = z.infer<typeof GenerateCampaignIdeasInputSchema>;

const CampaignIdeaSchema = z.object({
  title: z.string().describe('A concise title for the marketing campaign idea.'),
  description: z.string().describe('A brief description of the campaign idea, including its core concept and how it addresses the objectives.'),
  suggestedChannels: z.array(z.string()).describe('A list of suggested marketing channels for this campaign (e.g., "Social Media Ads", "Email Marketing", "Content Marketing").'),
});

const GenerateCampaignIdeasOutputSchema = z.object({
  campaignIdeas: z.array(CampaignIdeaSchema).describe('A list of generated marketing campaign ideas.'),
});
export type GenerateCampaignIdeasOutput = z.infer<typeof GenerateCampaignIdeasOutputSchema>;

export async function generateCampaignIdeas(
  input: GenerateCampaignIdeasInput
): Promise<GenerateCampaignIdeasOutput> {
  return generateCampaignIdeasFlow(input);
}

const generateCampaignIdeasPrompt = ai.definePrompt({
  name: 'generateCampaignIdeasPrompt',
  input: {schema: GenerateCampaignIdeasInputSchema},
  output: {schema: GenerateCampaignIdeasOutputSchema},
  prompt: `You are an expert marketing strategist for a high-end agency named ZENVY. Your task is to brainstorm and generate innovative marketing campaign ideas for clients.

The client operates in the '{{{industry}}}' industry. Their primary marketing objectives are to '{{{marketingObjectives}}}'.

Generate 3-5 distinct marketing campaign ideas. Each idea should be creative, strategic, and directly address the client's industry and objectives.

For each campaign idea, provide:
- A concise and engaging 'title'.
- A 'description' outlining the core concept and how it achieves the marketing objectives.
- A list of 'suggestedChannels' that would be most effective for implementing this campaign.

Present your ideas in a structured JSON array as defined by the output schema.`,
});

const generateCampaignIdeasFlow = ai.defineFlow(
  {
    name: 'generateCampaignIdeasFlow',
    inputSchema: GenerateCampaignIdeasInputSchema,
    outputSchema: GenerateCampaignIdeasOutputSchema,
  },
  async input => {
    const {output} = await generateCampaignIdeasPrompt(input);
    return output!;
  }
);
