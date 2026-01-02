'use server';
/**
 * @fileOverview This file contains a Genkit flow that merges and summarizes multiple PDF documents into a single note using AI.
 *
 * - mergeAndSummarizePdfs - The main function to merge and summarize PDFs.
 * - MergeAndSummarizePdfsInput - The input type for the mergeAndSummarizePdfs function.
 * - MergeAndSummarizePdfsOutput - The output type for the mergeAndSummarizePdfs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MergeAndSummarizePdfsInputSchema = z.object({
  pdfDataUris: z.array(
    z.string().describe(
      'An array of PDF documents, as data URIs that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // prettier-ignore
    )
  ).describe('An array of PDF data URIs to merge and summarize.'),
});
export type MergeAndSummarizePdfsInput = z.infer<typeof MergeAndSummarizePdfsInputSchema>;

const MergeAndSummarizePdfsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the merged PDF documents.'),
});
export type MergeAndSummarizePdfsOutput = z.infer<typeof MergeAndSummarizePdfsOutputSchema>;

export async function mergeAndSummarizePdfs(input: MergeAndSummarizePdfsInput): Promise<MergeAndSummarizePdfsOutput> {
  return mergeAndSummarizePdfsFlow(input);
}

const summarizePrompt = ai.definePrompt({
  name: 'summarizePrompt',
  input: {schema: MergeAndSummarizePdfsInputSchema},
  output: {schema: MergeAndSummarizePdfsOutputSchema},
  prompt: `You are an AI expert in summarizing documents.

  Please summarize the following documents, which have been converted to text.  The documents are base64 encoded with mime types.  Convert them to text before summarizing.

  Here are the documents:
  {{#each pdfDataUris}}
  Document {{@index}}:
  {{this}}
  {{/each}}

  Please create a single, concise summary of all the documents.`, // prettier-ignore
});

const mergeAndSummarizePdfsFlow = ai.defineFlow(
  {
    name: 'mergeAndSummarizePdfsFlow',
    inputSchema: MergeAndSummarizePdfsInputSchema,
    outputSchema: MergeAndSummarizePdfsOutputSchema,
  },
  async input => {
    const {output} = await summarizePrompt(input);
    return output!;
  }
);
