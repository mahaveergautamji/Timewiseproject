
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function TimetablesPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Timetables</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Manage and view your timetables here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
