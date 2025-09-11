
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

function LogoutButton() {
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

function NavItem({ href, icon: Icon, label }: { href: string, icon: LucideIcon, label: string }) {
    const pathname = usePathname();

    return (
        <SidebarMenuButton
            asChild
            isActive={pathname === href}
            tooltip={{
            children: label,
            }}
        >
            <Link href={href}>
                <Icon />
                <span>{label}</span>
            </Link>
        </SidebarMenuButton>
    )
}

export const AppLayoutClient = {
    LogoutButton,
    NavItem
}
