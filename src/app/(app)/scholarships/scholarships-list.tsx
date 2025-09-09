'use client';

import { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { ExternalLink, Search, Calendar } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { scholarships } from '@/lib/data';

type Scholarship = (typeof scholarships)[0];

export function ScholarshipsList({ allScholarships }: { allScholarships: Scholarship[] }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredScholarships = useMemo(() => {
    if (!searchTerm) return allScholarships;
    return allScholarships.filter((s) =>
      s.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allScholarships]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for scholarships..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredScholarships.map((scholarship) => (
          <Card key={scholarship.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{scholarship.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                <span>Deadline: {format(new Date(scholarship.deadline), 'MMMM dd, yyyy')}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full" variant="secondary">
                <a href={scholarship.link} target="_blank" rel="noopener noreferrer">
                  Apply Now
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      {filteredScholarships.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
              <p className="font-semibold">No scholarships found</p>
              <p>Try adjusting your search term.</p>
          </div>
      )}
    </div>
  );
}
