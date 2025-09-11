import { ScholarshipsList } from './scholarships-list';
import { getScholarships } from '@/services/scholarships';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default async function ScholarshipsPage() {
  const allScholarships = await getScholarships();
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Scholarships</h1>
        <p className="text-muted-foreground">
          Find and apply for scholarships relevant to your profile.
        </p>
      </div>

      <Card className="bg-secondary">
          <CardHeader>
              <CardTitle>Explore More on Buddy4Study</CardTitle>
              <CardDescription>
                  For a comprehensive list of scholarships, visit our partner Buddy4Study, India's largest scholarship platform.
              </CardDescription>
          </CardHeader>
          <CardContent>
              <Button asChild>
                  <a href="https://www.buddy4study.com/scholarships" target="_blank" rel="noopener noreferrer">
                      Visit Buddy4Study <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
              </Button>
          </CardContent>
      </Card>

      <ScholarshipsList allScholarships={allScholarships} />
    </div>
  );
}
