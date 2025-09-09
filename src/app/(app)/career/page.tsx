import { CareerRoadmapClient } from "./career-roadmap-client";
import { getCareerRoadmaps } from "@/services/career";

export default async function CareerPage() {
  const roadmaps = await getCareerRoadmaps();
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Career Roadmap</h1>
        <p className="text-muted-foreground">
          Choose a career goal and get a clear path to achieve it.
        </p>
      </div>
      <CareerRoadmapClient careerRoadmaps={roadmaps} />
    </div>
  );
}
