import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  roleStatus?: 'DEVELOPER' | 'TEAM_LEAD' | 'ADMIN';
  variant?: 'default' | 'success' | 'warning' | 'error';
}

export function Badge({ className, roleStatus, variant = 'default', children, ...props }: BadgeProps) {
  let activeVariant = variant;
  
  if (roleStatus === 'DEVELOPER') activeVariant = 'default';
  if (roleStatus === 'TEAM_LEAD') activeVariant = 'success';
  if (roleStatus === 'ADMIN') activeVariant = 'default';

  const variants = {
    default: 'bg-persian text-ghost',
    success: 'bg-success text-white',
    warning: 'bg-warning text-white',
    error: 'bg-error text-white',
    admin: 'bg-ghost text-surface-elevated font-semibold',
  };

  const finalVariant = roleStatus === 'ADMIN' ? variants.admin : variants[activeVariant];

  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-xs font-dm font-medium inline-flex items-center justify-center",
        finalVariant,
        className
      )}
      {...props}
    >
      {roleStatus ? roleStatus.replace('_', ' ') : children}
    </span>
  );
}
