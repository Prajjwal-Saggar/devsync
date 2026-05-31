"use client";

import React from 'react';
import { useMyStandups } from '@/hooks/useStandups';
import { StandupCard } from '@/components/standup/StandupCard';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { format, parseISO, startOfWeek, endOfWeek } from 'date-fns';
import { StandupResponse } from '@/types';
import { motion } from 'framer-motion';

export default function HistoryPage() {
  const { data: myStandups, isLoading } = useMyStandups();

  const groupStandupsByWeek = (standups: StandupResponse[]) => {
    const grouped: Record<string, StandupResponse[]> = {};
    standups.forEach(standup => {
      const date = parseISO(standup.standupDate);
      const start = startOfWeek(date, { weekStartsOn: 1 });
      const end = endOfWeek(date, { weekStartsOn: 1 });
      const weekLabel = `Week of ${format(start, 'MMM d')} – ${format(end, 'MMM d')}`;
      if (!grouped[weekLabel]) grouped[weekLabel] = [];
      grouped[weekLabel].push(standup);
    });
    return grouped;
  };

  if (isLoading) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ height: '40px', width: '200px', background: '#16161f', borderRadius: '10px', marginBottom: '28px' }} />
        {[1, 2].map(i => (
          <div key={i} style={{ marginBottom: '28px' }}>
            <div style={{ height: '20px', width: '160px', background: '#16161f', borderRadius: '8px', marginBottom: '14px' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[1, 2].map(j => (
                <div key={j} style={{ height: '120px', background: '#16161f', borderRadius: '14px' }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!myStandups || myStandups.length === 0) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 28px 0', fontWeight: 700 }}>My History</h1>
        <div style={{ background: '#16161f', border: '1px dashed #1e1e2e', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '72px 24px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#111118', border: '1px solid #1e1e2e', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
            <Plus size={28} style={{ color: '#7b7da8' }} />
          </div>
          <h3 style={{ fontSize: '22px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 8px 0', fontWeight: 600 }}>No standups yet</h3>
          <p style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '15px', margin: '0 0 28px 0', maxWidth: '360px', lineHeight: 1.6 }}>
            Post your first standup to start tracking your history.
          </p>
          <Link href="/dashboard/standup" style={{ textDecoration: 'none' }}>
            <button style={{
              padding: '11px 24px',
              background: 'linear-gradient(135deg, #26187D, #3420a8)',
              border: 'none', borderRadius: '10px',
              color: '#F6F7FF', fontSize: '14px',
              fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600,
              cursor: 'pointer', boxShadow: '0 4px 16px rgba(38,24,125,0.35)',
            }}>
              Post your first one!
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const groupedStandups = groupStandupsByWeek(myStandups);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '28px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: 0, fontWeight: 700 }}>
          My History
        </h1>
        <span style={{
          padding: '4px 12px', background: 'rgba(38,24,125,0.2)',
          color: '#c8cae8', fontFamily: 'var(--font-mono, monospace)',
          fontSize: '13px', borderRadius: '999px',
          border: '1px solid rgba(38,24,125,0.3)',
        }}>
          {myStandups.length} total
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {Object.entries(groupedStandups).map(([weekLabel, standups], wi) => (
          <motion.div key={weekLabel} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: wi * 0.06 }}>
            <div style={{
              fontSize: '13px', fontFamily: 'var(--font-dm, sans-serif)',
              color: '#7b7da8', fontWeight: 600, marginBottom: '12px',
              textTransform: 'uppercase', letterSpacing: '0.08em',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <span>{weekLabel}</span>
              <div style={{ flex: 1, height: '1px', background: '#1e1e2e' }} />
              <span style={{ fontSize: '12px', color: '#3420a8' }}>{standups.length} standup{standups.length !== 1 ? 's' : ''}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {standups.map(standup => (
                <StandupCard key={standup.id} standup={standup} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
