"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useWeeklySummaryReport } from '@/hooks/useAnalytics';
import { format, subDays } from 'date-fns';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart2, CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';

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

export default function SprintSummaryPage() {
  const { isTeamLead, isAdmin, isLoading: isAuthLoading } = useAuth();
  const router = useRouter();

  const [teamName, setTeamName] = useState('');
  const [fromDate, setFromDate] = useState(format(subDays(new Date(), 7), 'yyyy-MM-dd'));
  const [toDate, setToDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const summaryMutation = useWeeklySummaryReport();

  useEffect(() => {
    if (!isAuthLoading && !isTeamLead && !isAdmin) router.push('/dashboard');
  }, [isAuthLoading, isTeamLead, isAdmin, router]);

  if (isAuthLoading || (!isTeamLead && !isAdmin)) return null;

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    summaryMutation.mutate({ teamName, from: fromDate, to: toDate });
  };

  const data = summaryMutation.data;
  const chartData = data ? Object.entries(data.standupCountPerMember).map(([name, count]) => ({ name, count })) : [];

  const card: React.CSSProperties = {
    background: '#111118', border: '1px solid #1e1e2e', borderRadius: '14px', padding: '22px 24px',
  };

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 28px 0', fontWeight: 700 }}>
        Sprint Summary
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
              disabled={summaryMutation.isPending}
              style={{
                height: '42px', padding: '0 22px',
                background: 'linear-gradient(135deg, #26187D, #3420a8)',
                border: 'none', borderRadius: '10px',
                color: '#F6F7FF', fontSize: '14px',
                fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600,
                cursor: summaryMutation.isPending ? 'not-allowed' : 'pointer',
                whiteSpace: 'nowrap', boxShadow: '0 4px 16px rgba(38,24,125,0.35)',
                display: 'flex', alignItems: 'center', gap: '6px',
                opacity: summaryMutation.isPending ? 0.7 : 1,
              }}
            >
              <BarChart2 size={15} />
              {summaryMutation.isPending ? 'Generating…' : 'Generate'}
            </button>
          </div>
        </form>
      </div>

      {summaryMutation.isError && (
        <div style={{ padding: '14px 18px', background: 'rgba(229,62,62,0.08)', border: '1px solid rgba(229,62,62,0.25)', color: '#e53e3e', borderRadius: '12px', marginBottom: '24px', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '14px' }}>
          Failed to load summary. Check team name and date range.
        </div>
      )}

      {data ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', animation: 'fadeIn 0.3s ease' }}>
          {/* Stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '14px' }}>
            {[
              { label: 'Team', value: data.teamName, small: true },
              { label: 'Period', value: `${format(new Date(data.weekStart), 'MMM d')} – ${format(new Date(data.weekEnd), 'MMM d')}`, small: true },
              { label: 'Total Standups', value: String(data.totalStandups), color: '#1D9E75' },
              { label: 'Members', value: String(data.totalMembers) },
            ].map(s => (
              <div key={s.label} style={card}>
                <div style={{ color: '#7b7da8', fontSize: '11px', fontFamily: 'var(--font-dm, sans-serif)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>{s.label}</div>
                <div style={{ fontSize: s.small ? '16px' : '30px', fontFamily: 'var(--font-neue, sans-serif)', color: s.color || '#F6F7FF', fontWeight: 700, wordBreak: 'break-word' }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Chart + details grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {/* Bar chart */}
            <div style={card}>
              <h3 style={{ fontSize: '16px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 20px 0' }}>Standups per Member</h3>
              <div style={{ height: '260px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 0, right: 0, left: -22, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" vertical={false} />
                    <XAxis dataKey="name" stroke="#7b7da8" tick={{ fill: '#7b7da8', fontSize: 11, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
                    <YAxis stroke="#7b7da8" tick={{ fill: '#7b7da8', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ fill: '#16161f' }} contentStyle={{ backgroundColor: '#111118', borderColor: '#1e1e2e', borderRadius: '10px', color: '#F6F7FF', fontFamily: 'DM Sans', fontSize: '13px' }} />
                    <Bar dataKey="count" fill="#26187D" radius={[4, 4, 0, 0]} activeBar={{ fill: '#3420a8' }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Key activities + blockers */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={card}>
                <h3 style={{ fontSize: '16px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 14px 0' }}>Key Activities</h3>
                {data.keyActivities.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {data.keyActivities.map((activity, idx) => {
                      const [name, text] = activity.split(': ');
                      return (
                        <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                          <CheckCircle style={{ color: '#1D9E75', flexShrink: 0, marginTop: '1px' }} size={15} />
                          <div style={{ fontFamily: 'var(--font-dm, sans-serif)', fontSize: '13px', color: '#c8cae8', lineHeight: 1.5 }}>
                            <strong style={{ color: '#F6F7FF' }}>{name}</strong>{text ? `: ${text}` : ''}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '13px' }}>No activities recorded.</div>
                )}
              </div>

              {data.unresolvedBlockers.length > 0 && (
                <div style={{ ...card, background: 'rgba(186,117,23,0.05)', border: '1px solid rgba(186,117,23,0.2)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                    <AlertTriangle style={{ color: '#BA7517' }} size={16} />
                    <h3 style={{ fontSize: '16px', fontFamily: 'var(--font-neue, sans-serif)', color: '#BA7517', margin: 0 }}>Unresolved Blockers</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {data.unresolvedBlockers.map((b, i) => (
                      <div key={i} style={{ display: 'flex', gap: '10px' }}>
                        <AlertCircle style={{ color: '#BA7517', flexShrink: 0, marginTop: '1px' }} size={14} />
                        <span style={{ color: '#BA7517', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '13px', lineHeight: 1.5 }}>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : !summaryMutation.isPending && (
        <div style={{ background: '#16161f', border: '1px dashed #1e1e2e', borderRadius: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '56px 24px', textAlign: 'center' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#111118', border: '1px solid #1e1e2e', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <BarChart2 size={24} style={{ color: '#7b7da8' }} />
            </div>
            <h3 style={{ fontSize: '19px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 8px 0' }}>Generate Sprint Summary</h3>
            <p style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '14px', margin: 0, maxWidth: '340px', lineHeight: 1.6 }}>
              Enter a team name and date range to see a summary of the sprint.
            </p>
          </div>
        </div>
      )}

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
    </div>
  );
}
