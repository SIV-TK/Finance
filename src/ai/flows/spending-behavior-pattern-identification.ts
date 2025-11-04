// This file is used to analyze user spending behavior using GenAI to identify patterns and trends.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpendingBehaviorPatternIdentificationInputSchema = z.object({
  financialStatements: z.string().describe('The user financial statements, including bank statements and M-Pesa statements.'),
  spendingDescription: z.string().describe('A comprehensive description of the user spending habits, including income.'),
});
export type SpendingBehaviorPatternIdentificationInput = z.infer<typeof SpendingBehaviorPatternIdentificationInputSchema>;

const SpendingBehaviorPatternIdentificationOutputSchema = z.object({
  spendingPatterns: z.string().describe('The identified spending patterns and trends.'),
  recommendations: z.string().describe('Recommendations for improving spending habits.'),
});
export type SpendingBehaviorPatternIdentificationOutput = z.infer<typeof SpendingBehaviorPatternIdentificationOutputSchema>;

export async function identifySpendingBehaviorPatterns(input: SpendingBehaviorPatternIdentificationInput): Promise<SpendingBehaviorPatternIdentificationOutput> {
  return spendingBehaviorPatternIdentificationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'spendingBehaviorPatternIdentificationPrompt',
  input: {schema: SpendingBehaviorPatternIdentificationInputSchema},
  output: {schema: SpendingBehaviorPatternIdentificationOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's financial statements and spending behavior to identify patterns and trends. Based on these patterns, provide recommendations for improving spending habits.

Financial Statements: {{{financialStatements}}}
Spending Description: {{{spendingDescription}}}

Analyze the above information and provide concrete advice to the user on how to improve their spending habits. Be specific and actionable.
`,
});

const spendingBehaviorPatternIdentificationFlow = ai.defineFlow(
  {
    name: 'spendingBehaviorPatternIdentificationFlow',
    inputSchema: SpendingBehaviorPatternIdentificationInputSchema,
    outputSchema: SpendingBehaviorPatternIdentificationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
