

import {
  BookCopy,
  Briefcase,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  Map,
  Bot,
  LogOut,
  User,
  Settings,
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
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Logo } from '@/components/logo';
import { User as UserType, getMainUserProfile } from '@/services/users';
import { AppLayoutClient } from './layout-client';


const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/community', icon: Megaphone, label: 'Community' },
  { href: '/tutor', icon: Bot, label: 'AI Tutor' },
  { href: '/scholarships', icon: GraduationCap, label: 'Scholarships' },
  { href: '/internships', icon: Briefcase, label: 'Internships' },
  { href: '/career', icon: Goal, label: 'Career Roadmap' },
  { href: '/map', icon: Map, label: 'College Map' },
  { href: '/how-to', icon: HelpCircle, label: 'Help & Support' },
];

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await getMainUserProfile();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-sidebar-primary" />
            <span className="text-xl font-semibold text-sidebar-foreground">Campus Compass</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <AppLayoutClient.NavItem key={item.href} href={item.href} icon={item.icon} label={item.label} />
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
          <SidebarMenu>
            {user && (
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={{ children: user.name }}>
                  <Link href="/profile">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatarUrl} alt="User" data-ai-hint="profile picture" />
                      <AvatarFallback>{user.initials}</AvatarFallback>
                    </Avatar>
                    <span>{user.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
             <SidebarMenuItem>
                <AppLayoutClient.NavItem href="/profile" icon={User} label="Profile" />
              </SidebarMenuItem>
             <SidebarMenuItem>
                <AppLayoutClient.NavItem href="/settings" icon={Settings} label="Settings" />
              </SidebarMenuItem>
            <SidebarMenuItem>
                <AppLayoutClient.LogoutButton />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="min-h-screen bg-background p-4 md:p-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
