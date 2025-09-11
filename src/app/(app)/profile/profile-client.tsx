
'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { ExternalLink, Edit } from 'lucide-react';
import { format, parse } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import type { UserProfile } from '@/services/profile';
import { updateUserProfile } from '@/services/profile';
import { useRouter } from 'next/navigation';

export function ProfileClient({ user: initialUser }: { user: UserProfile }) {
    const [user, setUser] = useState(initialUser);
    const [isEditing, setIsEditing] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const router = useRouter();
    const { toast } = useToast();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setUser(prev => ({ ...prev, [name]: value }));
    };

    const handleSelectChange = (name: string, value: string) => {
        setUser(prev => ({ ...prev, [name]: value }));
    };

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
        if (isEditing) {
            // If was editing, reset changes
            setUser(initialUser);
        }
    };
    
    const handleSave = async () => {
        setIsSubmitting(true);
        try {
            // The dob is expected in 'yyyy-MM-dd' from the input[type=date], no parsing needed.
            // If it comes from a text input, it must be parsed.
            // For this example, assuming a text input like "Month dd, yyyy"
            const dobString = user.dob || '';
            const parsedDate = parse(dobString, "MMMM dd, yyyy", new Date());
            const formattedDob = !isNaN(parsedDate.getTime()) ? parsedDate.toISOString() : initialUser.dob;

            const updatedUser = {
                ...user,
                dob: formattedDob,
                enrollmentYear: user.enrollmentYear ? parseInt(String(user.enrollmentYear), 10) : undefined,
            };
            await updateUserProfile(updatedUser);
            toast({ title: "Profile Updated", description: "Your information has been saved." });
            setIsEditing(false);
            // Refresh server components
            router.refresh(); 
        } catch (error) {
            toast({ variant: 'destructive', title: "Update Failed", description: "Could not save your changes." });
        } finally {
            setIsSubmitting(false);
            setIsAlertOpen(false);
        }
    };
    
    const dobFormatted = user.dob ? format(new Date(user.dob), "MMMM dd, yyyy") : '';

    return (
        <>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src={user.avatarUrl} data-ai-hint="person" />
                            <AvatarFallback>{user.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                            {isEditing ? (
                                <Input id="name" name="name" value={user.name} onChange={handleInputChange} className="text-2xl font-bold" />
                            ) : (
                                <CardTitle className="text-2xl">{user.name}</CardTitle>
                            )}
                            <p className="text-muted-foreground">{user.universityId}</p>
                        </div>
                    </div>
                    <Button variant={isEditing ? "default" : "outline"} onClick={handleEditToggle} size="sm" className="gap-2">
                        {isEditing ? 'Cancel' : <><Edit /> Edit Profile</>}
                    </Button>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-1 rounded-md border p-4">
                        <Label className="text-sm font-medium text-muted-foreground">University</Label>
                        <p className="font-semibold">{user.university}</p>
                    </div>
                    <div className="space-y-1 rounded-md border p-4">
                        <Label htmlFor="email" className="text-sm font-medium text-muted-foreground">Email Address</Label>
                        {isEditing ? (
                            <Input id="email" name="email" value={user.email} onChange={handleInputChange} />
                        ) : (
                            <p className="font-semibold">{user.email}</p>
                        )}
                    </div>
                    <div className="space-y-1 rounded-md border p-4">
                        <Label htmlFor="dob" className="text-sm font-medium text-muted-foreground">Date of Birth</Label>
                        {isEditing ? (
                            <Input id="dob" name="dob" defaultValue={dobFormatted} onChange={handleInputChange} placeholder="Month dd, yyyy" />
                        ) : (
                            <p className="font-semibold">{dobFormatted}</p>
                        )}
                    </div>
                    <div className="space-y-1 rounded-md border p-4">
                        <Label htmlFor="branch" className="text-sm font-medium text-muted-foreground">Branch</Label>
                        {isEditing ? (
                            <Input id="branch" name="branch" value={user.branch} onChange={handleInputChange} />
                        ) : (
                            <p className="font-semibold">{user.branch}</p>
                        )}
                    </div>
                    <div className="space-y-1 rounded-md border p-4">
                        <Label htmlFor="year" className="text-sm font-medium text-muted-foreground">Current Year</Label>
                        {isEditing ? (
                             <Select name="year" onValueChange={(value) => handleSelectChange('year', value)} defaultValue={user.year}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select your current year" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="1st Year">1st Year</SelectItem>
                                  <SelectItem value="2nd Year">2nd Year</SelectItem>
                                  <SelectItem value="3rd Year">3rd Year</SelectItem>
                                  <SelectItem value="4th Year">4th Year</SelectItem>
                                </SelectContent>
                              </Select>
                        ) : (
                            <p className="font-semibold">{user.year}</p>
                        )}
                    </div>
                    <div className="space-y-1 rounded-md border p-4">
                        <Label htmlFor="enrollmentYear" className="text-sm font-medium text-muted-foreground">Enrollment Year</Label>
                        {isEditing ? (
                            <Input id="enrollmentYear" name="enrollmentYear" type="number" value={user.enrollmentYear} onChange={handleInputChange} />
                        ) : (
                            <p className="font-semibold">{user.enrollmentYear}</p>
                        )}
                    </div>
                </CardContent>
            </Card>

            {isEditing && (
                 <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
                    <AlertDialogTrigger asChild>
                        <Button className="w-full md:w-auto md:ml-auto">Save Changes</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Confirm Your Changes</AlertDialogTitle>
                            <AlertDialogDescription>
                                Is this information correct? This will permanently update your profile.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleSave} disabled={isSubmitting}>
                                {isSubmitting ? "Saving..." : "Yes, Save"}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            )}

            {!isEditing && (
                <Card className="bg-secondary">
                    <CardHeader>
                        <CardTitle>You Deserve Perks!</CardTitle>
                        <CardDescription>As a student, you have access to exclusive discounts. Discover offers on everything from tech to fashion.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <a href="https://www.myunidays.com/IN/en-IN" target="_blank" rel="noopener noreferrer">
                                Explore on UNiDAYS <ExternalLink className="ml-2 h-4 w-4" />
                            </a>
                        </Button>
                    </CardContent>
                </Card>
            )}
        </>
    );
}
