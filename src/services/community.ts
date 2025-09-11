
'use server';

import type { User } from './users';
import { getUserById } from './users';

export type Announcement = {
  id: number;
  title: string;
  content: string;
  author: User;
  timestamp: string;
};

const announcements: (Omit<Announcement, 'author'> & { authorId: number })[] = [
  {
    id: 1,
    title: 'Mid-Term Exam Schedule Update',
    content:
      'The mid-term examination schedule has been updated. Please check the notice board in the examination cell for the revised dates. All students are requested to take note of the changes.',
    authorId: 1,
    timestamp: '2024-10-28T10:00:00Z',
  },
  {
    id: 2,
    title: 'Annual Tech Fest "Innovate 2024"',
    content:
      'Get ready for the biggest tech event of the year! "Innovate 2024" is scheduled for November 15-17. Event registrations are now open on the college website. Don\'t miss out on exciting workshops, hackathons, and guest lectures.',
    authorId: 2,
    timestamp: '2024-10-27T15:30:00Z',
  },
  {
    id: 3,
    title: 'Library Closure for Maintenance',
    content:
      'The central library will be closed for annual maintenance from November 1st to November 3rd. Please return all issued books by October 31st to avoid fines. The e-library will remain accessible.',
    authorId: 1,
    timestamp: '2024-10-26T09:00:00Z',
  },
];

export async function getAnnouncements(): Promise<Announcement[]> {
    const populatedAnnouncements = await Promise.all(
        announcements.map(async (announcement) => {
            const author = await getUserById(announcement.authorId);
            if (!author) {
                throw new Error(`Author with id ${announcement.authorId} not found`);
            }
            const { authorId, ...rest } = announcement;
            return {
                ...rest,
                author,
            };
        })
    );
    return populatedAnnouncements;
}
