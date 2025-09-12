
'use server';

import { z } from 'zod';
import { createSession, getSession } from './session';
import { readDb, writeDb } from './db';

export type User = {
    id: number;
    name: string;
    initials: string;
    avatarUrl: string;
    // Profile details
    userId?: string;
    email?: string;
    branch?: string;
    year?: string;
    enrollmentYear?: number;
    dob?: string;
    university?: string;
    // In a real application, NEVER do this. Always hash and salt passwords.
    password?: string; 
};

const availableUniversities = [
    'Koneru Lakshmaiah Education Foundation (KLU)',
]

export async function getAvailableUniversities(): Promise<string[]> {
    return availableUniversities;
}

export async function validateUserCredentials(credential: string, password_provided: string): Promise<User | null> {
    const db = await readDb();
    const lowerCaseCredential = credential.toLowerCase();
    const user = db.users.find(u => 
        (u.email?.toLowerCase() === lowerCaseCredential || u.userId?.toLowerCase() === lowerCaseCredential) 
        && u.password === password_provided
    );
    if (user) {
        await createSession(user.id);
        return user;
    }
    return null;
}


export async function getUserById(id: number): Promise<User | undefined> {
    const db = await readDb();
    return db.users.find(user => user.id === id);
}

export async function getMainUserProfile(): Promise<User | undefined> {
    const session = await getSession();
    if (!session?.userId) {
        return undefined;
    }
    const user = await getUserById(session.userId);
    return user;
}

export async function getAllUsers(): Promise<User[]> {
    const db = await readDb();
    return db.users;
}

export async function updateUser(id: number, data: Partial<User>): Promise<User> {
    const db = await readDb();
    const userIndex = db.users.findIndex(u => u.id === id);
    if (userIndex === -1) {
        throw new Error('User not found');
    }
    
    const updatedUser = { ...db.users[userIndex], ...data };
    db.users[userIndex] = updatedUser;
    
    await writeDb(db);
    
    console.log("Updated user:", updatedUser);
    return updatedUser;
}

const CreateUserSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  university: z.string(),
  userId: z.string(),
  dob: z.string(),
  branch: z.string(),
  year: z.string(),
  enrollmentYear: z.number(),
  password: z.string(),
});

type CreateUserInput = z.infer<typeof CreateUserSchema>;

export async function createUser(data: CreateUserInput): Promise<User | null> {
  const validatedData = CreateUserSchema.parse(data);

  const db = await readDb();

  if (db.users.some(user => user.email === validatedData.email || user.userId === validatedData.userId)) {
    return null;
  }

  const newId = db.users.length > 0 ? Math.max(...db.users.map(u => u.id)) + 1 : 1;
  const initials = validatedData.name.split(' ').map(n => n[0]).join('').toUpperCase();
  
  const newUser: User = {
    id: newId,
    name: validatedData.name,
    email: validatedData.email,
    university: validatedData.university,
    userId: validatedData.userId,
    dob: validatedData.dob,
    password: validatedData.password,
    initials: initials,
    avatarUrl: `https://picsum.photos/seed/${newId}/100`,
    branch: validatedData.branch,
    year: validatedData.year,
    enrollmentYear: validatedData.enrollmentYear,
  };

  db.users.push(newUser);
  await writeDb(db);

  console.log("New user created and stored:", newUser);

  return newUser;
}
