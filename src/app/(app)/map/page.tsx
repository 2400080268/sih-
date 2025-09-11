
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default async function MapPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">College Map</h1>
        <p className="text-muted-foreground">
          Find your way around the campus.
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
            <div className="aspect-video w-full relative">
                 <Image 
                    src="https://picsum.photos/seed/campusmap/1600/900"
                    alt="Campus map"
                    fill
                    className="object-cover rounded-lg"
                    data-ai-hint="campus map"
                 />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
