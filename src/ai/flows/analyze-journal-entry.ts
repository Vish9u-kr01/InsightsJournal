'use server';
/**
 * @fileOverview An AI agent for analyzing journal entries.
 *
 * - analyzeJournalEntry - A function that handles the analysis of a journal entry.
 * - AnalyzeJournalEntryInput - The input type for the analyzeJournalEntry function.
 * - AnalyzeJournalEntryOutput - The return type for the analyzeJournalEntry function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeJournalEntryInputSchema = z.object({
  entryText: z.string().describe('The full text of the journal entry.'),
});
export type AnalyzeJournalEntryInput = z.infer<typeof AnalyzeJournalEntryInputSchema>;

const AnalyzeJournalEntryOutputSchema = z.object({
  emotion: z.string().describe('The primary emotion identified in the journal entry.'),
  keywords: z
    .array(z.string())
    .describe('A list of relevant keywords or themes extracted from the entry.'),
  summary: z.string().describe('A concise summary of the journal entry.'),
});
export type AnalyzeJournalEntryOutput = z.infer<typeof AnalyzeJournalEntryOutputSchema>;

export async function analyzeJournalEntry(input: AnalyzeJournalEntryInput): Promise<AnalyzeJournalEntryOutput> {
  return analyzeJournalEntryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeJournalEntryPrompt',
  input: {schema: AnalyzeJournalEntryInputSchema},
  output: {schema: AnalyzeJournalEntryOutputSchema},
  prompt: `You are an AI assistant specialized in analyzing journal entries.
Your task is to read a user's journal entry and extract specific insights from it.

Based on the following journal entry, identify the primary emotion expressed, extract relevant keywords or themes, and generate a concise summary of the experience. The keywords should be presented as a comma-separated list.

Journal Entry:
{{{entryText}}}`,
});

const analyzeJournalEntryFlow = ai.defineFlow(
  {
    name: 'analyzeJournalEntryFlow',
    inputSchema: AnalyzeJournalEntryInputSchema,
    outputSchema: AnalyzeJournalEntryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
