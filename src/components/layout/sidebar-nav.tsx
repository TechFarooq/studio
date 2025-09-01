'use client';
import React from 'react';
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar';
import {
  LayoutGrid,
  Camera,
  UserSearch,
  Siren,
  FileText,
  Users,
  Video,
  Settings,
  LogOut,
  Shield,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutGrid },
  { href: '/crowd', label: 'Crowd Density', icon: Camera },
  { href: '/face-search', label: 'Face Search', icon: UserSearch },
  { href: '/alerts', label: 'Alerts Center', icon: Siren },
  { href: '/audit', label: 'Audit Logs', icon: FileText },
];

const adminItems = [
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/cameras', label: 'Cameras', icon: Video },
]

export default function SidebarNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
            <Shield className="w-8 h-8 text-primary" />
            <div className="flex flex-col">
                <h2 className="text-lg font-semibold tracking-tight">CrowdVision AI</h2>
                <p className="text-xs text-muted-foreground">Operator Dashboard</p>
            </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={isActive(item.href)}
                  asChild
                  tooltip={{ children: item.label, side: 'right' }}
                >
                  <>
                    <item.icon />
                    <span>{item.label}</span>
                  </>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <SidebarGroup>
            <SidebarGroupLabel className="mt-4">Admin</SidebarGroupLabel>
            <SidebarGroupContent>
                 <SidebarMenu>
                    {adminItems.map((item) => (
                        <SidebarMenuItem key={item.href}>
                        <Link href={item.href} passHref>
                            <SidebarMenuButton
                            isActive={isActive(item.href)}
                            asChild
                            tooltip={{ children: item.label, side: 'right' }}
                            >
                              <>
                                <item.icon />
                                <span>{item.label}</span>
                              </>
                            </SidebarMenuButton>
                        </Link>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/settings" passHref>
                <SidebarMenuButton isActive={isActive('/settings')} tooltip={{ children: 'Settings', side: 'right' }}>
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/login" passHref>
                <SidebarMenuButton tooltip={{ children: 'Logout', side: 'right' }}>
                    <LogOut />
                    <span>Logout</span>
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
