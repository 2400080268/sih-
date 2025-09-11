
'use server';

import fs from 'fs/promises';
import path from 'path';
import type { User } from './users';

// Define the path to the db.json file
const dbPath = path.join(process.cwd(), 'db.json');

export type Session = {
  sessionId: string;
  userId: number;
  expires: Date;
};

type Db = {
  users: User[];
  sessions: Session[];
};

// Initial data structure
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

// Ensures the db.json file exists and is initialized if empty
async function initializeDb(): Promise<void> {
  try {
    await fs.access(dbPath);
  } catch (error) {
    // If the file doesn't exist, create it with initial data
    await fs.writeFile(dbPath, JSON.stringify(initialData, null, 2), 'utf-8');
  }
}

// Reads the entire database from db.json
export async function readDb(): Promise<Db> {
  await initializeDb();
  try {
    const fileContent = await fs.readFile(dbPath, 'utf-8');
    if (!fileContent) {
      await fs.writeFile(dbPath, JSON.stringify(initialData, null, 2), 'utf-8');
      return initialData;
    }
    return JSON.parse(fileContent) as Db;
  } catch (error) {
    console.error('Error reading from db.json, returning initial data', error);
    return initialData;
  }
}

// Writes the entire database to db.json
export async function writeDb(data: Db): Promise<void> {
  await initializeDb();
  try {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing to db.json', error);
  }
}
