
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { ClassroomList } from '@/components/dashboard/classroom-list';

export default function ClassroomsPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Classrooms</CardTitle>
          <CardDescription>Manage your classrooms and their availability here.</CardDescription>
        </CardHeader>
        <CardContent>
          <ClassroomList />
        </CardContent>
      </Card>
    </div>
  );
}
