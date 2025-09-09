import { ResourcesClient } from "./resources-client";
import { getResources } from "@/services/resources";

export default async function ResourcesPage() {
  const resources = await getResources();
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Resource Library</h1>
        <p className="text-muted-foreground">
          Find, share, and rate study materials uploaded by your peers.
        </p>
      </div>
      <ResourcesClient initialResources={resources} />
    </div>
  );
}
