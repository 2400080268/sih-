import { LoginForm } from '@/components/login-form';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Logo } from '@/components/logo';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="mb-8 flex flex-col items-center text-center">
        <Logo className="mb-4 h-16 w-16 text-primary" />
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Campus Compass
        </h1>
        <p className="font-body text-base text-muted-foreground">
          Your all-in-one university assistant.
        </p>
      </div>
      <Card className="w-full max-w-sm shadow-xl">
        <CardHeader>
           <h2 className="text-xl font-semibold tracking-tight text-center">
              Sign In
            </h2>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </main>
  );
}
