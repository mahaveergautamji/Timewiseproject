
'use client';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';

const facultyData = [
  {
    name: 'Dr. Priya Sharma',
    title: 'Principal',
    imageId: 'faculty-priya-sharma',
    department: 'Administration',
  },
  {
    name: 'Mr. Arjun Gupta',
    title: 'Head of Department',
    imageId: 'faculty-arjun-gupta',
    department: 'Computer Science',
  },
  {
    name: 'Mrs. Anjali Mehta',
    title: 'Head of Department',
    imageId: 'faculty-anjali-mehta',
    department: 'Mathematics',
  },
  {
    name: 'Dr. Rohan Joshi',
    title: 'Head of Department',
    imageId: 'faculty-rohan-joshi',
    department: 'Physics',
  },
  {
    name: 'Ms. Sneha Reddy',
    title: 'Head of Department',
    imageId: 'faculty-sneha-reddy',
    department: 'Chemistry',
  },
];

export function FacultyList() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {facultyData.map((faculty) => {
        const image = PlaceHolderImages.find((img) => img.id === faculty.imageId);
        return (
          <Card key={faculty.name}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                 <Badge variant="secondary">{faculty.department}</Badge>
                 <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                 </Button>
              </div>
              <div className="mt-4 flex flex-col items-center text-center">
                <Avatar className="h-24 w-24">
                  <AvatarImage
                    src={image?.imageUrl}
                    alt={faculty.name}
                    data-ai-hint={image?.imageHint}
                  />
                  <AvatarFallback>
                    {faculty.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
                <h3 className="mt-4 font-headline text-lg font-semibold">{faculty.name}</h3>
                <p className="text-sm text-muted-foreground">{faculty.title}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
