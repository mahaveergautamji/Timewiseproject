'use server';

/**
 * @fileOverview A flow for generating optimized timetables based on input parameters.
 *
 * - generateOptimizedTimetable - A function that generates optimized timetable options.
 * - GenerateOptimizedTimetableInput - The input type for the generateOptimizedTimetable function.
 * - GenerateOptimizedTimetableOutput - The return type for the generateOptimizedTimetable function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateOptimizedTimetableInputSchema = z.object({
  numberOfClassrooms: z.number().describe('The number of classrooms available.'),
  numberOfStudentBatches: z.number().describe('The number of student batches.'),
  numberOfSubjects: z.number().describe('The number of subjects to be taught.'),
  subjectNames: z.array(z.string()).describe('An array of subject names.'),
  maxClassesPerDay: z.number().describe('The maximum number of classes per day.'),
  classesPerSubjectPerWeek: z.number().describe('The number of classes to be conducted for each subject per week.'),
  availableFaculty: z.array(z.string()).describe('An array of faculty names available for different subjects.'),
  averageFacultyLeavesPerMonth: z.number().describe('The average number of leaves a faculty member takes in a month.'),
  specialClasses: z.string().describe('Special classes that have fixed slots in timetable.'),
});
export type GenerateOptimizedTimetableInput = z.infer<typeof GenerateOptimizedTimetableInputSchema>;

const GenerateOptimizedTimetableOutputSchema = z.object({
  timetableOptions: z.array(z.string()).describe('An array of optimized timetable options.'),
});
export type GenerateOptimizedTimetableOutput = z.infer<typeof GenerateOptimizedTimetableOutputSchema>;

export async function generateOptimizedTimetable(
  input: GenerateOptimizedTimetableInput
): Promise<GenerateOptimizedTimetableOutput> {
  return generateOptimizedTimetableFlow(input);
}

const generateOptimizedTimetablePrompt = ai.definePrompt({
  name: 'generateOptimizedTimetablePrompt',
  input: {schema: GenerateOptimizedTimetableInputSchema},
  output: {schema: GenerateOptimizedTimetableOutputSchema},
  prompt: `You are an expert in creating optimized timetables for higher education institutions.

  Based on the following input parameters, generate multiple optimized timetable options that maximize classroom utilization and minimize faculty workload.

  Number of classrooms available: {{{numberOfClassrooms}}}
  Number of student batches: {{{numberOfStudentBatches}}}
  Number of subjects to be taught: {{{numberOfSubjects}}}
  Subject names: {{#each subjectNames}}{{{this}}}, {{/each}}
  Maximum number of classes per day: {{{maxClassesPerDay}}}
  Number of classes to be conducted for each subject per week: {{{classesPerSubjectPerWeek}}}
  Available faculty: {{#each availableFaculty}}{{{this}}}, {{/each}}
  Average number of leaves a faculty member takes in a month: {{{averageFacultyLeavesPerMonth}}}
  Special classes that have fixed slots in timetable: {{{specialClasses}}}

  Provide multiple timetable options to choose from.
  `,
});

const generateOptimizedTimetableFlow = ai.defineFlow(
  {
    name: 'generateOptimizedTimetableFlow',
    inputSchema: GenerateOptimizedTimetableInputSchema,
    outputSchema: GenerateOptimizedTimetableOutputSchema,
  },
  async input => {
    const {output} = await generateOptimizedTimetablePrompt(input);
    return output!;
  }
);
