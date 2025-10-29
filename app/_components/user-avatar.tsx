import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User } from '@/app/_lib/types';
import { getInitials } from '@/app/_lib/utils';
import { cn } from '@/app/_lib/utils';

interface UserAvatarProps {
  user: User | { name: string; avatar?: string };
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeMap = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
};

export function UserAvatar({ user, className, size = 'md' }: UserAvatarProps) {
  return (
    <Avatar className={cn(sizeMap[size], className)}>
      <AvatarImage src={user.avatar} alt={user.name} />
      <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white font-medium">
        {getInitials(user.name)}
      </AvatarFallback>
    </Avatar>
  );
}
