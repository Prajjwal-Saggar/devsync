"use client";

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useTeamStandups } from '@/hooks/useStandups';
import { format } from 'date-fns';
import { StandupCard } from '@/components/standup/StandupCard';
import { AlertTriangle, User, Search } from 'lucide-react';

const filterCard: React.CSSProperties = {
  background: 'linear-gradient(145deg, #16161f, #111118)',
  border: '1px solid #1e1e2e', borderRadius: '16px', padding: '24px',
  marginBottom: '28px',
};

const inputBase: React.CSSProperties = {
  width: '100%', boxSizing: 'border-box',
  background: '#0a0a0f', border: '1px solid #1e1e2e',
  borderRadius: '10px', padding: '10px 14px',
  color: '#F6F7FF', fontSize: '14px',
  fontFamily: 'var(--font-dm, sans-serif)',
  outline: 'none', transition: 'border-color 0.2s',
};

export default function TeamFeedPage() {
  const { isTeamLead, isAdmin, isLoading: isAuthLoading } = useAuth();
  const router = useRouter();

  const [teamName, setTeamName] = useState('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [queryTeam, setQueryTeam] = useState('');
  const [queryDate, setQueryDate] = useState('');

  const { data: teamData, isLoading: isDataLoading, isError } = useTeamStandups(queryTeam, queryDate);

  useEffect(() => {
    if (!isAuthLoading && !isTeamLead && !isAdmin) {
      router.push('/dashboard');
    }
  }, [isAuthLoading, isTeamLead, isAdmin, router]);

  if (isAuthLoading || (!isTeamLead && !isAdmin)) return null;

  const handleLoadFeed = (e: React.FormEvent) => {
    e.preventDefault();
    setQueryTeam(teamName);
    setQueryDate(date);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 28px 0', fontWeight: 700 }}>
        Team Feed
      </h1>

      {/* Filter Card */}
      <div style={filterCard}>
        <form onSubmit={handleLoadFeed}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'flex-end' }}>
            <div style={{ flex: '1 1 120px' }}>
              <label style={{ display: 'block', color: '#7b7da8', fontSize: '12px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Team Name
              </label>
              <input
                type="text"
                value={teamName}
                onChange={e => setTeamName(e.target.value)}
                placeholder="e.g. alpha"
                required
                suppressHydrationWarning
                style={inputBase}
                onFocus={e => e.target.style.borderColor = '#26187D'}
                onBlur={e => e.target.style.borderColor = '#1e1e2e'}
              />
            </div>
            <div style={{ flex: '1 1 140px' }}>
              <label style={{ display: 'block', color: '#7b7da8', fontSize: '12px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
                suppressHydrationWarning
                style={{ ...inputBase, colorScheme: 'dark' }}
                onFocus={e => e.target.style.borderColor = '#26187D'}
                onBlur={e => e.target.style.borderColor = '#1e1e2e'}
              />
            </div>
            <button
              type="submit"
              disabled={isDataLoading && !!queryTeam}
              style={{
                height: '42px', padding: '0 22px',
                background: 'linear-gradient(135deg, #26187D, #3420a8)',
                border: 'none', borderRadius: '10px',
                color: '#F6F7FF', fontSize: '14px',
                fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600,
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
                whiteSpace: 'nowrap', boxShadow: '0 4px 16px rgba(38,24,125,0.35)',
                transition: 'all 0.18s',
              }}
            >
              <Search size={15} />
              Load Feed
            </button>
          </div>
        </form>
      </div>

      {isError && (
        <div style={{ padding: '14px 18px', background: 'rgba(229,62,62,0.08)', border: '1px solid rgba(229,62,62,0.25)', color: '#e53e3e', borderRadius: '12px', marginBottom: '24px', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '14px' }}>
          Failed to load team feed. Check the team name is correct.
        </div>
      )}

      {isDataLoading && queryTeam && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '48px' }}>
          <div style={{ width: '32px', height: '32px', border: '3px solid #1e1e2e', borderTop: '3px solid #26187D', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      )}

      {teamData && !isDataLoading && (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '14px', marginBottom: '28px' }}>
            {[
              { label: 'Team', value: teamData.teamName, small: true },
              { label: 'Date', value: teamData.date, small: true },
              { label: 'Posted', value: String(teamData.submittedCount), color: '#1D9E75' },
              { label: 'Missing', value: String(teamData.totalMembers - teamData.submittedCount), color: '#BA7517' },
            ].map(s => (
              <div key={s.label} style={{ background: '#16161f', border: '1px solid #1e1e2e', borderRadius: '14px', padding: '18px 20px' }}>
                <div style={{ color: '#7b7da8', fontSize: '11px', fontFamily: 'var(--font-dm, sans-serif)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>{s.label}</div>
                <div style={{ fontSize: s.small ? '17px' : '32px', fontFamily: 'var(--font-neue, sans-serif)', color: s.color || '#F6F7FF', fontWeight: 700, wordBreak: 'break-word' }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Missing */}
          {(teamData.missingMembers ?? []).length > 0 && (
            <div style={{ marginBottom: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <AlertTriangle style={{ color: '#BA7517' }} size={18} />
                <h3 style={{ fontSize: '17px', fontFamily: 'var(--font-neue, sans-serif)', color: '#BA7517', margin: 0 }}>Haven't posted yet</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px' }}>
                {(teamData.missingMembers ?? []).map(email => (
                  <div key={email} style={{ background: 'rgba(186,117,23,0.08)', border: '1px solid rgba(186,117,23,0.2)', borderRadius: '12px', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <User style={{ color: '#BA7517', flexShrink: 0 }} size={18} />
                    <span style={{ fontFamily: 'var(--font-dm, sans-serif)', fontSize: '13px', color: '#c8cae8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{email}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Standups */}
          <h3 style={{ fontSize: '18px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 14px 0' }}>Posted Standups</h3>
          {(teamData.standups ?? []).length === 0 ? (
            <div style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '14px', padding: '24px', background: '#16161f', borderRadius: '14px', textAlign: 'center' }}>No standups posted for this date.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {(teamData.standups ?? []).map(s => <StandupCard key={s.id} standup={s} showUser />)}
            </div>
          )}
        </div>
      )}

      {!teamData && !isDataLoading && !isError && (
        <div style={{ padding: '60px 24px', textAlign: 'center', background: '#16161f', border: '1px dashed #1e1e2e', borderRadius: '16px', color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '15px' }}>
          Enter a team name above to view their daily standups and blockers.
        </div>
      )}

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
    </div>
  );
}
