'use server';
/**
 * @fileOverview An AI agent for searching for missing persons using facial recognition.
 *
 * - searchForMissingPerson - A function that handles the search process.
 * - SearchForMissingPersonInput - The input type for the searchForMissingPerson function.
 * - SearchForMissingPersonOutput - The return type for the searchForMissingPerson function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SearchForMissingPersonInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the missing person, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SearchForMissingPersonInput = z.infer<typeof SearchForMissingPersonInputSchema>;

const SearchForMissingPersonOutputSchema = z.array(
  z.object({
    personId: z.string().describe('The ID of the matched person.'),
    score: z.number().describe('The match percentage (0-100).'),
    lastSeenCam: z.string().describe('The camera ID where the person was last seen.'),
    lastSeenTs: z.string().describe('The timestamp when the person was last seen.'),
  })
);
export type SearchForMissingPersonOutput = z.infer<typeof SearchForMissingPersonOutputSchema>;

export async function searchForMissingPerson(
  input: SearchForMissingPersonInput
): Promise<SearchForMissingPersonOutput> {
  return searchForMissingPersonFlow(input);
}

const prompt = ai.definePrompt({
  name: 'searchForMissingPersonPrompt',
  input: {schema: SearchForMissingPersonInputSchema},
  output: {schema: SearchForMissingPersonOutputSchema},
  prompt: `You are an expert in facial recognition and search.

  Given a photo of a missing person, identify potential matches from surveillance footage.
  Return an array of potential matches, including the person's ID, match percentage, last seen camera, and last seen timestamp.

  Photo: {{media url=photoDataUri}}
  `,
});

const searchForMissingPersonFlow = ai.defineFlow(
  {
    name: 'searchForMissingPersonFlow',
    inputSchema: SearchForMissingPersonInputSchema,
    outputSchema: SearchForMissingPersonOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
