
'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const timetableData = {
  headers: ['Time', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  rows: [
    {
      time: '9:00 - 10:00',
      classes: [
        { subject: 'Data Structures', faculty: 'Mr. Arjun Gupta', room: 'C1' },
        { subject: 'Algorithms', faculty: 'Mr. Arjun Gupta', room: 'C2' },
        { subject: 'Data Structures', faculty: 'Mr. Arjun Gupta', room: 'C1' },
        { subject: 'Algorithms', faculty: 'Mr. Arjun Gupta', room: 'C2' },
        { subject: 'Data Structures', faculty: 'Mr. Arjun Gupta', room: 'C1' },
      ],
    },
    {
      time: '10:00 - 11:00',
      classes: [
        { subject: 'Calculus', faculty: 'Mrs. Anjali Mehta', room: 'C3' },
        { subject: 'Linear Algebra', faculty: 'Mrs. Anjali Mehta', room: 'C4' },
        { subject: 'Calculus', faculty: 'Mrs. Anjali Mehta', room: 'C3' },
        { subject: 'Linear Algebra', faculty: 'Mrs. Anjali Mehta', room: 'C4' },
        { subject: 'Calculus', faculty: 'Mrs. Anjali Mehta', room: 'C3' },
      ],
    },
    {
      time: '11:00 - 12:00',
      classes: [
        { subject: 'Quantum Physics', faculty: 'Dr. Rohan Joshi', room: 'Lab 1' },
        { subject: 'Classical Mechanics', faculty: 'Dr. Rohan Joshi', room: 'Lab 2' },
        { subject: 'Quantum Physics', faculty: 'Dr. Rohan Joshi', room: 'Lab 1' },
        { subject: 'Classical Mechanics', faculty: 'Dr. Rohan Joshi', room: 'Lab 2' },
        { subject: 'Quantum Physics', faculty: 'Dr. Rohan Joshi', room: 'Lab 1' },
      ],
    },
    {
      time: '12:00 - 1:00',
      classes: [
        { subject: 'Lunch Break', faculty: '', room: '' },
        { subject: 'Lunch Break', faculty: '', room: '' },
        { subject: 'Lunch Break', faculty: '', room: '' },
        { subject: 'Lunch Break', faculty: '', room: '' },
        { subject: 'Lunch Break', faculty: '', room: '' },
      ],
    },
    {
      time: '1:00 - 2:00',
      classes: [
        { subject: 'Organic Chemistry', faculty: 'Ms. Sneha Reddy', room: 'Lab 3' },
        { subject: 'Inorganic Chemistry', faculty: 'Ms. Sneha Reddy', room: 'Lab 4' },
        { subject: 'Organic Chemistry', faculty: 'Ms. Sneha Reddy', room: 'Lab 3' },
        { subject: 'Inorganic Chemistry', faculty: 'Ms. Sneha Reddy', room: 'Lab 4' },
        { subject: 'Organic Chemistry', faculty: 'Ms. Sneha Reddy', room: 'Lab 3' },
      ],
    },
     {
      time: '2:00 - 3:00',
      classes: [
        { subject: 'Computer Networks', faculty: 'Mr. Arjun Gupta', room: 'C2' },
        { subject: 'Database Systems', faculty: 'Mr. Arjun Gupta', room: 'C1' },
        { subject: 'Computer Networks', faculty: 'Mr. Arjun Gupta', room: 'C2' },
        { subject: 'Database Systems', faculty: 'Mr. Arjun Gupta', room: 'C1' },
        { subject: 'Computer Networks', faculty: 'Mr. Arjun Gupta', room: 'C2' },
      ],
    },
  ],
};

export function SampleTimetable() {
  return (
    <div className="overflow-x-auto rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            {timetableData.headers.map((header) => (
              <TableHead key={header} className="whitespace-nowrap">{header}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {timetableData.rows.map((row) => (
            <TableRow key={row.time}>
              <TableCell className="font-medium whitespace-nowrap">{row.time}</TableCell>
              {row.classes.map((c, index) => (
                <TableCell key={index}>
                    {c.subject === 'Lunch Break' ? (
                        <div className="flex h-full items-center justify-center">
                            <span className="text-sm text-muted-foreground">{c.subject}</span>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-1">
                            <Badge variant="secondary" className="w-fit">{c.subject}</Badge>
                            <span className="text-xs text-muted-foreground">{c.faculty}</span>
                            <span className="text-xs font-semibold">{c.room}</span>
                        </div>
                    )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
