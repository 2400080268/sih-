import { OnboardingForm } from '@/components/onboarding-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';

export default function OnboardingPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4 md:p-8">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl">
          <CardHeader className="items-center text-center">
            <Logo className="mb-4 h-16 w-16 text-primary" />
            <CardTitle className="font-headline text-3xl font-bold tracking-tight">
              Welcome to Campus Compass
            </CardTitle>
            <CardDescription className="font-body text-base">
              Your all-in-one platform for academic success.
              <br />
              Tell us a bit about yourself to get started.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OnboardingForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
