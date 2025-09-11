import { getHowToGuides } from "@/services/guides";
import { HelpAndSupportClient } from "./help-support-client";

export default async function HelpAndSupportPage() {
  const howToGuides = await getHowToGuides();
  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Non-academic Challenges</h1>
        <p className="text-muted-foreground">
          Find answers to common challenges or raise a ticket to connect with a senior for guidance.
        </p>
      </div>

      <HelpAndSupportClient guides={howToGuides} />
    </div>
  );
}
