import { getDeadlines, getSubjects } from "@/services/dashboard";
import { DashboardClient } from "./dashboard-client";
import { getMainUserProfile } from "@/services/users";

export default async function DashboardPage() {
  const deadlines = await getDeadlines();
  const subjects = await getSubjects();
  const user = await getMainUserProfile();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Welcome back, {user?.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">Here's your personalized dashboard for today.</p>
      </div>

      <DashboardClient deadlines={deadlines} subjects={subjects} />
    </div>
  );
}
