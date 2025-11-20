'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/app/_components/logo';
import { cn } from '@/app/_lib/utils';
import {
  LayoutDashboard,
  Megaphone,
  FileText,
  MessageSquare,
  Settings,
  Search,
  Briefcase,
  Wallet,
  LucideIcon,
} from 'lucide-react';
import { UserRole } from '@/app/_lib/types';

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const brandNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/brand/dashboard', icon: LayoutDashboard },
  { label: 'Campaigns', href: '/brand/campaigns', icon: Megaphone },
  { label: 'Applications', href: '/brand/applications', icon: FileText },
  { label: 'Messages', href: '/brand/messages', icon: MessageSquare },
  { label: 'Settings', href: '/brand/settings', icon: Settings },
];

const creatorNavItems: NavItem[] = [
  { label: 'Dashboard', href: '/creator/dashboard', icon: LayoutDashboard },
  { label: 'Marketplace', href: '/creator/marketplace', icon: Search },
  { label: 'My Campaigns', href: '/creator/my-campaigns', icon: Briefcase },
  { label: 'Payments', href: '/creator/payments', icon: Wallet },
  { label: 'Messages', href: '/creator/messages', icon: MessageSquare },
  { label: 'Settings', href: '/creator/settings', icon: Settings },
];

interface SidebarProps {
  role: UserRole;
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const navItems = role === 'brand' ? brandNavItems : creatorNavItems;

  return (
    <aside className="hidden md:flex flex-col w-64 border-r bg-sidebar text-sidebar-foreground h-screen sticky top-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <Logo size="sm" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-muted-foreground")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="px-4 py-3 rounded-lg bg-sidebar-accent/50 border border-sidebar-border">
          <p className="text-xs font-medium mb-0.5 text-sidebar-foreground">
            {role === 'brand' ? 'Brand Account' : 'Creator Account'}
          </p>
          <p className="text-xs text-muted-foreground">
            {role === 'brand' ? 'Launch campaigns' : 'Find work'}
          </p>
        </div>
      </div>
    </aside>
  );
}
