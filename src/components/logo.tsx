import { CalendarCheck } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <CalendarCheck className="h-7 w-7 text-primary" />
      <h1 className="font-headline text-xl font-bold text-primary">TimeWise</h1>
    </div>
  );
}
