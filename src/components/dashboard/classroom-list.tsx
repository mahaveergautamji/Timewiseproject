
'use client';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Tv, Projector, User, Video, Wifi } from 'lucide-react';

const classroomData = [
  {
    name: 'C1 - Turing Hall',
    capacity: 60,
    imageId: 'classroom-1',
    amenities: ['Projector', 'Whiteboard'],
  },
  {
    name: 'C2 - Babbage Hall',
    capacity: 50,
    imageId: 'classroom-2',
    amenities: ['Projector', 'Smart TV', 'Video Conferencing'],
  },
  {
    name: 'Lab 1 - Innovation Lab',
    capacity: 40,
    imageId: 'classroom-3',
    amenities: ['Computers', 'Projector', 'High-Speed Wi-Fi'],
  },
    {
    name: 'C3 - Ramanujan Hall',
    capacity: 70,
    imageId: 'classroom-4',
    amenities: ['Projector', 'Whiteboard', 'Sound System'],
  },
  {
    name: 'Lab 2 - Physics Lab',
    capacity: 45,
    imageId: 'classroom-5',
    amenities: ['Lab Equipment', 'Projector', 'Safety Gear'],
  },
  {
    name: 'C4 - Aryabhatta Hall',
    capacity: 65,
    imageId: 'classroom-6',
    amenities: ['Smart TV', 'Whiteboard', 'Wi-Fi'],
  },
];

const amenityIcons: { [key: string]: React.ReactNode } = {
  'Projector': <Projector className="h-4 w-4" />,
  'Smart TV': <Tv className="h-4 w-4" />,
  'Video Conferencing': <Video className="h-4 w-4" />,
  'High-Speed Wi-Fi': <Wifi className="h-4 w-4" />,
};

export function ClassroomList() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {classroomData.map((classroom) => {
        const image = PlaceHolderImages.find((img) => img.id === classroom.imageId);
        return (
          <Card key={classroom.name}>
             <CardContent className="p-0">
                <div className="relative">
                    <Image
                        src={image?.imageUrl || ''}
                        alt={classroom.name}
                        width={400}
                        height={250}
                        className="rounded-t-lg object-cover"
                        data-ai-hint={image?.imageHint}
                    />
                    <Badge className="absolute right-2 top-2" variant="secondary">{`Capacity: ${classroom.capacity}`}</Badge>
                </div>
                <div className='p-6 pt-4'>
                    <div className="flex items-center justify-between">
                        <h3 className="font-headline text-lg font-semibold">{classroom.name}</h3>
                        <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {classroom.amenities.map(amenity => (
                             <Badge key={amenity} variant="outline" className="flex items-center gap-1.5">
                                {amenityIcons[amenity] || null}
                                <span>{amenity}</span>
                             </Badge>
                        ))}
                    </div>
                </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

