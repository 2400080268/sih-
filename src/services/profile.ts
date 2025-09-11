
'use server';

import { getMainUserProfile, updateUser, type User } from "./users";
import { z } from 'zod';

export type UserProfile = User;

export async function getUserProfile(): Promise<UserProfile> {
    const user = await getMainUserProfile();
    if (!user) {
        throw new Error("Main user profile not found");
    }
    return user as UserProfile;
}

const UserProfileUpdateSchema = z.object({
    id: z.number(),
    name: z.string().optional(),
    userId: z.string().optional(),
    email: z.string().email().optional(),
    branch: z.string().optional(),
    year: z.string().optional(),
    enrollmentYear: z.number().optional(),
    dob: z.string().optional(), // ISO date string
});

export async function updateUserProfile(data: Partial<User> & { id: number }): Promise<User> {
    const validatedData = UserProfileUpdateSchema.parse(data);
    return updateUser(validatedData.id, validatedData);
}
