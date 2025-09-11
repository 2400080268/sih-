
import { LoginForm } from '@/components/login-form';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { SplineLogo } from '@/components/spline-logo';

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center p-4 overflow-hidden">
      <SplineLogo className="absolute inset-0 z-0" />
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-8 flex flex-col items-center text-center">
          <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl text-white">
            Campus Compass
          </h1>
          <p className="font-body text-base text-muted-foreground text-gray-300">
            Your all-in-one university assistant.
          </p>
        </div>
        <Card className="w-full max-w-sm shadow-xl bg-background/80 backdrop-blur-sm">
          <CardHeader>
            <h2 className="text-xl font-semibold tracking-tight text-center">
                Sign In
              </h2>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
