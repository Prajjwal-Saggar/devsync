"use client";

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useMyStandups, useTodayStandup } from '@/hooks/useStandups';
import { format, parseISO, isToday, subDays, differenceInCalendarDays } from 'date-fns';
import { CheckCircle2, ArrowRight, Clock, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { StandupCard } from '@/components/standup/StandupCard';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const { user } = useAuth();
  const { data: myStandups, isLoading: isLoadingHistory } = useMyStandups();
  const { data: todayStandup, isLoading: isLoadingToday } = useTodayStandup();

  const calculateStreak = () => {
    if (!myStandups || myStandups.length === 0) return 0;
    const sortedDates = myStandups.map(s => s.standupDate).sort().reverse();
    let streak = 0;
    let checkDate = new Date();
    for (const dateStr of sortedDates) {
      const date = parseISO(dateStr);
      // Roll back checkDate past weekends to find the last expected workday
      let adjustedCheck = new Date(checkDate);
      while (adjustedCheck.getDay() === 0 || adjustedCheck.getDay() === 6) {
        adjustedCheck = subDays(adjustedCheck, 1);
      }
      const diff = differenceInCalendarDays(adjustedCheck, date);
      if (diff <= 1) { streak++; checkDate = date; }
      else break;
    }
    return streak;
  };

  const getWeekCount = () => {
    if (!myStandups) return 0;
    const cutoff = subDays(new Date(), 7);
    return myStandups.filter(s => parseISO(s.standupDate) >= cutoff).length;
  };

  const streak = calculateStreak();
  const weekCount = getWeekCount();
  const recentTeam = myStandups?.[0]?.teamName;

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const card: React.CSSProperties = {
    background: 'linear-gradient(145deg, #16161f, #111118)',
    border: '1px solid #1e1e2e', borderRadius: '16px', padding: '24px',
    transition: 'all 0.2s',
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 6px 0', fontWeight: 700 }}>
          {getGreeting()}, {user?.name.split(' ')[0]} 👋
        </h1>
        <p style={{ color: '#7b7da8', fontFamily: 'var(--font-mono, monospace)', fontSize: '14px', margin: 0 }}>
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </p>
      </motion.div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          {
            label: 'Current Streak',
            value: `${streak} 🔥`,
            sub: 'consecutive days',
          },
          {
            label: 'This Week',
            value: `${weekCount} / 5`,
            sub: `${Math.round((weekCount / 5) * 100)}% completion`,
            progress: weekCount / 5,
          },
          {
            label: 'Team',
            value: recentTeam || '—',
            sub: recentTeam ? 'active team' : 'Post your first standup',
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            style={{ ...card, cursor: 'default' }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px rgba(38,24,125,0.25)'}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = 'none'}
          >
            <div style={{ color: '#7b7da8', fontSize: '12px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
              {stat.label}
            </div>
            <div style={{ fontSize: '36px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', fontWeight: 700, lineHeight: 1, marginBottom: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {stat.value}
            </div>
            <div style={{ color: '#7b7da8', fontSize: '13px', fontFamily: 'var(--font-dm, sans-serif)' }}>{stat.sub}</div>
            {stat.progress !== undefined && (
              <div style={{ marginTop: '12px', height: '4px', background: '#1e1e2e', borderRadius: '999px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${Math.min(100, stat.progress * 100)}%`, background: 'linear-gradient(90deg, #26187D, #3420a8)', borderRadius: '999px', transition: 'width 0.5s' }} />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Today's Status */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ marginBottom: '32px' }}>
        {isLoadingToday ? (
          <div style={{ ...card, height: '160px', animation: 'pulse 1.5s ease-in-out infinite' }} />
        ) : todayStandup ? (
          <div style={{ ...card, border: '1px solid rgba(29,158,117,0.25)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <CheckCircle2 style={{ color: '#1D9E75', flexShrink: 0 }} size={24} />
              <h2 style={{ fontSize: '20px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: 0 }}>
                Standup posted ✓
              </h2>
              {todayStandup.blockers && (
                <span style={{ marginLeft: 'auto', padding: '4px 12px', background: 'rgba(186,117,23,0.15)', color: '#BA7517', borderRadius: '999px', fontSize: '12px', fontWeight: 600, fontFamily: 'var(--font-dm, sans-serif)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <AlertTriangle size={12} /> Has blocker
                </span>
              )}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {[
                { label: 'Yesterday', text: todayStandup.didYesterday },
                { label: 'Today', text: todayStandup.doingToday },
              ].map(col => (
                <div key={col.label}>
                  <div style={{ color: '#7b7da8', fontSize: '11px', fontFamily: 'var(--font-dm, sans-serif)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>{col.label}</div>
                  <div style={{ color: '#c8cae8', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)', lineHeight: 1.6 }}>{col.text}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{
            background: 'linear-gradient(135deg, #26187D 0%, #3420a8 100%)',
            borderRadius: '16px', padding: '32px 36px',
            border: '1px solid rgba(52,32,168,0.5)',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
            <h2 style={{ fontSize: '24px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 8px 0', position: 'relative' }}>
              Haven't posted today yet
            </h2>
            <p style={{ color: 'rgba(246,247,255,0.7)', fontFamily: 'var(--font-dm, sans-serif)', margin: '0 0 24px 0', fontSize: '15px', position: 'relative' }}>
              Post your standup to keep the team in sync and maintain your streak.
            </p>
            <Link href="/dashboard/standup" style={{ textDecoration: 'none', position: 'relative' }}>
              <button style={{
                padding: '10px 20px', background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(246,247,255,0.2)',
                borderRadius: '10px', color: '#F6F7FF', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)',
                fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget).style.background = 'rgba(0,0,0,0.4)'}
                onMouseLeave={e => (e.currentTarget).style.background = 'rgba(0,0,0,0.25)'}
              >
                Post Now <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        )}
      </motion.div>

      {/* Recent Activity */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '20px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: 0 }}>
            Recent Activity
          </h2>
          <Link href="/dashboard/history" style={{ textDecoration: 'none', color: '#c8cae8', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {isLoadingHistory ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[1, 2].map(i => <div key={i} style={{ height: '120px', background: '#16161f', borderRadius: '16px', border: '1px solid #1e1e2e' }} />)}
          </div>
        ) : myStandups && myStandups.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {myStandups.slice(0, 5).map((standup, i) => (
              <motion.div key={standup.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}>
                <StandupCard standup={standup} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '48px 24px', background: '#16161f', borderRadius: '16px', border: '1px dashed #1e1e2e' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#111118', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Clock style={{ color: '#7b7da8' }} size={24} />
            </div>
            <div style={{ color: '#F6F7FF', fontFamily: 'var(--font-neue, sans-serif)', fontSize: '18px', marginBottom: '8px' }}>No activity yet</div>
            <div style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '14px', marginBottom: '20px' }}>Post your first standup to start tracking your progress.</div>
            <Link href="/dashboard/standup" style={{ textDecoration: 'none' }}>
              <button style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #26187D, #3420a8)', border: 'none', borderRadius: '10px', color: '#F6F7FF', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600, cursor: 'pointer' }}>
                Post your first standup
              </button>
            </Link>
          </div>
        )}
      </div>

      <style>{`@keyframes pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.5 } }`}</style>
    </div>
  );
}
