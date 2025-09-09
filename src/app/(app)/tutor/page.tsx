
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';

export default function AITutorPage() {
  return (
    <div className="flex h-full items-center justify-center">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
          <CardTitle>Redirect to AI Tutor</CardTitle>
          <CardDescription>
            You are being redirected to Google's NotebookLM, a powerful tool for research and writing.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-6 text-sm text-muted-foreground">
            Click the button below to proceed to the AI Tutor. It will open in a new browser tab, so you can easily return to Campus Compass.
          </p>
          <Button asChild size="lg">
            <a href="https://notebooklm.google.com/" target="_blank" rel="noopener noreferrer">
              Go to AI Tutor <ExternalLink className="ml-2" />
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
