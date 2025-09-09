import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDeadlines, getSubjects } from "@/services/dashboard";
import { ListTodo, BookOpenCheck, CalendarClock } from "lucide-react";
import { format } from 'date-fns';

export default async function DashboardPage() {
  const deadlines = await getDeadlines();
  const subjects = await getSubjects();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Welcome back, Ananya!</h1>
        <p className="text-muted-foreground">Here's your personalized dashboard for today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Deadlines</CardTitle>
            <CalendarClock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {deadlines.map((item) => (
                <div key={item.id} className="flex items-start justify-between">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{format(new Date(item.due), 'MMM dd')}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Subjects</CardTitle>
            <BookOpenCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
                {subjects.map((item) => (
                    <div key={item.id} className="flex items-center justify-between rounded-md bg-secondary p-3">
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-xs font-mono text-muted-foreground">{item.code}</p>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">To-Do List</CardTitle>
            <ListTodo className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Feature coming soon. Track your academic and personal tasks here.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
