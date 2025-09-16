
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { SampleTimetable } from '@/components/dashboard/sample-timetable';

export default function TimetablesPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Timetables</CardTitle>
          <CardDescription>
            Here is a sample timetable for the Computer Science department. You can generate more options on the dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SampleTimetable />
        </CardContent>
      </Card>
    </div>
  );
}
