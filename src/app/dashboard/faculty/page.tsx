
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function FacultyPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Faculty</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Manage your faculty members and their schedules here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
