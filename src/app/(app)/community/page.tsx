
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAnnouncements } from "@/services/community";
import { formatDistanceToNow } from "date-fns";

export default async function CommunityPage() {
  const announcements = await getAnnouncements();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Community Feed</h1>
        <p className="text-muted-foreground">
          Important announcements and messages from the college administration.
        </p>
      </div>

      <div className="space-y-6 max-w-4xl mx-auto w-full">
        {announcements.map((announcement) => (
          <Card key={announcement.id}>
            <CardHeader>
              <CardTitle>{announcement.title}</CardTitle>
              <CardDescription className="flex items-center gap-2 pt-1">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={announcement.author.avatarUrl} data-ai-hint="person" />
                  <AvatarFallback>{announcement.author.initials}</AvatarFallback>
                </Avatar>
                <span>{announcement.author.name}</span>
                <span className="text-xs text-muted-foreground/80">
                  &bull; {formatDistanceToNow(new Date(announcement.timestamp), { addSuffix: true })}
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-line">
                {announcement.content}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
