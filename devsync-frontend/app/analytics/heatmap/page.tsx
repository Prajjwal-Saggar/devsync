"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useHeatmapReport } from '@/hooks/useAnalytics';
import { format, subDays } from 'date-fns';
import { HeatmapGrid } from '@/components/analytics/HeatmapGrid';
import { Activity, BarChart2 } from 'lucide-react';

const inputBase: React.CSSProperties = {
  width: '100%', boxSizing: 'border-box',
  background: '#0a0a0f', border: '1px solid #1e1e2e',
  borderRadius: '10px', padding: '10px 14px',
  color: '#F6F7FF', fontSize: '14px',
  fontFamily: 'var(--font-dm, sans-serif)',
  outline: 'none', transition: 'border-color 0.2s',
  colorScheme: 'dark' as any,
};

const labelStyle: React.CSSProperties = {
  display: 'block', color: '#7b7da8', fontSize: '12px',
  fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500,
  marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em',
};

export default function HeatmapPage() {
  const { isTeamLead, isAdmin, isLoading: isAuthLoading } = useAuth();
  const router = useRouter();

  const [teamName, setTeamName] = useState('');
  const [fromDate, setFromDate] = useState(format(subDays(new Date(), 14), 'yyyy-MM-dd'));
  const [toDate, setToDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const heatmapMutation = useHeatmapReport();

  useEffect(() => {
    if (!isAuthLoading && !isTeamLead && !isAdmin) router.push('/dashboard');
  }, [isAuthLoading, isTeamLead, isAdmin, router]);

  if (isAuthLoading || (!isTeamLead && !isAdmin)) return null;

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    heatmapMutation.mutate({ teamName, from: fromDate, to: toDate });
  };

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 28px 0', fontWeight: 700 }}>
        Team Heatmap
      </h1>

      {/* Filter Card */}
      <div style={{ background: 'linear-gradient(145deg, #16161f, #111118)', border: '1px solid #1e1e2e', borderRadius: '16px', padding: '24px', marginBottom: '28px' }}>
        <form onSubmit={handleGenerate}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'flex-end' }}>
            <div style={{ flex: '1 1 120px' }}>
              <label style={labelStyle}>Team Name</label>
              <input type="text" value={teamName} onChange={e => setTeamName(e.target.value)}
                placeholder="e.g. alpha" required suppressHydrationWarning
                style={inputBase}
                onFocus={e => e.target.style.borderColor = '#26187D'}
                onBlur={e => e.target.style.borderColor = '#1e1e2e'}
              />
            </div>
            <div style={{ flex: '1 1 120px' }}>
              <label style={labelStyle}>From Date</label>
              <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)}
                required suppressHydrationWarning style={inputBase}
                onFocus={e => e.target.style.borderColor = '#26187D'}
                onBlur={e => e.target.style.borderColor = '#1e1e2e'}
              />
            </div>
            <div style={{ flex: '1 1 120px' }}>
              <label style={labelStyle}>To Date</label>
              <input type="date" value={toDate} onChange={e => setToDate(e.target.value)}
                required suppressHydrationWarning style={inputBase}
                onFocus={e => e.target.style.borderColor = '#26187D'}
                onBlur={e => e.target.style.borderColor = '#1e1e2e'}
              />
            </div>
            <button
              type="submit"
              disabled={heatmapMutation.isPending}
              style={{
                height: '42px', padding: '0 22px',
                background: 'linear-gradient(135deg, #26187D, #3420a8)',
                border: 'none', borderRadius: '10px',
                color: '#F6F7FF', fontSize: '14px',
                fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600,
                cursor: heatmapMutation.isPending ? 'not-allowed' : 'pointer',
                whiteSpace: 'nowrap', boxShadow: '0 4px 16px rgba(38,24,125,0.35)',
                display: 'flex', alignItems: 'center', gap: '6px',
                opacity: heatmapMutation.isPending ? 0.7 : 1,
              }}
            >
              <BarChart2 size={15} />
              {heatmapMutation.isPending ? 'Generating…' : 'Generate'}
            </button>
          </div>
        </form>
      </div>

      {heatmapMutation.isError && (
        <div style={{ padding: '14px 18px', background: 'rgba(229,62,62,0.08)', border: '1px solid rgba(229,62,62,0.25)', color: '#e53e3e', borderRadius: '12px', marginBottom: '24px', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '14px' }}>
          Failed to load heatmap. Check team name and date range.
        </div>
      )}

      {heatmapMutation.data ? (
        <div style={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: '16px', padding: '28px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(38,24,125,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <h3 style={{ fontSize: '18px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 24px 0' }}>Consistency Graph</h3>
          <HeatmapGrid data={heatmapMutation.data} />
        </div>
      ) : !heatmapMutation.isPending && (
        <div style={{ background: '#16161f', border: '1px dashed #1e1e2e', borderRadius: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '56px 24px', textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#111118', border: '1px solid #1e1e2e', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Activity size={24} style={{ color: '#7b7da8' }} />
            </div>
            <h3 style={{ fontSize: '19px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 8px 0' }}>Generate Heatmap</h3>
            <p style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '14px', margin: 0, maxWidth: '340px', lineHeight: 1.6 }}>
              Enter a team name and date range to visualize standup consistency over time.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
