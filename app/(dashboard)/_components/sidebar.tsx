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
    <aside className="hidden md:flex flex-col w-64 border-r bg-muted/30 h-screen sticky top-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b">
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
                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t">
        <div className="px-4 py-3 rounded-lg bg-muted">
          <p className="text-xs font-medium mb-1">
            {role === 'brand' ? 'Brand Account' : 'Creator Account'}
          </p>
          <p className="text-xs text-muted-foreground">
            {role === 'brand' ? 'Launch campaigns and collaborate' : 'Find work and get paid'}
          </p>
        </div>
      </div>
    </aside>
  );
}
