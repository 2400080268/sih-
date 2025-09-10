import { LoginForm } from '@/components/login-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';

export default function LoginPage() {
  const loginImage = placeholderImages.login;

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background">
      <div className="grid w-full max-w-6xl grid-cols-1 overflow-hidden rounded-xl shadow-2xl md:grid-cols-2 lg:h-[80vh] lg:max-h-[700px]">
        <div className="relative hidden h-full md:block">
          <Image
            src={loginImage.src}
            alt={loginImage.alt}
            width={loginImage.width}
            height={loginImage.height}
            className="h-full w-full object-cover"
            data-ai-hint={loginImage['data-ai-hint']}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        <div className="flex flex-col items-center justify-center bg-card p-8">
          <div className="w-full max-w-md">
            <div className="mb-8 items-center text-center">
              <Logo className="mx-auto mb-4 h-16 w-16 text-primary" />
              <h1 className="font-headline text-3xl font-bold tracking-tight">
                Welcome to Campus Compass
              </h1>
              <p className="font-body text-base text-muted-foreground">
                Sign in to your account to continue.
              </p>
            </div>
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
