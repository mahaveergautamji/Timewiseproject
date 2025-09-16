
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Configure your application settings here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
