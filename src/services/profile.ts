
'use server';

import { getMainUserProfile, type User } from "./users";

export type UserProfile = User & {
    // We can add more profile specific fields here later
};

export async function getUserProfile(): Promise<UserProfile> {
    const user = await getMainUserProfile();
    if (!user) {
        throw new Error("Main user profile not found");
    }
    return user as UserProfile;
}
