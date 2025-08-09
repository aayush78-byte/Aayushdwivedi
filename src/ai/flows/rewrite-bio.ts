// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview Rewrites Aayush's bio in the style of a famous writer or personality.
 *
 * - rewriteBio - A function that handles the bio rewriting process.
 * - RewriteBioInput - The input type for the rewriteBio function.
 * - RewriteBioOutput - The return type for the rewriteBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RewriteBioInputSchema = z.object({
  style: z
    .string()
    .describe('The style of the famous writer or personality to rewrite the bio in.'),
});
export type RewriteBioInput = z.infer<typeof RewriteBioInputSchema>;

const RewriteBioOutputSchema = z.object({
  rewrittenBio: z.string().describe('The rewritten bio in the style of the specified writer or personality.'),
});
export type RewriteBioOutput = z.infer<typeof RewriteBioOutputSchema>;

export async function rewriteBio(input: RewriteBioInput): Promise<RewriteBioOutput> {
  return rewriteBioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'rewriteBioPrompt',
  input: {schema: RewriteBioInputSchema},
  output: {schema: RewriteBioOutputSchema},
  prompt: `Rewrite the following bio in the style of {{{style}}}.\n\nAayush Dwivedi is skilled in HTML, CSS, JavaScript, React, Python, and Django.\n`,
});

const rewriteBioFlow = ai.defineFlow(
  {
    name: 'rewriteBioFlow',
    inputSchema: RewriteBioInputSchema,
    outputSchema: RewriteBioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
