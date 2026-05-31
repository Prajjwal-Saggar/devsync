import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

const variantStyles: Record<string, React.CSSProperties> = {
  primary: {
    background: 'linear-gradient(135deg, #26187D, #3420a8)',
    color: '#F6F7FF', border: 'none',
    boxShadow: '0 4px 16px rgba(38,24,125,0.35)',
  },
  secondary: {
    background: 'rgba(38,24,125,0.15)',
    color: '#c8cae8', border: '1px solid rgba(38,24,125,0.35)',
  },
  ghost: {
    background: 'transparent',
    color: '#c8cae8', border: '1px solid #1e1e2e',
  },
  danger: {
    background: 'rgba(229,62,62,0.15)',
    color: '#e53e3e', border: '1px solid rgba(229,62,62,0.3)',
  },
};

const sizeStyles: Record<string, React.CSSProperties> = {
  sm: { height: '36px', padding: '0 14px', fontSize: '13px' },
  md: { height: '44px', padding: '0 20px', fontSize: '14px' },
  lg: { height: '50px', padding: '0 28px', fontSize: '15px' },
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading = false, children, disabled, style, ...props }, ref) => {
    const [hovered, setHovered] = React.useState(false);

    const hoverOverlay: React.CSSProperties = hovered ? {
      filter: 'brightness(1.12)',
      transform: variant === 'primary' ? 'translateY(-1px)' : 'none',
    } : {};

    return (
      <button
        ref={ref}
        disabled={loading || disabled}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          borderRadius: '10px', cursor: loading || disabled ? 'not-allowed' : 'pointer',
          fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600,
          transition: 'all 0.18s ease', opacity: disabled && !loading ? 0.5 : 1,
          whiteSpace: 'nowrap' as const,
          ...variantStyles[variant],
          ...sizeStyles[size],
          ...hoverOverlay,
          ...style,
        }}
        {...props}
      >
        {loading && <Loader2 size={15} style={{ animation: 'spin 0.8s linear infinite', flexShrink: 0 }} />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

// Inject spin keyframe once
if (typeof document !== 'undefined') {
  if (!document.getElementById('btn-spin-style')) {
    const s = document.createElement('style');
    s.id = 'btn-spin-style';
    s.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
    document.head.appendChild(s);
  }
}
