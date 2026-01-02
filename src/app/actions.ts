'use server';

import { mergeAndSummarizePdfs } from '@/ai/flows/merge-and-summarize-pdfs';

type ActionResult = {
  success: boolean;
  summary?: string;
  error?: string;
};

export async function generateNotesAction(input: {
  pdfDataUris: string[];
}): Promise<ActionResult> {
  try {
    const result = await mergeAndSummarizePdfs({ pdfDataUris: input.pdfDataUris });
    if (result.summary) {
      return { success: true, summary: result.summary };
    } else {
      return { success: false, error: 'The AI could not generate a summary.' };
    }
  } catch (error) {
    console.error('Error in generateNotesAction:', error);
    // Genkit/AI errors can be complex objects, stringify for better logging if needed.
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred while communicating with the AI.';
    return { success: false, error: errorMessage };
  }
}
