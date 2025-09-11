
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft } from 'lucide-react';
import { createUser, getAvailableUniversities, User } from '@/services/users';
import { useEffect, useState, useMemo } from 'react';
import { Progress } from './ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const formSchema = z.object({
  name: z.string().min(1, { message: 'Full name is required.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  university: z.string().min(1, { message: 'Please select your university.' }),
  universityId: z.string().min(1, { message: 'University ID is required.' }),
  dob: z.string().min(1, { message: 'Date of birth is required.' }),
  branch: z.string().min(1, { message: 'Branch is required.' }),
  year: z.string().min(1, { message: 'Current year is required.' }),
  enrollmentYear: z.string().min(4, { message: 'Please enter a valid year.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const getUniversityShortName = (uni: string) => {
    const match = uni.match(/\(([^)]+)\)/);
    return match ? match[1] : '';
};

export function RegistrationForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [universities, setUniversities] = useState<string[]>([]);
  const [isSubmitting, setSubmitting] = useState(false);
  const [isSuccess, setSuccess] = useState(false);
  const [createdUser, setCreatedUser] = useState<User | null>(null);

  useEffect(() => {
    async function fetchUniversities() {
      const available = await getAvailableUniversities();
      setUniversities(available);
    }
    fetchUniversities();
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      university: '',
      universityId: '',
      dob: '',
      branch: '',
      year: '',
      enrollmentYear: '',
      password: '',
      confirmPassword: '',
    },
  });

  const { trigger, watch } = form;
  const selectedUniversity = watch('university');
  const universityShortName = useMemo(() => getUniversityShortName(selectedUniversity), [selectedUniversity]);


  const handleNext = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await trigger(["name", "email"]);
    } else if (step === 2) {
      isValid = await trigger(["university", "universityId", "dob"]);
    } else if (step === 3) {
        isValid = await trigger(["branch", "year", "enrollmentYear"]);
    }
    if (isValid) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    setStep(step - 1);
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmitting(true);
    try {
      const [day, month, year] = values.dob.split('/');
      const formattedDate = new Date(`${year}-${month}-${day}`);
      if (isNaN(formattedDate.getTime())) {
          form.setError("dob", { type: "manual", message: "Please use DD/MM/YYYY format." });
          setSubmitting(false);
          return;
      }
      
      const user = await createUser({
        name: values.name,
        email: values.email,
        university: values.university,
        universityId: values.universityId,
        dob: formattedDate.toISOString(),
        branch: values.branch,
        year: values.year,
        enrollmentYear: parseInt(values.enrollmentYear, 10),
        password: values.password
      });

      if (user) {
        setCreatedUser(user);
        setSuccess(true);
        console.log('Simulating sending welcome email to:', values.email);
      } else {
         toast({
            variant: 'destructive',
            title: 'Registration Failed',
            description: 'A user with this email or University ID already exists.',
        })
      }
    } catch (error) {
        console.error("Registration failed:", error);
        toast({
            variant: 'destructive',
            title: 'Registration Failed',
            description: (error as Error).message || 'An unexpected error occurred.',
        })
    } finally {
        setSubmitting(false);
    }
  }

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  return (
    <>
      <AlertDialog open={isSuccess}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Registration Successful!</AlertDialogTitle>
            <AlertDialogDescription>
              {`Congratulations on joining Campus Compass! Your University ID is ${createdUser?.universityId}. You can now sign in with your email or University ID and password.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => router.push('/')}>Go to Sign In</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Progress value={progress} className="mb-6" />

          {step === 1 && (
            <div className="space-y-4 animate-in fade-in-0 duration-300">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Ananya Sharma" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. ananya.sharma@example.com" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in-0 duration-300">
              <FormField
                control={form.control}
                name="university"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>University</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your university" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {universities.map(uni => (
                          <SelectItem key={uni} value={uni}>{uni}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="universityId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>University ID</FormLabel>
                    <FormControl>
                        <div className="relative">
                            {universityShortName && (
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">
                                    {universityShortName}
                                </span>
                            )}
                            <Input placeholder="e.g. 2100031234" {...field} disabled={isSubmitting || !selectedUniversity} className={universityShortName ? 'pl-12' : ''}/>
                        </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="dob"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date of Birth</FormLabel>
                    <FormControl>
                      <Input placeholder="DD/MM/YYYY" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in-0 duration-300">
              <FormField
                control={form.control}
                name="branch"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Branch</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Computer Science & Engineering" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="year"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Year</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your current year" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="1st Year">1st Year</SelectItem>
                        <SelectItem value="2nd Year">2nd Year</SelectItem>
                        <SelectItem value="3rd Year">3rd Year</SelectItem>
                        <SelectItem value="4th Year">4th Year</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="enrollmentYear"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Enrollment Year</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 2021" type="number" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 animate-in fade-in-0 duration-300">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}
          
          <div className="flex justify-between gap-4 pt-2">
            {step > 1 && (
              <Button type="button" variant="outline" onClick={handlePrev} className="w-full" disabled={isSubmitting}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            )}
            
            {step < totalSteps && (
              <Button type="button" onClick={handleNext} className="w-full" disabled={isSubmitting}>
                Next
              </Button>
            )}

            {step === totalSteps && (
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
              </Button>
            )}
          </div>

          <div className='text-center pt-2'>
              <p className="text-sm text-muted-foreground">
                  Already have an account?{' '}
                  <Button variant="link" asChild className="p-0 h-auto">
                      <Link href="/">
                      Sign In
                      </Link>
                  </Button>
              </p>
          </div>
        </form>
      </Form>
    </>
  );
}
