
'use server';

import { readDb, writeDb } from './db';
import { getSession } from './session';

export type Ticket = {
  id: number;
  userId: number;
  description: string;
  status: 'open' | 'in-progress' | 'closed';
  createdAt: string;
};

export async function createTicket(description: string): Promise<Ticket> {
  const session = await getSession();
  if (!session?.userId) {
    throw new Error('You must be logged in to create a ticket.');
  }

  const db = await readDb();

  const newTicket: Ticket = {
    id: db.tickets.length > 0 ? Math.max(...db.tickets.map(t => t.id)) + 1 : 1,
    userId: session.userId,
    description,
    status: 'open',
    createdAt: new Date().toISOString(),
  };

  db.tickets.push(newTicket);
  await writeDb(db);

  console.log('New ticket created:', newTicket);
  return newTicket;
}

export async function getTicketsForCurrentUser(): Promise<Ticket[]> {
    const session = await getSession();
    if (!session?.userId) {
        return [];
    }

    const db = await readDb();
    const userTickets = db.tickets.filter(ticket => ticket.userId === session.userId);
    
    // Return sorted by most recent
    return userTickets.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
