'use server';

/**
 * @fileOverview Generates a weekly financial summary using GenAI.
 *
 * - generateWeeklyFinancialSummary - A function that generates the weekly financial summary.
 * - GenerateWeeklyFinancialSummaryInput - The input type for the generateWeeklyFinancialSummary function.
 * - GenerateWeeklyFinancialSummaryOutput - The return type for the generateWeeklyFinancialSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWeeklyFinancialSummaryInputSchema = z.object({
  revenue: z.number().describe('Total revenue for the week.'),
  expenses: z.number().describe('Total expenses for the week.'),
  profit: z.number().describe('Total profit for the week.'),
  startDate: z.string().describe('The start date of the week.'),
  endDate: z.string().describe('The end date of the week.'),
});

export type GenerateWeeklyFinancialSummaryInput = z.infer<typeof GenerateWeeklyFinancialSummaryInputSchema>;

const GenerateWeeklyFinancialSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the weekly financial trends.'),
});

export type GenerateWeeklyFinancialSummaryOutput = z.infer<typeof GenerateWeeklyFinancialSummaryOutputSchema>;

export async function generateWeeklyFinancialSummary(input: GenerateWeeklyFinancialSummaryInput): Promise<GenerateWeeklyFinancialSummaryOutput> {
  return generateWeeklyFinancialSummaryFlow(input);
}

const generateWeeklyFinancialSummaryPrompt = ai.definePrompt({
  name: 'generateWeeklyFinancialSummaryPrompt',
  input: {schema: GenerateWeeklyFinancialSummaryInputSchema},
  output: {schema: GenerateWeeklyFinancialSummaryOutputSchema},
  prompt: `You are an AI assistant that provides concise weekly financial summaries for small businesses.

  Generate a summary of the key financial trends for the week, including revenue, expenses, and profit, between {{startDate}} and {{endDate}}.

  Revenue: {{revenue}}
  Expenses: {{expenses}}
  Profit: {{profit}}
  `,
});

const generateWeeklyFinancialSummaryFlow = ai.defineFlow(
  {
    name: 'generateWeeklyFinancialSummaryFlow',
    inputSchema: GenerateWeeklyFinancialSummaryInputSchema,
    outputSchema: GenerateWeeklyFinancialSummaryOutputSchema,
  },
  async input => {
    const {output} = await generateWeeklyFinancialSummaryPrompt(input);
    return output!;
  }
);
