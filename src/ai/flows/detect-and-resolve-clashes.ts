'use server';
/**
 * @fileOverview Detects and resolves potential clashes in the timetable.
 *
 * - detectAndResolveClashes - A function that handles the clash detection and resolution process.
 * - DetectAndResolveClashesInput - The input type for the detectAndResolveClashes function.
 * - DetectAndResolveClashesOutput - The return type for the detectAndResolveClashes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectAndResolveClashesInputSchema = z.object({
  timetableData: z
    .string()
    .describe(
      'The timetable data as a string.  The format is free-form and should contain all relevant scheduling information such as courses, classrooms, faculty, and timeslots.'
    ),
  constraints: z
    .string()
    .optional()
    .describe(
      'Any constraints on the timetable.  For example, faculty availability, classroom capacity, or student preferences.'
    ),
});
export type DetectAndResolveClashesInput = z.infer<
  typeof DetectAndResolveClashesInputSchema
>;

const DetectAndResolveClashesOutputSchema = z.object({
  resolvedTimetable: z
    .string()
    .describe(
      'The resolved timetable data as a string, with all clashes removed. The format should match the input timetableData.'
    ),
  clashSummary: z
    .string()
    .describe(
      'A summary of the clashes that were detected and how they were resolved.'
    ),
});

export type DetectAndResolveClashesOutput = z.infer<
  typeof DetectAndResolveClashesOutputSchema
>;

export async function detectAndResolveClashes(
  input: DetectAndResolveClashesInput
): Promise<DetectAndResolveClashesOutput> {
  return detectAndResolveClashesFlow(input);
}

const detectAndResolveClashesPrompt = ai.definePrompt({
  name: 'detectAndResolveClashesPrompt',
  input: {schema: DetectAndResolveClashesInputSchema},
  output: {schema: DetectAndResolveClashesOutputSchema},
  prompt: `You are an expert timetable optimizer.  Given the timetable data and constraints below, identify any clashes (e.g. two classes scheduled in the same classroom at the same time, or a faculty member scheduled for two classes at the same time) and resolve them.

Timetable Data:
{{{timetableData}}}

Constraints:
{{{constraints}}}

Output a resolved timetable with all clashes removed, and a summary of the clashes that were detected and how they were resolved.

Respond in JSON format:
{
  "resolvedTimetable": "<The resolved timetable data as a string, with all clashes removed. The format should match the input timetableData.>",
  "clashSummary": "<A summary of the clashes that were detected and how they were resolved.>"
}
`,
});

const detectAndResolveClashesFlow = ai.defineFlow(
  {
    name: 'detectAndResolveClashesFlow',
    inputSchema: DetectAndResolveClashesInputSchema,
    outputSchema: DetectAndResolveClashesOutputSchema,
  },
  async input => {
    const {output} = await detectAndResolveClashesPrompt(input);
    return output!;
  }
);
