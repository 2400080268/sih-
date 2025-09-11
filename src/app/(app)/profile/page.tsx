
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getUserProfile } from "@/services/profile";
import { format } from "date-fns";
import { ExternalLink } from "lucide-react";

export default async function ProfilePage() {
    const user = await getUserProfile();
    
    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
            <div>
                <h1 className="font-headline text-3xl font-bold tracking-tight">Your Profile</h1>
                <p className="text-muted-foreground">
                    View and manage your personal details.
                </p>
            </div>
            
            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-20 w-20">
                        <AvatarImage src={user.avatarUrl} data-ai-hint="person" />
                        <AvatarFallback>{user.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-2xl">{user.name}</CardTitle>
                        <p className="text-muted-foreground">{user.universityId}</p>
                    </div>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2">
                   <div className="rounded-md border p-4">
                        <p className="text-sm font-medium text-muted-foreground">University</p>
                        <p className="font-semibold">{user.university}</p>
                   </div>
                   <div className="rounded-md border p-4">
                        <p className="text-sm font-medium text-muted-foreground">Email Address</p>
                        <p className="font-semibold">{user.email}</p>
                   </div>
                   <div className="rounded-md border p-4">
                        <p className="text-sm font-medium text-muted-foreground">Date of Birth</p>
                        <p className="font-semibold">{user.dob ? format(new Date(user.dob), "MMMM dd, yyyy") : 'N/A'}</p>
                   </div>
                   <div className="rounded-md border p-4">
                        <p className="text-sm font-medium text-muted-foreground">Branch</p>
                        <p className="font-semibold">{user.branch}</p>
                   </div>
                   <div className="rounded-md border p-4">
                        <p className="text-sm font-medium text-muted-foreground">Current Year</p>
                        <p className="font-semibold">{user.year}</p>
                   </div>
                   <div className="rounded-md border p-4">
                        <p className="text-sm font-medium text-muted-foreground">Enrollment Year</p>
                        <p className="font-semibold">{user.enrollmentYear}</p>
                   </div>
                </CardContent>
            </Card>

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
        </div>
    )
}
