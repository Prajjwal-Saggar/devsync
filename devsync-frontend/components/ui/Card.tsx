import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, interactive, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        style={{ backgroundImage: 'linear-gradient(145deg, #16161f, #111118)' }}
        className={cn(
          "bg-surface rounded-2xl border border-border-subtle overflow-hidden",
          interactive && "transition-all duration-200 hover:shadow-persian-glow hover:border-persian/30",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';
