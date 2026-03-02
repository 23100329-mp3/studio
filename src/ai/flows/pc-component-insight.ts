'use server';
/**
 * @fileOverview This file provides a Genkit flow for generating clear and concise explanations
 * for a list of PC components in a single batch request to optimize API quota usage.
 *
 * - getPCComponentBatchInsights - A function that handles the generation of multiple component explanations.
 * - PCComponentBatchInsightInput - The input type for the getPCComponentBatchInsights function.
 * - PCComponentBatchInsightOutput - The return type for the getPCComponentBatchInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ComponentSchema = z.object({
  name: z.string().describe('The name of the PC component.'),
  type: z.string().describe('The type of the PC component (e.g., "CPU", "GPU").'),
});

const PCComponentBatchInsightInputSchema = z.object({
  components: z.array(ComponentSchema).describe('The list of PC components to explain.'),
});
export type PCComponentBatchInsightInput = z.infer<typeof PCComponentBatchInsightInputSchema>;

const PCComponentBatchInsightOutputSchema = z.object({
  insights: z.record(z.string(), z.string()).describe('A map of component names to their clear, concise explanations.'),
});
export type PCComponentBatchInsightOutput = z.infer<typeof PCComponentBatchInsightOutputSchema>;

export async function getPCComponentBatchInsights(input: PCComponentBatchInsightInput): Promise<PCComponentBatchInsightOutput> {
  return pcComponentBatchInsightFlow(input);
}

const pcComponentBatchInsightPrompt = ai.definePrompt({
  name: 'pcComponentBatchInsightPrompt',
  input: {schema: PCComponentBatchInsightInputSchema},
  output: {schema: PCComponentBatchInsightOutputSchema},
  prompt: `You are an expert PC builder explaining components to a non-technical user. 
For each component in the provided list, provide a clear, concise, and easy-to-understand explanation of its purpose and common use cases. 
Avoid technical jargon where possible and keep each explanation to 1-2 sentences.

Components:
{{#each components}}
- {{type}}: {{name}}
{{/each}}`,
});

const pcComponentBatchInsightFlow = ai.defineFlow(
  {
    name: 'pcComponentBatchInsightFlow',
    inputSchema: PCComponentBatchInsightInputSchema,
    outputSchema: PCComponentBatchInsightOutputSchema,
  },
  async input => {
    const {output} = await pcComponentBatchInsightPrompt(input);
    if (!output) {
      throw new Error('Failed to generate PC component insights.');
    }
    return output;
  }
);
