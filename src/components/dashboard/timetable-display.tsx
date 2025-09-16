'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Check, ShieldAlert, Sparkles, AlertTriangle } from 'lucide-react';
import type { TimetableGeneratorState } from '@/app/dashboard/actions';

function parseMarkdownTable(markdown: string) {
  if (!markdown || typeof markdown !== 'string') return null;
  const lines = markdown.trim().split('\n').filter(line => line.includes('|'));
  if (lines.length < 2) return null;
  
  const headerLine = lines[0].split('|').map(h => h.trim()).filter(h => h && h !== '');
  const separatorLine = lines[1];
  if (!separatorLine || !separatorLine.includes('---')) return null;
  
  const rows = lines.slice(2).map(line => line.split('|').map(c => c.trim()).filter(c => c && c !== ''));
  
  if (rows.some(row => row.length !== headerLine.length)) return null;

  return { headers: headerLine, rows };
}


export function TimetableDisplay({ result }: { result: TimetableGeneratorState }) {
  const [status, setStatus] = useState<'pending' | 'approved'>('pending');

  if (!result?.timetableOptions || result.timetableOptions.length === 0) {
    return (
      <Card className="border-accent">
        <CardHeader>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 rounded-full bg-accent/20 p-2">
                <AlertTriangle className="h-6 w-6 text-accent" />
            </div>
            <div>
              <CardTitle className="font-headline text-accent">No Optimal Timetable Found</CardTitle>
              <CardDescription>
                The AI could not generate an optimized timetable with the provided constraints. You can try adjusting the parameters or get AI-powered suggestions for rearrangements.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardFooter>
          <Button variant="outline">
             <Sparkles className="mr-2" />
             Get Rearrangement Suggestions
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <CardTitle className="font-headline">Generated Timetables</CardTitle>
                <CardDescription>Review the options below and take action. The AI has generated {result.timetableOptions.length} possibilit{result.timetableOptions.length > 1 ? 'ies' : 'y'}.</CardDescription>
            </div>
            <Badge variant={status === 'approved' ? 'default' : 'secondary'} className={status === 'approved' ? 'bg-green-600 text-white hover:bg-green-700' : ''}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="option-0" className="w-full">
          <TabsList className="grid w-full" style={{ gridTemplateColumns: `repeat(${result.timetableOptions.length > 4 ? 4 : result.timetableOptions.length}, 1fr)`}}>
            {result.timetableOptions.map((_, index) => (
              <TabsTrigger key={index} value={`option-${index}`}>
                Option {index + 1}
              </TabsTrigger>
            ))}
          </TabsList>
          {result.timetableOptions.map((option, index) => {
             const table = parseMarkdownTable(option);
             return (
                <TabsContent key={index} value={`option-${index}`}>
                    {table ? (
                    <div className="mt-4 overflow-x-auto rounded-md border">
                        <Table>
                        <TableHeader>
                            <TableRow>
                            {table.headers.map((header, hIndex) => (
                                <TableHead key={hIndex}>{header}</TableHead>
                            ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {table.rows.map((row, rIndex) => (
                            <TableRow key={rIndex}>
                                {row.map((cell, cIndex) => (
                                <TableCell key={cIndex}>{cell}</TableCell>
                                ))}
                            </TableRow>
                            ))}
                        </TableBody>
                        </Table>
                    </div>
                    ) : (
                    <pre className="mt-4 w-full whitespace-pre-wrap rounded-md bg-muted p-4 font-code text-sm">
                        {option}
                    </pre>
                    )}
              </TabsContent>
             )
          })}
        </Tabs>
      </CardContent>
      <CardFooter className="flex flex-wrap justify-end gap-2">
        <Button variant="outline">
          <Sparkles className="mr-2" />
          Get Suggestions
        </Button>
        <Button variant="outline">
            <ShieldAlert className="mr-2" />
            Detect Clashes
        </Button>
        <Button onClick={() => setStatus('approved')}>
            <Check className="mr-2" />
            Approve
        </Button>
      </CardFooter>
    </Card>
  );
}
