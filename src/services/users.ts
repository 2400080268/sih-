

'use server';

import { z } from 'zod';

export type User = {
    id: number;
    name: string;
    initials: string;
    avatarUrl: string;
    // Profile details
    universityId?: string;
    email?: string;
    branch?: string;
    year?: string;
    enrollmentYear?: number;
    dob?: string;
    university?: string;
    // For simplicity in this example, we'll store passwords plaintext.
    // In a real application, NEVER do this. Always hash and salt passwords.
    password?: string; 
};

const availableUniversities = [
    'Koneru Lakshmaiah Education Foundation (KLU)',
]

// This acts as our "mini database" of users.
const users: User[] = [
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
        avatarUrl: 'https://picsum.photos/100',
        universityId: 'KLU2100031234',
        email: 'ananya.sharma@klu.ac.in',
        branch: 'Computer Science & Engineering',
        year: '3rd Year',
        enrollmentYear: 2021,
        dob: '2003-05-15',
        university: 'Koneru Lakshmaiah Education Foundation (KLU)',
        password: 'password123',
    }
];

// In-memory store for newly created users to persist across requests in a dev environment.
// This is a workaround for the stateless nature of server actions.
if (typeof global.globalUsers === 'undefined') {
  global.globalUsers = [...users];
}
const userStore: User[] = global.globalUsers;
// This is a global variable to store the currently logged in user.
// In a real app this would be a secure session or token.
if (typeof global.loggedInUserId === 'undefined') {
    global.loggedInUserId = 3; 
}


export async function getAvailableUniversities(): Promise<string[]> {
    return availableUniversities;
}

export async function validateUserCredentials(credential: string, password_provided: string): Promise<User | undefined> {
    const user = userStore.find(u => 
        (u.email === credential || u.universityId === credential) && u.password === password_provided
    );
    if (user) {
        global.loggedInUserId = user.id;
    }
    return user;
}


export async function getUserById(id: number): Promise<User | undefined> {
    return userStore.find(user => user.id === id);
}

export async function getMainUserProfile(): Promise<User | undefined> {
    return userStore.find(user => user.id === global.loggedInUserId);
}

export async function getAllUsers(): Promise<User[]> {
    return userStore;
}

export async function updateUser(id: number, data: Partial<User>): Promise<User> {
    const userIndex = userStore.findIndex(u => u.id === id);
    if (userIndex === -1) {
        throw new Error('User not found');
    }
    
    const updatedUser = { ...userStore[userIndex], ...data };
    userStore[userIndex] = updatedUser;
    
    // Find the original global user array and update it
    const globalUserIndex = (global.globalUsers as User[]).findIndex(u => u.id === id);
    if (globalUserIndex !== -1) {
        (global.globalUsers as User[])[globalUserIndex] = updatedUser;
    }
    
    console.log("Updated user:", updatedUser);
    console.log("Current user database:", userStore);
    
    return updatedUser;
}

const getUniversityShortName = (uni: string) => {
    const match = uni.match(/\(([^)]+)\)/);
    return match ? match[1] : '';
};

const CreateUserSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  university: z.string(),
  universityId: z.string(),
  dob: z.string(),
  branch: z.string(),
  year: z.string(),
  enrollmentYear: z.number(),
  password: z.string(),
});

type CreateUserInput = z.infer<typeof CreateUserSchema>;

export async function createUser(data: CreateUserInput): Promise<User> {
  // Validate input data
  const validatedData = CreateUserSchema.parse(data);
  
  const universityShortName = getUniversityShortName(validatedData.university);
  const fullUniversityId = `${universityShortName}${validatedData.universityId}`;

  // Check if user already exists
  if (userStore.some(user => user.email === validatedData.email || user.universityId === fullUniversityId)) {
    throw new Error('A user with this email or University ID already exists.');
  }

  const newId = userStore.length > 0 ? Math.max(...userStore.map(u => u.id)) + 1 : 1;
  const initials = validatedData.name.split(' ').map(n => n[0]).join('').toUpperCase();
  
  const newUser: User = {
    id: newId,
    name: validatedData.name,
    email: validatedData.email,
    university: validatedData.university,
    universityId: fullUniversityId,
    dob: validatedData.dob,
    password: validatedData.password, // Remember: In a real app, HASH this password!
    initials: initials,
    avatarUrl: `https://picsum.photos/seed/${newId}/100`, // Placeholder avatar
    branch: validatedData.branch,
    year: validatedData.year,
    enrollmentYear: validatedData.enrollmentYear,
  };

  userStore.push(newUser);
  // Also push to the global store to ensure it persists across requests in dev
  (global.globalUsers as User[]).push(newUser);
  console.log("New user created:", newUser);
  console.log("Current user database:", userStore);

  return newUser;
}
