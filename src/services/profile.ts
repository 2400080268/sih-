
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
    // Ensure all required fields for UserProfile are present
    if (!user.universityId || !user.email || !user.branch || !user.year || !user.enrollmentYear || !user.dob || !user.university) {
        throw new Error("User data is incomplete for a full profile");
    }
    return user as UserProfile;
}

