
import { getUserProfile } from "@/services/profile";
import { ProfileClient } from "./profile-client";

export default async function ProfilePage() {
    const user = await getUserProfile();
    
    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight">Your Profile</h1>
                <p className="text-muted-foreground">
                    View and manage your personal details.
                </p>
            </div>
            
            <ProfileClient user={user} />

        </div>
    )
}
