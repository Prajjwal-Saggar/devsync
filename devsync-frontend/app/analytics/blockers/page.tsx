"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useBlockersReport } from '@/hooks/useAnalytics';
import { format, subDays } from 'date-fns';
import { BlockerBarChart } from '@/components/analytics/BlockerBarChart';
import { AlertTriangle, User } from 'lucide-react';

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

const card: React.CSSProperties = {
  background: '#111118', border: '1px solid #1e1e2e', borderRadius: '14px', padding: '22px 24px',
};

export default function BlockersPage() {
  const { isTeamLead, isAdmin, isLoading: isAuthLoading } = useAuth();
  const router = useRouter();

  const [teamName, setTeamName] = useState('');
  const [fromDate, setFromDate] = useState(format(subDays(new Date(), 14), 'yyyy-MM-dd'));
  const [toDate, setToDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const blockersMutation = useBlockersReport();

  useEffect(() => {
    if (!isAuthLoading && !isTeamLead && !isAdmin) router.push('/dashboard');
  }, [isAuthLoading, isTeamLead, isAdmin, router]);

  if (isAuthLoading || (!isTeamLead && !isAdmin)) return null;

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    blockersMutation.mutate({ teamName, from: fromDate, to: toDate });
  };

  const data = blockersMutation.data;

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 28px 0', fontWeight: 700 }}>
        Blockers Analysis
      </h1>

      {/* Filter Card */}
      <div style={{ background: 'linear-gradient(145deg, #16161f, #111118)', border: '1px solid #1e1e2e', borderRadius: '16px', padding: '24px', marginBottom: '28px' }}>
        <form onSubmit={handleGenerate}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'flex-end' }}>
            <div style={{ flex: '1 1 120px' }}>
              <label style={labelStyle}>Team Name</label>
              <input type="text" value={teamName} onChange={e => setTeamName(e.target.value)}
                placeholder="e.g. alpha" required suppressHydrationWarning style={inputBase}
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
              disabled={blockersMutation.isPending}
              style={{
                height: '42px', padding: '0 22px',
                background: 'linear-gradient(135deg, #26187D, #3420a8)',
                border: 'none', borderRadius: '10px',
                color: '#F6F7FF', fontSize: '14px',
                fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600,
                cursor: blockersMutation.isPending ? 'not-allowed' : 'pointer',
                whiteSpace: 'nowrap', boxShadow: '0 4px 16px rgba(38,24,125,0.35)',
                display: 'flex', alignItems: 'center', gap: '6px',
                opacity: blockersMutation.isPending ? 0.7 : 1,
              }}
            >
              <AlertTriangle size={15} />
              {blockersMutation.isPending ? 'Generating…' : 'Generate'}
            </button>
          </div>
        </form>
      </div>

      {blockersMutation.isError && (
        <div style={{ padding: '14px 18px', background: 'rgba(229,62,62,0.08)', border: '1px solid rgba(229,62,62,0.25)', color: '#e53e3e', borderRadius: '12px', marginBottom: '24px', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '14px' }}>
          Failed to load blockers data. Check team name and date range.
        </div>
      )}

      {data ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', animation: 'fadeIn 0.3s ease' }}>
          {/* Hero + stats */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #26187D 0%, #3420a8 100%)',
              borderRadius: '14px', padding: '28px 32px',
              border: '1px solid rgba(52,32,168,0.5)', position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '150px', height: '150px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
              <div style={{ color: 'rgba(246,247,255,0.6)', fontSize: '12px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>Most Blocked Member</div>
              <div style={{ fontSize: '26px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', fontWeight: 700, marginBottom: '4px' }}>
                {data.mostBlockedMember || '—'}
              </div>
              <div style={{ color: 'rgba(246,247,255,0.5)', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '13px' }}>Needs support and unblocking</div>
            </div>
            <div style={{ display: 'flex', flex: '1 1 200px', gap: '14px' }}>
              <div style={{ ...card, textAlign: 'center', flex: 1, minWidth: '130px' }}>
                <div style={{ color: '#7b7da8', fontSize: '11px', fontFamily: 'var(--font-dm, sans-serif)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Total Blockers</div>
                <div style={{ fontSize: '36px', fontFamily: 'var(--font-neue, sans-serif)', color: '#BA7517', fontWeight: 700 }}>{data.totalBlockers}</div>
              </div>
              <div style={{ ...card, textAlign: 'center', flex: 1, minWidth: '130px' }}>
                <div style={{ color: '#7b7da8', fontSize: '11px', fontFamily: 'var(--font-dm, sans-serif)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>Affected</div>
                <div style={{ fontSize: '36px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', fontWeight: 700 }}>{Object.keys(data.blockerCountPerMember).length}</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {/* Chart */}
            <div style={card}>
              <h3 style={{ fontSize: '16px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 20px 0' }}>Blocker Frequency</h3>
              <BlockerBarChart data={data.blockerCountPerMember} />
            </div>

            {/* All blockers list */}
            <div style={card}>
              <h3 style={{ fontSize: '16px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 16px 0' }}>All Blockers</h3>
              {data.allBlockers.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '300px', overflowY: 'auto' }}>
                  {data.allBlockers.map((blocker, idx) => {
                    const [name, text] = blocker.split(': ');
                    return (
                      <div key={idx} style={{
                        borderLeft: '3px solid #BA7517', borderRadius: '0 8px 8px 0',
                        background: 'rgba(186,117,23,0.06)', padding: '10px 14px',
                      }}>
                        <div style={{ fontFamily: 'var(--font-dm, sans-serif)', fontSize: '12px', fontWeight: 600, color: '#F6F7FF', marginBottom: '2px' }}>{name}</div>
                        <div style={{ fontFamily: 'var(--font-dm, sans-serif)', fontSize: '13px', color: '#c8cae8', lineHeight: 1.5 }}>{text || blocker}</div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '13px' }}>No blockers in this period.</div>
              )}
            </div>
          </div>
        </div>
      ) : !blockersMutation.isPending && (
        <div style={{ background: '#16161f', border: '1px dashed #1e1e2e', borderRadius: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '56px 24px', textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#111118', border: '1px solid #1e1e2e', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <AlertTriangle size={24} style={{ color: '#7b7da8' }} />
            </div>
            <h3 style={{ fontSize: '19px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 8px 0' }}>Generate Blockers Report</h3>
            <p style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '14px', margin: 0, maxWidth: '340px', lineHeight: 1.6 }}>
              Enter a team name and date range to analyze blockers affecting your team.
            </p>
          </div>
        </div>
      )}

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
    </div>
  );
}
