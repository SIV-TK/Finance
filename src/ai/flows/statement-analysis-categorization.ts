'use server';

/**
 * @fileOverview Analyzes bank and M-Pesa statements to categorize income and expenses using GenAI.
 *
 * - analyzeStatement - A function that handles the statement analysis and categorization process.
 * - AnalyzeStatementInput - The input type for the analyzeStatement function.
 * - AnalyzeStatementOutput - The return type for the analyzeStatement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeStatementInputSchema = z.object({
  statementData: z
    .string()
    .describe(
      'The bank or M-Pesa statement data as a string.  The expected format is plain text.'
    ),
});
export type AnalyzeStatementInput = z.infer<typeof AnalyzeStatementInputSchema>;

const AnalyzeStatementOutputSchema = z.object({
  categorizedTransactions: z.array(
    z.object({
      date: z.string().describe('The date of the transaction.'),
      description: z.string().describe('The description of the transaction.'),
      amount: z.number().describe('The amount of the transaction.'),
      category: z
        .string()
        .describe(
          'The category of the transaction (e.g., Income, Groceries, Utilities, Transport, Entertainment).'          
        ),
      type: z
        .string()
        .describe(
          'The type of transaction (e.g., Credit, Debit).'          
        ),
    })
  ).describe('An array of categorized transactions from the statement data.'),
});
export type AnalyzeStatementOutput = z.infer<typeof AnalyzeStatementOutputSchema>;

export async function analyzeStatement(input: AnalyzeStatementInput): Promise<AnalyzeStatementOutput> {
  return analyzeStatementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeStatementPrompt',
  input: {schema: AnalyzeStatementInputSchema},
  output: {schema: AnalyzeStatementOutputSchema},
  prompt: `You are a personal finance expert. Analyze the provided bank or M-Pesa statement data and categorize each transaction into relevant categories such as Income, Groceries, Utilities, Transport, Entertainment, etc.  Also determine the type of transaction, such as Credit or Debit. Provide the output as a JSON array of categorized transactions.

Statement Data:
{{{statementData}}}`, 
});

const analyzeStatementFlow = ai.defineFlow(
  {
    name: 'analyzeStatementFlow',
    inputSchema: AnalyzeStatementInputSchema,
    outputSchema: AnalyzeStatementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
