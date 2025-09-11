
import { redirect } from 'next/navigation';
import { ProfileClient } from './profile-client';
import { getUserProfile } from '@/services/profile';

export default async function ProfilePage() {
  const user = await getUserProfile();

  if (!user) {
    // This is a protected route. If no user is found, redirect to login.
    redirect('/');
  }

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">Your Profile</h1>
        <p className="text-muted-foreground">
          View and manage your personal and academic information.
        </p>
      </div>
      <ProfileClient user={user} />
    </div>
  );
}
