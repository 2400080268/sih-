
'use client';

import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { Guide } from '@/services/guides';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { createTicket } from '@/services/tickets';

export function HelpAndSupportClient({ guides }: { guides: Guide[] }) {
  const { toast } = useToast();
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [issueDescription, setIssueDescription] = useState('');
  const [isSubmitting, setSubmitting] = useState(false);

  const handleTicketSubmit = async () => {
    if (!issueDescription.trim()) {
      toast({
        variant: 'destructive',
        title: 'Issue description is empty',
        description: 'Please describe your issue before submitting.',
      });
      return;
    }
    
    setSubmitting(true);
    try {
      await createTicket(issueDescription);
      toast({
        title: 'Ticket Raised Successfully!',
        description: 'A senior will get in touch with you shortly to schedule a meeting.',
      });
      setIssueDescription('');
      setDialogOpen(false);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Failed to raise ticket',
        description: 'Something went wrong. Please try again.',
      });
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {guides.map((guide) => (
              <AccordionItem value={guide.id} key={guide.id}>
                <AccordionTrigger>{guide.title}</AccordionTrigger>
                <AccordionContent className="whitespace-pre-line text-muted-foreground">
                  {guide.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card className="text-center">
        <CardHeader>
          <CardTitle>Still have questions?</CardTitle>
          <CardDescription>
            If you can't find an answer in the FAQs, raise a ticket to connect with a senior student for one-on-one help.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>Get Help from a Senior</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Describe Your Issue</DialogTitle>
                <DialogDescription>
                  Describe your issue below. A senior student will review it and schedule a meeting with you.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid w-full gap-1.5">
                  <Label htmlFor="issue-description">Your Issue</Label>
                  <Textarea
                    id="issue-description"
                    placeholder="Please provide details about your issue..."
                    value={issueDescription}
                    onChange={(e) => setIssueDescription(e.target.value)}
                    rows={5}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={isSubmitting}>Cancel</Button>
                <Button onClick={handleTicketSubmit} disabled={isSubmitting || !issueDescription.trim()}>
                  {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  );
}
