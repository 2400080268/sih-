
'use server';

import fs from 'fs/promises';
import path from 'path';
import type { User } from './users';

const dbPath = path.join(process.cwd(), 'db.json');

export type Session = {
  sessionId: string;
  userId: number;
  expires: string; // Store expires as ISO string
};

type Db = {
  users: User[];
  sessions: Session[];
};

const initialData: Db = {
  users: [
    {
        id: 1,
        name: 'Admin Office',
        initials: 'AO',
        avatarUrl: 'https://picsum.photos/seed/admin/100',
    },
    {
        id: 2,
        name: 'Cultural Committee',
        initials: 'CC',
        avatarUrl: 'https://picsum.photos/seed/culture/100',
    },
    {
        id: 3,
        name: 'Ananya Sharma',
        initials: 'AS',
        avatarUrl: 'https://picsum.photos/seed/ananya/100',
        userId: 'ananya_sharma',
        email: 'ananya.sharma@klu.ac.in',
        branch: 'Computer Science & Engineering',
        year: '3rd Year',
        enrollmentYear: 2021,
        dob: '2003-05-15T00:00:00.000Z',
        university: 'Koneru Lakshmaiah Education Foundation (KLU)',
        password: 'password123',
    }
  ],
  sessions: []
};

async function initializeDb(): Promise<void> {
  try {
    await fs.access(dbPath);
  } catch (error) {
    // If the file doesn't exist, create it with initial data.
    await fs.writeFile(dbPath, JSON.stringify(initialData, null, 2), 'utf-8');
  }
}

export async function readDb(): Promise<Db> {
  await initializeDb();
  try {
    const fileContent = await fs.readFile(dbPath, 'utf-8');
    // If file is empty, it's a corrupted state. Re-initialize and read again.
    if (!fileContent.trim()) {
      await fs.writeFile(dbPath, JSON.stringify(initialData, null, 2), 'utf-8');
      const reinitializedContent = await fs.readFile(dbPath, 'utf-8');
      return JSON.parse(reinitializedContent) as Db;
    }
    return JSON.parse(fileContent) as Db;
  } catch (error) {
    // If parsing fails or any other read error, re-initialize and return initial data
    console.error('Error reading or parsing db.json, re-initializing.', error);
    await fs.writeFile(dbPath, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }
}

export async function writeDb(data: Db): Promise<void> {
  await initializeDb();
  try {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing to db.json', error);
  }
}
