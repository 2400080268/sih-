
'use server';

export type User = {
    id: number;
    name: string;
    initials: string;
    avatarUrl: string;
};

const users: User[] = [
    {
        id: 1,
        name: 'Admin Office',
        initials: 'AO',
        avatarUrl: 'https://picsum.photos/seed/admin/100',
    },
    {
        id: 2,
        name: 'Cultural Committee',
        initials: 'CC',
        avatarUrl: 'https://picsum.photos/seed/culture/100',
    }
];

export async function getUserById(id: number): Promise<User | undefined> {
    return users.find(user => user.id === id);
}
