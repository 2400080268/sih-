
import { getMainUserProfile } from "@/services/users";
import { ProfileClient } from "./profile-client";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
    const user = await getMainUserProfile();

    if (!user) {
        // This is a failsafe. The main layout should prevent unauthenticated access,
        // but if it somehow happens, we redirect to login.
        redirect('/');
    }
    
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
