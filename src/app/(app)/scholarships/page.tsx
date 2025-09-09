import { ScholarshipsList } from './scholarships-list';
import { getScholarships } from '@/services/scholarships';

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
      <ScholarshipsList allScholarships={allScholarships} />
    </div>
  );
}
