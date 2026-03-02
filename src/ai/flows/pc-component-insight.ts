'use server';
/**
 * @fileOverview This file provides a Genkit flow for generating clear and concise explanations
 * for individual PC components, detailing their purpose and common use-cases for non-technical users.
 *
 * - getPCComponentInsight - A function that handles the generation of component explanations.
 * - PCComponentInsightInput - The input type for the getPCComponentInsight function.
 * - PCComponentInsightOutput - The return type for the getPCComponentInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PCComponentInsightInputSchema = z.object({
  componentName: z.string().describe('The name of the PC component (e.g., "Ryzen 5 5600", "GTX 1660 Super").'),
  componentType: z.string().describe('The type of the PC component (e.g., "CPU", "GPU", "RAM", "Storage", "Motherboard", "PSU").'),
});
export type PCComponentInsightInput = z.infer<typeof PCComponentInsightInputSchema>;

const PCComponentInsightOutputSchema = z.object({
  explanation: z.string().describe('A clear, concise, and easy-to-understand explanation of the PC component, including its purpose and common use cases.'),
});
export type PCComponentInsightOutput = z.infer<typeof PCComponentInsightOutputSchema>;

export async function getPCComponentInsight(input: PCComponentInsightInput): Promise<PCComponentInsightOutput> {
  return pcComponentInsightFlow(input);
}

const pcComponentInsightPrompt = ai.definePrompt({
  name: 'pcComponentInsightPrompt',
  input: {schema: PCComponentInsightInputSchema},
  output: {schema: PCComponentInsightOutputSchema},
  prompt: `You are an expert PC builder explaining components to a non-technical user. Provide a clear, concise explanation for the following PC component, detailing its purpose and common use cases. Avoid technical jargon where possible and keep the explanation to 2-3 sentences.

Component Type: {{{componentType}}}
Component Name: {{{componentName}}}`,
});

const pcComponentInsightFlow = ai.defineFlow(
  {
    name: 'pcComponentInsightFlow',
    inputSchema: PCComponentInsightInputSchema,
    outputSchema: PCComponentInsightOutputSchema,
  },
  async input => {
    const {output} = await pcComponentInsightPrompt(input);
    if (!output) {
      throw new Error('Failed to generate PC component insight.');
    }
    return output;
  }
);
