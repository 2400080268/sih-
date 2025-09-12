

import {
  BookCopy,
  Briefcase,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  Map,
  Bot,
  Megaphone,
  Goal,
} from 'lucide-react';
import Link from 'next/link';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { getMainUserProfile } from '@/services/users';
import { NavItemWrapper, ProfileButton } from './layout-client';
import { getSession, createSession } from '@/services/session';


const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/community', icon: Megaphone, label: 'Community' },
  { href: '/tutor', icon: Bot, label: 'AI Tutor' },
  { href: '/scholarships', icon: GraduationCap, label: 'Scholarships' },
  { href: '/internships', icon: Briefcase, label: 'Internships' },
  { href: '/career', icon: Goal, label: 'Career Roadmap' },
  { href: '/map', icon: Map, label: 'College Map' },
];

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  // This layout is protected. A session must exist.
  // The login flow in `validateUserCredentials` is responsible for creating the session.
  await getSession();
  
  const user = await getMainUserProfile();

  if (!user) {
    // This can happen if the session is for a user that was deleted.
    // Or if the DB is cleared but the cookie remains.
    // For this app, we'll create a session for a default user if none exists.
    // In a real app, you'd redirect to login.
    await createSession(3); // Default user: Ananya Sharma
    // Re-run to get the user
    const newUser = await getMainUserProfile();
    if (!newUser) {
      // Still no user? Something is wrong.
      // Maybe redirect to an error page or login.
      // For now, we'll just render a null state.
      return <div>Error: Could not establish a user session.</div>;
    }
    // Render the layout with the new user
    return (
      <LayoutWithUser user={newUser}>
        {children}
      </LayoutWithUser>
    );
  }

  return (
    <LayoutWithUser user={user}>
      {children}
    </LayoutWithUser>
  );
}

function LayoutWithUser({ user, children }: { user: any, children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-white" />
            <span className="text-xl font-semibold text-sidebar-foreground">Campus Compass</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
             {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <NavItemWrapper href={item.href}>
                     <Link href={item.href} className="flex w-full items-center gap-2" title={item.label}>
                        <item.icon />
                        <span>{item.label}</span>
                     </Link>
                  </NavItemWrapper>
                </SidebarMenuItem>
              ))}
              <SidebarSeparator className="my-2"/>
               <SidebarMenuItem>
                  <NavItemWrapper href="/how-to">
                     <Link href="/how-to" className="flex w-full items-center gap-2" title="Help & Support">
                        <HelpCircle />
                        <span>Help & Support</span>
                     </Link>
                  </NavItemWrapper>
                </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b bg-background/95 px-4 backdrop-blur-sm sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <SidebarTrigger className="md:hidden"/>
            <div className="relative flex-1 md:grow-0">
                {/* Future breadcrumbs can go here */}
            </div>
            {user && <ProfileButton user={user} />}
        </header>
        <main className="p-4 pt-0 md:p-8 md:pt-4">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
