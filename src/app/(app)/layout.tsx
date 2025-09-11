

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
import { LogoutButton, NavItemWrapper } from './layout-client';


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
                <SidebarMenuItem key={item.href}>
                  <NavItemWrapper href={item.href}>
                     <Link href={item.href} className="flex w-full items-center gap-2" title={item.label}>
                        <item.icon />
                        <span>{item.label}</span>
                     </Link>
                  </NavItemWrapper>
                </SidebarMenuItem>
              ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
          <SidebarMenu>
            {user && (
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={{ children: user.name }}>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatarUrl} alt="User" data-ai-hint="profile picture" />
                      <AvatarFallback>{user.initials}</AvatarFallback>
                    </Avatar>
                    <span>{user.name}</span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
            <SidebarMenuItem>
                <NavItemWrapper href="/profile">
                    <Link href="/profile" className="flex w-full items-center gap-2" title="Profile">
                        <User/>
                        <span>Profile</span>
                    </Link>
                 </NavItemWrapper>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <NavItemWrapper href="/settings">
                    <Link href="/settings" className="flex w-full items-center gap-2" title="Settings">
                        <Settings/>
                        <span>Settings</span>
                    </Link>
                 </NavItemWrapper>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <LogoutButton />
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
