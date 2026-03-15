'use server';
/**
 * @fileOverview An AI agent for generating high-level insights from multiple journal entries.
 *
 * - generateInsights - A function that analyzes a collection of entries.
 * - GenerateInsightsInput - The input type for the generateInsights function.
 * - GenerateInsightsOutput - The return type for the generateInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JournalEntrySchema = z.object({
  content: z.string(),
  date: z.string(),
  emotion: z.string().optional(),
});

const GenerateInsightsInputSchema = z.object({
  entries: z.array(JournalEntrySchema).describe('An array of journal entries to analyze.'),
});
export type GenerateInsightsInput = z.infer<typeof GenerateInsightsInputSchema>;

const GenerateInsightsOutputSchema = z.object({
  narrativeSummary: z.string().describe('A poetic, high-level summary of the user\'s current mental state.'),
  growthAreas: z.array(z.string()).describe('Identified areas of personal growth or recurring challenges.'),
  suggestedAction: z.string().describe('A small, therapeutic action the user could take based on their reflections.'),
});
export type GenerateInsightsOutput = z.infer<typeof GenerateInsightsOutputSchema>;

export async function generateInsights(input: GenerateInsightsInput): Promise<GenerateInsightsOutput> {
  return generateInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInsightsPrompt',
  input: {schema: GenerateInsightsInputSchema},
  output: {schema: GenerateInsightsOutputSchema},
  prompt: `You are a cinematic therapist and life architect. You are analyzing a collection of recent journal entries to find deep patterns.

Entries:
{{#each entries}}
Date: {{{date}}}
Emotion: {{{emotion}}}
Content: {{{content}}}
---
{{/each}}

Based on these entries, provide a high-level narrative of the user's current journey. Identify deep themes (growth areas) and suggest one meaningful action. Be poetic but practical.`,
});

const generateInsightsFlow = ai.defineFlow(
  {
    name: 'generateInsightsFlow',
    inputSchema: GenerateInsightsInputSchema,
    outputSchema: GenerateInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
