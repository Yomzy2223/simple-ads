import { Badge } from '@/components/ui/badge';
import { Instagram, Youtube, Music, Twitter } from 'lucide-react';
import { Platform } from '@/app/_lib/types';
import { cn } from '@/app/_lib/utils';

interface PlatformBadgeProps {
  platform: Platform;
  className?: string;
  showIcon?: boolean;
}

const platformConfig: Record<Platform, { icon: typeof Instagram; label: string; color: string }> = {
  instagram: {
    icon: Instagram,
    label: 'Instagram',
    color: 'text-pink-600 dark:text-pink-400',
  },
  tiktok: {
    icon: Music,
    label: 'TikTok',
    color: 'text-cyan-600 dark:text-cyan-400',
  },
  youtube: {
    icon: Youtube,
    label: 'YouTube',
    color: 'text-red-600 dark:text-red-400',
  },
  twitter: {
    icon: Twitter,
    label: 'Twitter',
    color: 'text-blue-500 dark:text-blue-400',
  },
};

export function PlatformBadge({ platform, className, showIcon = true }: PlatformBadgeProps) {
  const config = platformConfig[platform];
  const Icon = config.icon;

  return (
    <Badge variant="outline" className={cn('gap-1.5 bg-background hover:bg-accent transition-colors', className)}>
      {showIcon && <Icon className={cn("w-3.5 h-3.5", config.color)} />}
      <span>{config.label}</span>
    </Badge>
  );
}

export function PlatformIcon({ platform, className }: { platform: Platform; className?: string }) {
  const config = platformConfig[platform];
  const Icon = config.icon;

  return (
    <div className={cn('rounded-full bg-muted p-2', className)}>
      <Icon className={cn("w-4 h-4", config.color)} />
    </div>
  );
}
