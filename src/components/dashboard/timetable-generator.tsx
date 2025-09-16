'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { generateTimetableAction, TimetableGeneratorState } from '@/app/dashboard/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Bot, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';

const initialState: TimetableGeneratorState = {
  message: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Bot className="mr-2" />
          Generate Timetable
        </>
      )}
    </Button>
  );
}

export function TimetableGenerator({ onResult }: { onResult: (result: TimetableGeneratorState | null) => void }) {
  const [state, formAction] = useActionState(generateTimetableAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.timetableOptions && state.timetableOptions.length > 0) {
        toast({
          title: "Success",
          description: state.message,
        });
        onResult(state);
      } else if (state.errors) {
        toast({
            title: "Validation Error",
            description: state.message,
            variant: "destructive"
        })
        onResult(null)
      } else {
        toast({
          title: "Heads up!",
          description: state.message,
        });
        onResult(state);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const formFields = [
    { name: 'numberOfClassrooms', label: 'Number of Classrooms', type: 'number', placeholder: 'e.g., 10' },
    { name: 'numberOfStudentBatches', label: 'Number of Student Batches', type: 'number', placeholder: 'e.g., 5' },
    { name: 'numberOfSubjects', label: 'Number of Subjects', type: 'number', placeholder: 'e.g., 8' },
    { name: 'subjectNames', label: 'Subject Names (comma-separated)', type: 'text', placeholder: 'e.g., Math, Science, History' },
    { name: 'maxClassesPerDay', label: 'Max Classes Per Day', type: 'number', placeholder: 'e.g., 6' },
    { name: 'classesPerSubjectPerWeek', label: 'Classes per Subject per Week', type: 'number', placeholder: 'e.g., 4' },
    { name: 'availableFaculty', label: 'Available Faculty (comma-separated)', type: 'text', placeholder: 'e.g., Dr. Smith, Prof. Jones' },
    { name: 'averageFacultyLeavesPerMonth', label: 'Avg. Faculty Leaves per Month', type: 'number', placeholder: 'e.g., 2' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Timetable Generator</CardTitle>
        <CardDescription>
          Input your institution's parameters to generate optimized timetables.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {formFields.map(field => (
            <div key={field.name} className="space-y-2">
              <Label htmlFor={field.name}>{field.label}</Label>
              <Input
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                required
              />
              {state.errors?.[field.name as keyof typeof state.errors] && (
                <p className="text-sm text-destructive">{state.errors[field.name as keyof typeof state.errors]}</p>
              )}
            </div>
          ))}
           <div className="space-y-2 md:col-span-2">
              <Label htmlFor="specialClasses">Special Classes (Fixed Slots)</Label>
              <Textarea
                id="specialClasses"
                name="specialClasses"
                placeholder="e.g., Physics Lab every Monday 10-12 AM for Batch A in Lab 1"
              />
              {state.errors?.specialClasses && (
                <p className="text-sm text-destructive">{state.errors.specialClasses}</p>
              )}
            </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
