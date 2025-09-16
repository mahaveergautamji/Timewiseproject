
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function ClassroomsPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Classrooms</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Manage your classrooms and their availability here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
