import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAnnouncements } from "@/services/community";
import { formatDistanceToNow } from "date-fns";
import { ExternalLink } from "lucide-react";

export default async function CommunityPage() {
  const announcements = await getAnnouncements();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Community Hub</h1>
        <p className="text-muted-foreground">
          Connect with peers and stay updated with official announcements.
        </p>
      </div>

      <div className="space-y-6 max-w-4xl mx-auto w-full">

        <Card className="bg-secondary">
            <CardHeader>
                <CardTitle>Join the Student WhatsApp Group</CardTitle>
                <CardDescription>
                    All resources and updates are now shared in the official student WhatsApp group, supervised by seniors. Click below to join and stay informed.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <a href="https://chat.whatsapp.com/KXTp7YK6d8MLC9LTlOxC1h" target="_blank" rel="noopener noreferrer">
                        Join Now <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                </Button>
            </CardContent>
        </Card>

        <h2 className="text-xl font-semibold tracking-tight border-b pb-2">Announcements</h2>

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
