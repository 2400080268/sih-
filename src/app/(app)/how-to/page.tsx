
import { getHowToGuides } from "@/services/guides";
import { getTicketsForCurrentUser } from "@/services/tickets";
import { HelpAndSupportClient } from "./help-support-client";

export default async function HelpAndSupportPage() {
  const howToGuides = await getHowToGuides();
  const userTickets = await getTicketsForCurrentUser();

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Help & Support</h1>
        <p className="text-muted-foreground">
          Find answers to common questions or raise a ticket to connect with a senior for guidance.
        </p>
      </div>

      <HelpAndSupportClient guides={howToGuides} initialTickets={userTickets} />
    </div>
  );
}

