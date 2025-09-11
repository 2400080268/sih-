
import { LoginForm } from '@/components/login-form';
import Image from 'next/image';
import { Logo } from '@/components/logo';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4 md:p-8">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center text-center">
            <Logo className="mb-4 h-16 w-16 text-primary" />
            <h1 className="font-headline text-3xl font-bold tracking-tight">
              Welcome to Campus Compass
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              Sign in to access your all-in-one student dashboard.
            </p>
        </div>
        <div className='mt-8'>
            <LoginForm />
        </div>
      </div>
    </main>
  );
}
