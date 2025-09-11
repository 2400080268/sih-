
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useState } from 'react';
import { EyeOffIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { validateUserCredentials } from '@/services/users';

const formSchema = z.object({
  credential: z.string().min(1, { message: 'Username is required.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.24,10.28h9.96c0.14,0.64,0.22,1.3,0.22,2.02c0,6.2-4.14,10.6-10.18,10.6C5.54,22.9,1.1,18.46,1.1,12.5 C1.1,6.54,5.54,2.1,11.5,2.1c3.28,0,5.74,1.26,7.58,3l-2.34,2.26c-0.94-0.9-2.22-1.64-4.24-1.64c-3.78,0-6.84,3.1-6.84,6.88 c0,3.78,3.06,6.88,6.84,6.88c4.34,0,6.1-2.92,6.34-4.54H12.24V10.28z" />
  </svg>
)

const AppleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.6,12.16c0,1.25-0.5,2.37-1.42,3.32c-0.95,1-2.22,1.52-3.8,1.52c-1.32,0-2.43-0.4-3.32-1.22c-1-0.85-1.55-2-1.65-3.45H12v0 c1.4,0,2.6-0.5,3.6-1.5c1-1,1.5-2.2,1.5-3.6c0-1.4-0.5-2.6-1.5-3.6s-2.2-1.5-3.6-1.5c-1.38,0-2.58,0.5-3.58,1.5 c-0.97,0.95-1.48,2.15-1.5,3.6H1.5C1.5,8.11,2.8,5.73,5.1,4.13S10.15,2,12.55,2c2.4,0,4.4,0.8,6,2.4s2.4,3.6,2.4,6 C20.95,11.16,19.6,12.16,17.6,12.16z M11.75,0.11c-0.23,0.28-0.34,0.6-0.34,0.95c0,0.35,0.12,0.66,0.38,0.95 c0.23,0.26,0.53,0.4,0.88,0.4s0.65-0.13,0.88-0.4c0.26-0.28,0.38-0.6,0.38-0.95c0-0.35-0.12-0.66-0.38-0.95 c-0.23-0.26-0.53-0.4-0.88-0.4S11.98, -0.15, 11.75, 0.11z" />
  </svg>
)

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M16.4,9.45h-2.1v-1.4c0-0.55,0.2-0.83,0.88-0.83h1.22V5h-2.1c-2.3,0-3.3,1-3.3,3v1.45H9v2.8h2.08V22h3.52V12.25h2.32 L16.4,9.45z" />
  </svg>
)

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      credential: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitting(true);
    try {
      const user = await validateUserCredentials(values.credential, values.password);
      if (user) {
        toast({
          title: 'Login Successful',
          description: `Welcome back, ${user.name}!`,
        });
        router.push('/dashboard');
        router.refresh();
      } else {
        toast({
          variant: 'destructive',
          title: 'Login Failed',
          description: 'Invalid credentials or password.',
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      toast({
        variant: 'destructive',
        title: 'An Error Occurred',
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
            <FormField
            control={form.control}
            name="credential"
            render={({ field }) => (
                <FormItem>
                <FormControl>
                    <Input className="h-12 rounded-full border-gray-300 text-black" placeholder="Username" {...field} disabled={isSubmitting} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
                <FormItem>
                <FormControl>
                    <div className="relative">
                    <Input
                        type={showPassword ? "text" : "password"}
                        className="h-12 rounded-full border-gray-300 pr-10 text-black"
                        placeholder="Password"
                        {...field}
                        disabled={isSubmitting}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-black"
                    >
                        <EyeOffIcon className="h-5 w-5" />
                    </button>
                    </div>
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        
        <div className="text-right">
            <a href="#" className="text-xs text-gray-500 hover:underline">Forgot Password?</a>
        </div>

        <Button type="submit" className="w-full h-12 rounded-full bg-black text-white text-base font-semibold hover:bg-gray-800 transition-all" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Login'}
        </Button>
        
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-2 text-gray-500">
              or continue with
            </span>
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          <Button variant="outline" size="icon" className="bg-black text-white rounded-full w-10 h-10 hover:bg-gray-800 hover:scale-110 transition-transform">
             <GoogleIcon className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" className="bg-black text-white rounded-full w-10 h-10 hover:bg-gray-800 hover:scale-110 transition-transform">
            <AppleIcon className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" className="bg-black text-white rounded-full w-10 h-10 hover:bg-gray-800 hover:scale-110 transition-transform">
            <FacebookIcon className="h-5 w-5" />
          </Button>
        </div>
      </form>
    </Form>
  );
}
