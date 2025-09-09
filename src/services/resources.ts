'use server';

export type Resource = {
  id: number;
  title: string;
  type: string;
  uploader: string;
  upvotes: number;
  downvotes: number;
  subject: string;
};

export async function getResources(): Promise<Resource[]> {
  return [
    { id: 1, title: 'Comprehensive Notes on Linked Lists', type: 'PDF', uploader: 'Rohan Verma', upvotes: 128, downvotes: 5, subject: 'CS201' },
    { id: 2, title: 'Previous Year Question Papers - MATH201', type: 'PDF', uploader: 'Priya Singh', upvotes: 256, downvotes: 3, subject: 'MATH201' },
    { id: 3, title: 'K-Maps Simplified Guide', type: 'PDF', uploader: 'Amit Patel', upvotes: 98, downvotes: 1, subject: 'EE205' },
    { id: 4, title: 'Laws of Thermodynamics Explained', type: 'VIDEO', uploader: 'Sneha Reddy', upvotes: 150, downvotes: 8, subject: 'ME201' },
  ];
}
