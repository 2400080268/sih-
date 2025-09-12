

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
  Settings,
  User,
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
import { redirect } from 'next/navigation';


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
  const session = await getSession();

  if (!session) {
    // If no session exists, it means the user is not logged in.
    // In a real app, you'd redirect to the login page.
    // For this demo, we'll redirect to the login page to enforce the flow.
    redirect('/');
  }
  
  const user = await getMainUserProfile();

  if (!user) {
    // This can happen if the session is for a user that was deleted.
    // Or if the DB is cleared but the cookie remains.
    // Redirecting to login is the safest option.
    redirect('/');
  }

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
