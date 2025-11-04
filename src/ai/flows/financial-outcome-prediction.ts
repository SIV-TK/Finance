'use server';

/**
 * @fileOverview Predicts future financial outcomes based on current spending habits and income.
 *
 * - predictFinancialOutcome - A function that predicts the financial outcome.
 * - FinancialOutcomeInput - The input type for the predictFinancialOutcome function.
 * - FinancialOutcomeOutput - The return type for the predictFinancialOutcome function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FinancialOutcomeInputSchema = z.object({
  income: z.number().describe('The user monthly income.'),
  expenses: z
    .array(z.object({
      category: z.string(),
      amount: z.number(),
    }))
    .describe('A list of expenses with category and amount.'),
  savings: z.number().describe('The current amount of savings.'),
  financialGoals: z
    .array(z.string())
    .describe('A list of financial goals the user wants to achieve.'),
});
export type FinancialOutcomeInput = z.infer<typeof FinancialOutcomeInputSchema>;

const FinancialOutcomeOutputSchema = z.object({
  prediction: z.string().describe('A prediction of the future financial outcome.'),
  potentialIssues: z.string().describe('Any potential financial issues identified.'),
  recommendations: z.string().describe('Recommendations to improve financial health.'),
});
export type FinancialOutcomeOutput = z.infer<typeof FinancialOutcomeOutputSchema>;

export async function predictFinancialOutcome(
  input: FinancialOutcomeInput
): Promise<FinancialOutcomeOutput> {
  return predictFinancialOutcomeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'financialOutcomePrompt',
  input: {schema: FinancialOutcomeInputSchema},
  output: {schema: FinancialOutcomeOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's financial situation and predict future financial outcomes.

Income: {{{income}}}
Expenses:
{{#each expenses}}
  - Category: {{{category}}}, Amount: {{{amount}}}
{{/each}}
Savings: {{{savings}}}
Financial Goals: {{{financialGoals}}}

Based on this information, provide a prediction of the future financial outcome, identify any potential issues, and offer recommendations to improve financial health.
`,
});

const predictFinancialOutcomeFlow = ai.defineFlow(
  {
    name: 'predictFinancialOutcomeFlow',
    inputSchema: FinancialOutcomeInputSchema,
    outputSchema: FinancialOutcomeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
