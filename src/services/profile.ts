
'use server';

export type UserProfile = {
    name: string;
    initials: string;
    avatarUrl: string;
    universityId: string;
    email: string;
    branch: string;
    year: string;
    enrollmentYear: number;
    dob: string;
    university: string;
};

export async function getUserProfile(): Promise<UserProfile> {
    return {
        name: 'Ananya Sharma',
        initials: 'AS',
        avatarUrl: 'https://picsum.photos/100',
        universityId: '2021UCS1234',
        email: 'ananya.sharma@university.edu',
        branch: 'Computer Science & Engineering',
        year: '3rd Year',
        enrollmentYear: 2021,
        dob: '2003-05-15',
        university: 'Indian Institute of Technology, Delhi'
    };
}
