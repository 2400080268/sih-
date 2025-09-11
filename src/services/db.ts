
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

// A simple lock mechanism to prevent race conditions
let isWriting = false;
let writeQueue: (() => void)[] = [];

async function initializeDb(): Promise<void> {
  try {
    await fs.access(dbPath);
  } catch (error) {
    await fs.writeFile(dbPath, JSON.stringify(initialData, null, 2), 'utf-8');
  }
}

export async function readDb(): Promise<Db> {
  await initializeDb();
  try {
    const fileContent = await fs.readFile(dbPath, 'utf-8');
    if (!fileContent.trim()) {
      // If the file is empty, it's safer to return initialData and not overwrite.
      return JSON.parse(JSON.stringify(initialData));
    }
    return JSON.parse(fileContent) as Db;
  } catch (error) {
    console.error('Error reading or parsing db.json, returning initial data.', error);
    // In case of a read/parse error, return a copy of initial data to avoid mutation.
    return JSON.parse(JSON.stringify(initialData));
  }
}

export async function writeDb(data: Db): Promise<void> {
  return new Promise((resolve) => {
    const doWrite = async () => {
      isWriting = true;
      try {
        await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf-8');
      } catch (error) {
        console.error('Error writing to db.json', error);
      } finally {
        isWriting = false;
        resolve();
        if (writeQueue.length > 0) {
          const nextWrite = writeQueue.shift();
          if (nextWrite) nextWrite();
        }
      }
    };

    if (isWriting) {
      writeQueue.push(doWrite);
    } else {
      doWrite();
    }
  });
}
