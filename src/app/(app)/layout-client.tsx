
'use client';

import {
  LogOut
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { clearSession } from '@/services/session';
import type { LucideIcon } from 'lucide-react';

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    await clearSession();
    router.push('/');
    router.refresh();
  }

  return (
    <SidebarMenuButton asChild tooltip={{ children: 'Logout' }}>
      <Link href="/" onClick={handleLogout}>
        <LogOut />
        <span>Logout</span>
      </Link>
    </SidebarMenuButton>
  )
}

export function NavItemWrapper({ href, children }: { href: string; children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <SidebarMenuButton
            asChild
            isActive={pathname === href}
        >
            {children}
        </SidebarMenuButton>
    )
}
