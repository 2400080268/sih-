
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

// A simple lock mechanism to prevent race conditions during writes
let isWriting = false;
let writeQueue: (() => void)[] = [];

// In-memory cache of the database to avoid frequent file reads
let dbCache: Db | null = null;

async function initializeDb(): Promise<Db> {
  try {
    // Try to read the file. If it doesn't exist, access will throw.
    const fileContent = await fs.readFile(dbPath, 'utf-8');
    if (fileContent.trim() === '') {
        // If file is empty, it's corrupted, so re-initialize.
        throw new Error("DB file is empty.");
    }
    dbCache = JSON.parse(fileContent);
    return dbCache!;
  } catch (error) {
    // If the file doesn't exist or is corrupt, create it with initial data.
    console.warn('DB not found or corrupted, initializing with default data.', error);
    await fs.writeFile(dbPath, JSON.stringify(initialData, null, 2), 'utf-8');
    dbCache = JSON.parse(JSON.stringify(initialData));
    return dbCache!;
  }
}

export async function readDb(): Promise<Db> {
  if (dbCache) {
    return dbCache;
  }
  return await initializeDb();
}

export async function writeDb(data: Db): Promise<void> {
  dbCache = data; // Update in-memory cache immediately
  return new Promise((resolve, reject) => {
    const doWrite = async () => {
      isWriting = true;
      try {
        await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf-8');
        resolve();
      } catch (error) {
        console.error('Error writing to db.json', error);
        reject(error);
      } finally {
        isWriting = false;
        if (writeQueue.length > 0) {
          const nextWrite = writeQueue.shift();
          if (nextWrite) nextWrite();
        }
      }
    };

    if (isWriting) {
      writeQueue.push(() => doWrite().catch(reject));
    } else {
      doWrite().catch(reject);
    }
  });
}
