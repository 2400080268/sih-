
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
import { createTicket, getTicketsForCurrentUser, type Ticket } from '@/services/tickets';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';

type HelpAndSupportClientProps = {
  guides: Guide[];
  initialTickets: Ticket[];
}

export function HelpAndSupportClient({ guides, initialTickets }: HelpAndSupportClientProps) {
  const { toast } = useToast();
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [issueDescription, setIssueDescription] = useState('');
  const [isSubmitting, setSubmitting] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);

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
      // Call server action to create ticket
      await createTicket(issueDescription);
      
      // Refresh ticket list
      const updatedTickets = await getTicketsForCurrentUser();
      setTickets(updatedTickets);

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

  const getStatusVariant = (status: Ticket['status']) => {
    switch (status) {
      case 'open':
        return 'default';
      case 'in-progress':
        return 'secondary';
      case 'closed':
        return 'outline';
      default:
        return 'default';
    }
  };

  return (
    <div className="space-y-8">
       {tickets.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Raised Tickets</CardTitle>
            <CardDescription>Here is the history of tickets you've submitted.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {tickets.map(ticket => (
              <div key={ticket.id} className="border-l-4 border-primary pl-4 py-2 rounded bg-secondary/50">
                <div className="flex justify-between items-start">
                  <p className="text-sm text-muted-foreground mb-2 flex-grow pr-4">{ticket.description}</p>
                  <Badge variant={getStatusVariant(ticket.status)} className="capitalize">{ticket.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground/80">
                  Raised on {format(new Date(ticket.createdAt), 'MMMM dd, yyyy')}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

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
