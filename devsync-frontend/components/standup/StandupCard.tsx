import React from 'react';
import { StandupResponse } from '@/types';
import { format, parseISO } from 'date-fns';
import { AlertTriangle } from 'lucide-react';

interface StandupCardProps {
  standup: StandupResponse;
  showUser?: boolean;
}

export function StandupCard({ standup, showUser = false }: StandupCardProps) {
  const dateFormatted = format(parseISO(standup.standupDate), 'EEE, MMM d');

  return (
    <div
      style={{
        background: 'linear-gradient(145deg, #16161f, #111118)',
        border: '1px solid #1e1e2e', borderRadius: '14px', padding: '20px 24px',
        transition: 'all 0.2s',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(38,24,125,0.35)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px rgba(38,24,125,0.15)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = '#1e1e2e';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '13px', color: '#7b7da8' }}>
            {dateFormatted}
          </span>
          <span style={{ padding: '3px 10px', background: 'rgba(38,24,125,0.2)', color: '#c8cae8', borderRadius: '6px', fontSize: '12px', fontFamily: 'var(--font-mono, monospace)' }}>
            {standup.teamName}
          </span>
          {showUser && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingLeft: '10px', borderLeft: '1px solid #1e1e2e' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(38,24,125,0.4)', color: '#c8cae8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 600 }}>
                {standup.userName[0]}
              </div>
              <span style={{ fontSize: '13px', fontFamily: 'var(--font-dm, sans-serif)', color: '#c8cae8', fontWeight: 500 }}>
                {standup.userName}
              </span>
            </span>
          )}
        </div>
        <span style={{ padding: '3px 10px', background: 'rgba(29,158,117,0.15)', color: '#1D9E75', borderRadius: '6px', fontSize: '11px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {standup.status}
        </span>
      </div>

      {/* Body */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {[
          { label: 'Yesterday', text: standup.didYesterday },
          { label: 'Today', text: standup.doingToday },
        ].map(col => (
          <div key={col.label}>
            <div style={{ color: '#7b7da8', fontSize: '11px', fontFamily: 'var(--font-dm, sans-serif)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
              {col.label}
            </div>
            <div style={{ color: '#F6F7FF', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)', lineHeight: 1.6 }}>
              {col.text}
            </div>
          </div>
        ))}
      </div>

      {/* Blockers */}
      {standup.blockers && (
        <div style={{
          marginTop: '16px', padding: '12px 16px',
          background: 'rgba(186,117,23,0.08)', border: '1px solid rgba(186,117,23,0.2)',
          borderRadius: '10px', display: 'flex', gap: '10px', alignItems: 'flex-start',
        }}>
          <AlertTriangle style={{ color: '#BA7517', flexShrink: 0, marginTop: '1px' }} size={16} />
          <div>
            <div style={{ color: '#BA7517', fontSize: '11px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>Blocker</div>
            <div style={{ color: '#BA7517', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)' }}>{standup.blockers}</div>
          </div>
        </div>
      )}
    </div>
  );
}
