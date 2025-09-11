
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { updateUserProfile, type UserProfile } from '@/services/profile';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const profileFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  userId: z.string().min(1, 'User ID is required'),
  email: z.string().email(),
  branch: z.string().optional(),
  year: z.string().optional(),
  enrollmentYear: z.coerce.number().optional(),
  dob: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

function formatDobForInput(isoDate?: string): string {
    if (!isoDate) return '';
    try {
        return format(new Date(isoDate), 'dd/MM/yyyy');
    } catch {
        return '';
    }
}

export function ProfileClient({ user }: { user: UserProfile }) {
  const { toast } = useToast();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setSubmitting] = useState(false);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: user.name || '',
      userId: user.userId || '',
      email: user.email || '',
      branch: user.branch || '',
      year: user.year || '',
      enrollmentYear: user.enrollmentYear || undefined,
      dob: formatDobForInput(user.dob),
    },
  });

  async function onSubmit(data: ProfileFormValues) {
    setSubmitting(true);
    try {
      let isoDob: string | undefined = undefined;
      if (data.dob) {
          const [day, month, year] = data.dob.split('/');
          const formattedDate = new Date(`${year}-${month}-${day}`);
          if (!isNaN(formattedDate.getTime())) {
              isoDob = formattedDate.toISOString();
          } else {
              form.setError("dob", { type: "manual", message: "Please use DD/MM/YYYY format." });
              setSubmitting(false);
              return;
          }
      }

      await updateUserProfile({ 
          id: user.id, 
          ...data,
          dob: isoDob
      });

      toast({
        title: 'Profile Updated',
        description: 'Your information has been successfully saved.',
      });
      setIsEditing(false);
      router.refresh(); // Refresh the page to show new data
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Something went wrong. Please try again.',
      });
    } finally {
        setSubmitting(false);
    }
  }
  
  const displayDob = user.dob ? format(new Date(user.dob), 'MMMM dd, yyyy') : 'Not set';

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
            <AvatarImage src={user.avatarUrl} data-ai-hint="profile picture" />
            <AvatarFallback>{user.initials}</AvatarFallback>
            </Avatar>
            <div>
                <CardTitle className="text-2xl">{user.name}</CardTitle>
                <CardDescription>{user.university}</CardDescription>
            </div>
        </div>
        <Button onClick={() => setIsEditing(!isEditing)} variant={isEditing ? 'outline' : 'default'} className="flex-shrink-0">
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                 <h3 className="font-semibold text-lg border-b pb-2">Personal Information</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                            <Input {...field} disabled={isSubmitting} />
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
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                            <Input type="email" {...field} disabled={isSubmitting} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="userId"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>User ID</FormLabel>
                            <FormControl>
                            <Input {...field} disabled={isSubmitting} />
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
                            <Input {...field} placeholder="DD/MM/YYYY" disabled={isSubmitting} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                 </div>
                 
                 <h3 className="font-semibold text-lg border-b pb-2 pt-4">Academic Information</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="branch"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Branch</FormLabel>
                            <FormControl>
                            <Input {...field} placeholder="e.g. Computer Science" disabled={isSubmitting} />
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
                            <Input type="number" {...field} placeholder="e.g. 2021" disabled={isSubmitting} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                 </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsEditing(false)} disabled={isSubmitting}>Cancel</Button>
                <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Save Changes'}</Button>
              </div>
            </form>
          </Form>
        ) : (
          <div className="space-y-8">
            <div>
                 <h3 className="font-semibold text-lg border-b pb-2">Personal Information</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 text-sm pt-4">
                    <div className="space-y-1">
                        <Label className="text-muted-foreground">Full Name</Label>
                        <p className="font-medium">{user.name}</p>
                    </div>
                    <div className="space-y-1">
                        <Label className="text-muted-foreground">Email</Label>
                        <p className="font-medium">{user.email}</p>
                    </div>
                    <div className="space-y-1">
                        <Label className="text-muted-foreground">User ID</Label>
                        <p className="font-medium">{user.userId}</p>
                    </div>
                     <div className="space-y-1">
                        <Label className="text-muted-foreground">Date of Birth</Label>
                        <p className="font-medium">{displayDob}</p>
                    </div>
                </div>
            </div>

            <div>
                 <h3 className="font-semibold text-lg border-b pb-2">Academic Information</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 text-sm pt-4">
                    <div className="space-y-1">
                        <Label className="text-muted-foreground">Branch</Label>
                        <p className="font-medium">{user.branch || 'Not set'}</p>
                    </div>
                    <div className="space-y-1">
                        <Label className="text-muted-foreground">Current Year</Label>
                        <p className="font-medium">{user.year || 'Not set'}</p>
                    </div>
                    <div className="space-y-1">
                        <Label className="text-muted-foreground">Enrollment Year</Label>
                        <p className="font-medium">{user.enrollmentYear || 'Not set'}</p>
                    </div>
                 </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
