
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { FacultyList } from '@/components/dashboard/faculty-list';

export default function FacultyPage() {
  return (
    <div className="p-4 md:p-8">
       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Faculty</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-6 text-muted-foreground">Manage your faculty members and their schedules here.</p>
          <FacultyList />
        </CardContent>
      </Card>
    </div>
  );
}
