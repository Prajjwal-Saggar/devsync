import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '56px 24px', textAlign: 'center',
    }}>
      <div style={{
        width: '64px', height: '64px', borderRadius: '50%',
        background: '#16161f', border: '1px solid #1e1e2e',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '20px',
      }}>
        <Icon size={26} style={{ color: '#7b7da8' }} />
      </div>
      <h3 style={{
        fontSize: '20px', fontFamily: 'var(--font-neue, sans-serif)',
        color: '#F6F7FF', margin: '0 0 8px 0', fontWeight: 600,
      }}>
        {title}
      </h3>
      <p style={{
        color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)',
        fontSize: '14px', margin: '0 0 28px 0', maxWidth: '360px', lineHeight: 1.6,
      }}>
        {description}
      </p>
      {action}
    </div>
  );
}
