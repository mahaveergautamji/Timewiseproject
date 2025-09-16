// src/ai/flows/suggest-timetable-rearrangements.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting timetable rearrangements when optimal solutions are not available.
 *
 * - suggestTimetableRearrangements - An async function that takes timetable constraints and suggests rearrangements.
 * - SuggestTimetableRearrangementsInput - The input type for the suggestTimetableRearrangements function.
 * - SuggestTimetableRearrangementsOutput - The output type for the suggestTimetableRearrangements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTimetableRearrangementsInputSchema = z.object({
  constraints: z
    .string()
    .describe(
      'A detailed description of the timetable constraints, including classroom availability, faculty availability, subject requirements, and any known conflicts.'
    ),
  currentTimetable: z
    .string()
    .optional()
    .describe('The current timetable, if any, as a JSON string.'),
});
export type SuggestTimetableRearrangementsInput = z.infer<
  typeof SuggestTimetableRearrangementsInputSchema
>;

const SuggestTimetableRearrangementsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe(
      'A list of suggested timetable rearrangements and alternative solutions to resolve conflicts and optimize the timetable.'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the suggested rearrangements, explaining how they address the identified constraints and conflicts.'
    ),
});
export type SuggestTimetableRearrangementsOutput = z.infer<
  typeof SuggestTimetableRearrangementsOutputSchema
>;

export async function suggestTimetableRearrangements(
  input: SuggestTimetableRearrangementsInput
): Promise<SuggestTimetableRearrangementsOutput> {
  return suggestTimetableRearrangementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTimetableRearrangementsPrompt',
  input: {schema: SuggestTimetableRearrangementsInputSchema},
  output: {schema: SuggestTimetableRearrangementsOutputSchema},
  prompt: `You are an expert timetable scheduler. Given the following timetable constraints and the current timetable (if available), suggest suitable rearrangements and alternative solutions to resolve conflicts and optimize the timetable.

Constraints: {{{constraints}}}

Current Timetable: {{{currentTimetable}}}

Provide a list of specific, actionable suggestions for rearranging the timetable, along with a clear explanation of the reasoning behind each suggestion.
`,
});

const suggestTimetableRearrangementsFlow = ai.defineFlow(
  {
    name: 'suggestTimetableRearrangementsFlow',
    inputSchema: SuggestTimetableRearrangementsInputSchema,
    outputSchema: SuggestTimetableRearrangementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
