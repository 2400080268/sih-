import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getHowToGuides } from "@/services/guides";

export default async function HowToPage() {
  const howToGuides = await getHowToGuides();
  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">How-To Guides</h1>
        <p className="text-muted-foreground">
          Simple, step-by-step guides for common college processes.
        </p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {howToGuides.map((guide) => (
          <AccordionItem key={guide.id} value={guide.id}>
            <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">
              {guide.title}
            </AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground whitespace-pre-line">
              {guide.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
