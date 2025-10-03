'use server';

/**
 * @fileOverview This file defines a Genkit flow for brainstorming content ideas based on a given service/skill and niche.
 *
 * It exports:
 * - `brainstormContentIdeas`: A function that takes a service/skill and niche as input and returns an array of content ideas.
 * - `BrainstormContentIdeasInput`: The input type for the `brainstormContentIdeas` function.
 * - `BrainstormContentIdeasOutput`: The output type for the `brainstormContentIdeas` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BrainstormContentIdeasInputSchema = z.object({
  service: z.string().describe('The service or skill to generate content ideas for (e.g., Web Design, Cleaning).'),
  niche: z.string().describe('The niche or target audience for the service/skill (e.g., small businesses, restaurants).'),
});

export type BrainstormContentIdeasInput = z.infer<typeof BrainstormContentIdeasInputSchema>;

const BrainstormContentIdeasOutputSchema = z.object({
  contentIdeas: z.array(
    z.string().describe('A content idea tailored to the specified service/skill and niche.')
  ).describe('An array of content ideas.')
});

export type BrainstormContentIdeasOutput = z.infer<typeof BrainstormContentIdeasOutputSchema>;

export async function brainstormContentIdeas(input: BrainstormContentIdeasInput): Promise<BrainstormContentIdeasOutput> {
  return brainstormContentIdeasFlow(input);
}

const brainstormContentIdeasPrompt = ai.definePrompt({
  name: 'brainstormContentIdeasPrompt',
  input: {schema: BrainstormContentIdeasInputSchema},
  output: {schema: BrainstormContentIdeasOutputSchema},
  prompt: `You are a marketing expert. Generate 5 content ideas for a {{service}} service targeting the {{niche}} niche. Return each content idea as a string in an array.  The content ideas should be short, punchy, and grab the user's attention.  Focus on content ideas that would work well as short phrases overlayed on a logo image.  Optimize for visual appeal.  Don't include any introductory or concluding sentences. Here's an example of the format you should return: { "contentIdeas": ["Shine Brighter", "Pristine Results", "Naturally Clean", "Sparkling Service", "Simply Spotless"]}`,
});

const brainstormContentIdeasFlow = ai.defineFlow(
  {
    name: 'brainstormContentIdeasFlow',
    inputSchema: BrainstormContentIdeasInputSchema,
    outputSchema: BrainstormContentIdeasOutputSchema,
  },
  async input => {
    const {output} = await brainstormContentIdeasPrompt(input);
    return output!;
  }
);
