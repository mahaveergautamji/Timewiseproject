'use client';

import { useState } from 'react';
import { DashboardHeader } from '@/components/dashboard/header';
import { TimetableGenerator } from '@/components/dashboard/timetable-generator';
import { TimetableDisplay } from '@/components/dashboard/timetable-display';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, Cog, BrainCircuit, Landmark } from 'lucide-react';
import type { TimetableGeneratorState } from './actions';
import { useFormStatus } from 'react-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

function LoadingIndicator() {
  const { pending } = useFormStatus();
  if(!pending) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4 rounded-lg bg-card p-8 shadow-2xl">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-dashed border-primary"></div>
        <p className="font-headline text-lg font-medium">AI is thinking...</p>
        <p className="text-sm text-muted-foreground">Generating optimized schedules.</p>
      </div>
    </div>
  )
}

function KeyFeatures() {
    const features = [
      {
        icon: <Cog className="h-8 w-8 text-primary" />,
        title: 'Google OR-Tools',
        description: 'Powerful open-source software suite for optimization.',
      },
      {
        icon: <BrainCircuit className="h-8 w-8 text-primary" />,
        title: 'Kaggle Datasets',
        description: 'Utilized for training and validating scheduling and resource allocation models.',
      },
      {
        icon: <Landmark className="h-8 w-8 text-primary" />,
        title: 'NEP 2020 Guidelines',
        description: 'Adherence to National Education Policy for flexible curriculum structure.',
      },
    ];
  
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {features.map((feature, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
              {feature.icon}
              <CardTitle className="text-lg font-headline">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

export default function DashboardPage() {
  const [generationResult, setGenerationResult] = useState<TimetableGeneratorState | null>(null);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <DashboardHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Alert>
          <Lightbulb className="h-4 w-4" />
          <AlertTitle className="font-headline">Welcome to TimeWise!</AlertTitle>
          <AlertDescription>
            Get started by entering your institution's details below. Our AI will generate optimized schedules for you. Press{' '}
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
              <span className="text-xs">⌘</span>B
            </kbd>{' '}
            to toggle the sidebar.
          </AlertDescription>
        </Alert>

        <KeyFeatures />
        
        <TimetableGenerator onResult={setGenerationResult} />
        
        {generationResult && <TimetableDisplay result={generationResult} />}
      </main>
    </div>
  );
}
