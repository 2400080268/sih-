'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, Download, File, Loader2, Upload } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { Resource } from '@/services/resources';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { uploadDocumentForAITutor } from '@/ai/flows/upload-document-for-ai-tutor';
import { useToast } from '@/hooks/use-toast';

type ResourcesClientProps = {
  initialResources: Resource[];
};

export function ResourcesClient({ initialResources }: ResourcesClientProps) {
  const [resources, setResources] = useState(initialResources);
  const [isUploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [isUploading, setUploading] = useState(false);
  const [fileToUpload, setFileToUpload] = useState<File | null>(null);
  const { toast } = useToast();

  const handleVote = (id: number, type: 'upvote' | 'downvote') => {
    setResources((prev) =>
      prev.map((resource) => {
        if (resource.id === id) {
          if (type === 'upvote') return { ...resource, upvotes: resource.upvotes + 1 };
          return { ...resource, downvotes: resource.downvotes + 1 };
        }
        return resource;
      })
    );
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFileToUpload(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!fileToUpload) {
      toast({ variant: 'destructive', title: 'No file selected', description: 'Please select a file to upload.' });
      return;
    }
    
    setUploading(true);
    
    try {
      const reader = new FileReader();
      reader.readAsDataURL(fileToUpload);
      reader.onload = async () => {
        const documentDataUri = reader.result as string;
        const result = await uploadDocumentForAITutor({
          documentDataUri,
          documentName: fileToUpload.name,
        });

        if (result.success) {
          toast({ title: 'Upload Successful', description: result.message });
          setUploadDialogOpen(false);
        } else {
          toast({ variant: 'destructive', title: 'Upload Failed', description: result.message });
        }
      };
      reader.onerror = (error) => {
        throw new Error("Failed to read file.");
      }
    } catch (error) {
      toast({ variant: 'destructive', title: 'Upload Error', description: error instanceof Error ? error.message : "An unknown error occurred." });
    } finally {
      setUploading(false);
      setFileToUpload(null);
    }
  };

  return (
    <>
      <div className="flex justify-end">
        <Button onClick={() => setUploadDialogOpen(true)}>
          <Upload className="mr-2 h-4 w-4" />
          Upload Resource
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {resources.map((resource) => (
          <Card key={resource.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-start gap-2">
                <File className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                <span>{resource.title}</span>
              </CardTitle>
              <CardDescription>
                Uploaded by {resource.uploader}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <Badge variant="secondary">{resource.subject}</Badge>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleVote(resource.id, 'upvote')}>
                  <ArrowUp className="h-4 w-4" />
                </Button>
                <span className="font-semibold">{resource.upvotes - resource.downvotes}</span>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleVote(resource.id, 'downvote')}>
                  <ArrowDown className="h-4 w-4" />
                </Button>
              </div>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Dialog open={isUploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload a New Resource</DialogTitle>
            <DialogDescription>
              Share a document with the community. It will be available for others to download and will be used by the AI Tutor.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="resource-file">Select PDF Document</Label>
              <Input id="resource-file" type="file" accept=".pdf" onChange={handleFileChange} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUploadDialogOpen(false)} disabled={isUploading}>
              Cancel
            </Button>
            <Button onClick={handleUpload} disabled={isUploading || !fileToUpload}>
              {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
              Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
