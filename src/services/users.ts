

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
        universityId: '2100031234',
        email: 'ananya.sharma@klu.ac.in',
        branch: 'Computer Science & Engineering',
        year: '3rd Year',
        enrollmentYear: 2021,
        dob: '2003-05-15',
        university: 'Koneru Lakshmaiah Education Foundation (KLU)',
        password: 'password123',
    }
];

export async function getAvailableUniversities(): Promise<string[]> {
    return availableUniversities;
}

export async function validateUserCredentials(universityId: string, password_provided: string): Promise<User | undefined> {
    const allUsers = await getAllUsers();
    const user = allUsers.find(u => u.universityId === universityId && u.password === password_provided);
    return user;
}


export async function getUserById(id: number): Promise<User | undefined> {
    return users.find(user => user.id === id);
}

export async function getMainUserProfile(): Promise<User | undefined> {
    // For this demo, we'll assume the main user is the one with ID 3.
    // In a real app, this would be the currently logged-in user.
    return users.find(user => user.id === 3);
}

export async function getAllUsers(): Promise<User[]> {
    return users;
}

const CreateUserSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  university: z.string(),
  dob: z.string(),
  password: z.string(),
});

type CreateUserInput = z.infer<typeof CreateUserSchema>;

export async function createUser(data: CreateUserInput): Promise<User> {
  // Validate input data
  const validatedData = CreateUserSchema.parse(data);

  // Check if user already exists
  const existingUser = users.find(user => user.email === validatedData.email);
  if (existingUser) {
    console.warn('Attempted to create a user with an existing email:', validatedData.email);
    return existingUser;
  }

  const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const initials = validatedData.name.split(' ').map(n => n[0]).join('').toUpperCase();
  const enrollmentYear = new Date().getFullYear();
  // Generate a mock university ID. In a real scenario, this would be officially assigned.
  const universityId = `${enrollmentYear % 100}000${newId}`;


  const newUser: User = {
    id: newId,
    name: validatedData.name,
    email: validatedData.email,
    university: validatedData.university,
    dob: validatedData.dob,
    password: validatedData.password, // Remember: In a real app, HASH this password!
    initials: initials,
    avatarUrl: `https://picsum.photos/seed/${newId}/100`, // Placeholder avatar
    universityId: universityId, 
    branch: 'Not Specified',
    year: '1st Year',
    enrollmentYear: enrollmentYear,
  };

  users.push(newUser);
  console.log("New user created:", newUser);
  console.log("Current user database:", users);

  return newUser;
}
