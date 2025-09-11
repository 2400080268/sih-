'use client';

import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import type { CareerRoadmap, RoadmapItem } from '@/services/career';

type Roadmap = RoadmapItem;

type CareerPath = keyof CareerRoadmap;

type CareerRoadmapClientProps = {
  careerRoadmaps: CareerRoadmap;
};

export function CareerRoadmapClient({ careerRoadmaps }: CareerRoadmapClientProps) {
  const [selectedCareer, setSelectedCareer] = useState<CareerPath>('Software Engineer');
  const [roadmap, setRoadmap] = useState<Roadmap[]>(careerRoadmaps[selectedCareer]);

  const handleCareerChange = (value: string) => {
    const career = value as CareerPath;
    setSelectedCareer(career);
    setRoadmap(careerRoadmaps[career]);
  };

  const handleCheckChange = (id: string) => {
    setRoadmap((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };
  
  const completedCount = roadmap.filter(item => item.completed).length;
  const progressPercentage = roadmap.length > 0 ? (completedCount / roadmap.length) * 100 : 0;

  return (
    <div className="space-y-6">
      <Select onValueChange={handleCareerChange} defaultValue={selectedCareer}>
        <SelectTrigger className="w-full md:w-[300px]">
          <SelectValue placeholder="Select a career path" />
        </SelectTrigger>
        <SelectContent>
          {Object.keys(careerRoadmaps).map((career) => (
            <SelectItem key={career} value={career}>
              {career}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between items-center">
            <span>{selectedCareer} Path</span>
            <span className="text-sm font-medium text-muted-foreground">{completedCount} / {roadmap.length} steps</span>
          </CardTitle>
          <Progress value={progressPercentage} className="w-full mt-2" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {roadmap.map((item) => (
              <div
                key={item.id}
                className="flex items-center space-x-3 rounded-md border p-4 transition-colors data-[state=checked]:bg-secondary"
                data-state={item.completed ? 'checked' : 'unchecked'}
              >
                <Checkbox
                  id={item.id}
                  checked={item.completed}
                  onCheckedChange={() => handleCheckChange(item.id)}
                />
                <Label
                  htmlFor={item.id}
                  className={`flex-grow text-sm font-medium ${
                    item.completed ? 'text-muted-foreground line-through' : ''
                  }`}
                >
                  {item.text}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
