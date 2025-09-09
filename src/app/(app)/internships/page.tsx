import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getInternships } from "@/services/internships";
import { ExternalLink, Building2 } from "lucide-react";

export default async function InternshipsPage() {
  const internships = await getInternships();
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Internship Board</h1>
        <p className="text-muted-foreground">
          Discover internship opportunities from top companies.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {internships.map((internship) => (
          <Card key={internship.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{internship.title}</CardTitle>
              <CardDescription className="flex items-center pt-1">
                <Building2 className="mr-2 h-4 w-4" />
                {internship.company}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              {/* Future content like stiped, location can go here */}
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <a href={internship.link} target="_blank" rel="noopener noreferrer">
                  View & Apply
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
