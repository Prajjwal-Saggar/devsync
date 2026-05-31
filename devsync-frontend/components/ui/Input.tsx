import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: LucideIcon;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon: Icon, style, ...props }, ref) => {
    const [focused, setFocused] = React.useState(false);

    return (
      <div style={{ width: '100%' }}>
        {label && (
          <label style={{
            display: 'block', color: '#7b7da8', fontSize: '13px',
            fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500,
            marginBottom: '6px',
          }}>
            {label}
          </label>
        )}
        <div style={{ position: 'relative' }}>
          {Icon && (
            <div style={{
              position: 'absolute', left: '12px', top: '50%',
              transform: 'translateY(-50%)', color: '#7b7da8', pointerEvents: 'none',
              display: 'flex', alignItems: 'center',
            }}>
              <Icon size={18} />
            </div>
          )}
          <input
            ref={ref}
            suppressHydrationWarning
            onFocus={e => { setFocused(true); props.onFocus?.(e); }}
            onBlur={e => { setFocused(false); props.onBlur?.(e); }}
            style={{
              width: '100%', boxSizing: 'border-box',
              background: '#16161f',
              border: `1px solid ${error ? '#e53e3e' : focused ? '#26187D' : '#1e1e2e'}`,
              borderRadius: '10px',
              padding: Icon ? '11px 14px 11px 40px' : '11px 14px',
              color: '#F6F7FF', fontSize: '14px',
              fontFamily: 'var(--font-dm, sans-serif)',
              outline: 'none', transition: 'border-color 0.2s',
              boxShadow: focused ? '0 0 0 3px rgba(38,24,125,0.15)' : 'none',
              ...style,
            }}
            {...props}
          />
        </div>
        {error && (
          <p style={{ color: '#e53e3e', fontSize: '13px', margin: '4px 0 0', fontFamily: 'var(--font-dm, sans-serif)' }}>
            {error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';
