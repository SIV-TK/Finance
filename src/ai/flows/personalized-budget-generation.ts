'use server';

/**
 * @fileOverview A personalized budget generation AI agent.
 *
 * - generatePersonalizedBudget - A function that handles the personalized budget generation process.
 * - PersonalizedBudgetInput - The input type for the generatePersonalizedBudget function.
 * - PersonalizedBudgetOutput - The return type for the generatePersonalizedBudget function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedBudgetInputSchema = z.object({
  income: z.number().describe('The user\'s monthly income.'),
  expenses: z
    .array(z.object({category: z.string(), amount: z.number()}))
    .describe('The user\'s monthly expenses, with category and amount.'),
  financialGoals: z
    .string()
    .describe('The user\'s financial goals, e.g., saving for a house, paying off debt.'),
  spendingBehaviorAnalysis: z
    .string()
    .describe('Analysis of the user\'s spending behavior.'),
});
export type PersonalizedBudgetInput = z.infer<typeof PersonalizedBudgetInputSchema>;

const PersonalizedBudgetOutputSchema = z.object({
  budgetSummary: z.string().describe('A summary of the personalized budget.'),
  spendingRecommendations: z
    .string()
    .describe('Specific spending recommendations to achieve financial goals.'),
});
export type PersonalizedBudgetOutput = z.infer<typeof PersonalizedBudgetOutputSchema>;

export async function generatePersonalizedBudget(
  input: PersonalizedBudgetInput
): Promise<PersonalizedBudgetOutput> {
  return personalizedBudgetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedBudgetPrompt',
  input: {schema: PersonalizedBudgetInputSchema},
  output: {schema: PersonalizedBudgetOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's financial situation and goals, and provide a personalized budget with spending recommendations.

Income: {{{income}}}
Expenses:
{{#each expenses}}
- {{category}}: {{{amount}}}
{{/each}}
Financial Goals: {{{financialGoals}}}
Spending Behavior Analysis: {{{spendingBehaviorAnalysis}}}

Provide a budget summary and specific spending recommendations to help the user achieve their financial goals. Focus on actionable steps the user can take.
Budget Summary:
Spending Recommendations: `,
});

const personalizedBudgetFlow = ai.defineFlow(
  {
    name: 'personalizedBudgetFlow',
    inputSchema: PersonalizedBudgetInputSchema,
    outputSchema: PersonalizedBudgetOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
