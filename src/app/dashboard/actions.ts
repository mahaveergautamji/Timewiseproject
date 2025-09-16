
'use server';

import { generateOptimizedTimetable, type GenerateOptimizedTimetableInput } from '@/ai/flows/generate-optimized-timetable';
import { detectAndResolveClashes, type DetectAndResolveClashesInput } from '@/ai/flows/detect-and-resolve-clashes';
import { suggestTimetableRearrangements, type SuggestTimetableRearrangementsInput } from '@/ai/flows/suggest-timetable-rearrangements';
import { z } from 'zod';

const TimetableFormSchema = z.object({
  numberOfClassrooms: z.coerce.number().min(1, 'At least one classroom is required.'),
  numberOfStudentBatches: z.coerce.number().min(1, 'At least one batch is required.'),
  numberOfSubjects: z.coerce.number().min(1, 'At least one subject is required.'),
  subjectNames: z.string().min(1, 'Subject names are required.'),
  maxClassesPerDay: z.coerce.number().min(1, 'At least one class per day.'),
  classesPerSubjectPerWeek: z.coerce.number().min(1, 'At least one class per subject per week.'),
  availableFaculty: z.string().min(1, 'Faculty names are required.'),
  averageFacultyLeavesPerMonth: z.coerce.number().min(0, 'Leaves cannot be negative.'),
  specialClasses: z.string().optional(),
});

export type TimetableGeneratorState = {
  message: string | null;
  timetableOptions?: string[];
  errors?: {
    [key: string]: string[] | undefined;
  };
};

export async function generateTimetableAction(
  prevState: TimetableGeneratorState,
  formData: FormData
): Promise<TimetableGeneratorState> {
  const validatedFields = TimetableFormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please check the fields.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const { subjectNames, availableFaculty, ...rest } = validatedFields.data;

  const input: GenerateOptimizedTimetableInput = {
    ...rest,
    subjectNames: subjectNames.split(',').map(s => s.trim()),
    availableFaculty: availableFaculty.split(',').map(f => f.trim()),
    specialClasses: validatedFields.data.specialClasses || 'None'
  };

  try {
    const result = await generateOptimizedTimetable(input);
    if (result.timetableOptions && result.timetableOptions.length > 0) {
      return { message: 'Timetable generated successfully.', timetableOptions: result.timetableOptions };
    } else {
      return { message: 'Could not generate an optimized timetable with the given constraints.' };
    }
  } catch (e) {
    console.error(e);
    return { message: 'An error occurred while generating the timetable.' };
  }
}

export async function detectClashesAction(timetableData: string, constraints: string) {
    const input: DetectAndResolveClashesInput = { timetableData, constraints };
    try {
        const result = await detectAndResolveClashes(input);
        return { success: true, data: result };
    } catch (e) {
        console.error(e);
        return { success: false, message: 'Failed to detect clashes.' };
    }
}

export async function suggestRearrangementsAction(constraints: string, currentTimetable: string) {
    const input: SuggestTimetableRearrangementsInput = { constraints, currentTimetable };
    try {
        const result = await suggestTimetableRearrangements(input);
        return { success: true, data: result };
    } catch(e) {
        console.error(e);
        return { success: false, message: 'Failed to get suggestions.' };
    }
}
