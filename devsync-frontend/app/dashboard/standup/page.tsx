"use client";

import React, { useState, useEffect } from 'react';
import { useTodayStandup, usePostStandup, useMyStandups } from '@/hooks/useStandups';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const inputStyle: React.CSSProperties = {
  width: '100%', boxSizing: 'border-box',
  background: '#16161f', border: '1px solid #1e1e2e',
  borderRadius: '12px', padding: '12px 16px',
  color: '#F6F7FF', fontSize: '15px',
  fontFamily: 'var(--font-dm, sans-serif)',
  outline: 'none', transition: 'border-color 0.2s',
  resize: 'vertical' as const,
};

export default function PostStandupPage() {
  const router = useRouter();
  const { data: todayStandup, isLoading: isLoadingToday } = useTodayStandup();
  const { data: myStandups } = useMyStandups();
  const postMutation = usePostStandup();

  const [didYesterday, setDidYesterday] = useState('');
  const [doingToday, setDoingToday] = useState('');
  const [hasBlocker, setHasBlocker] = useState(false);
  const [blockers, setBlockers] = useState('');
  const [teamName, setTeamName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (myStandups && myStandups.length > 0 && !teamName) {
      setTeamName(myStandups[0].teamName);
    }
  }, [myStandups]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    // Only send blockers if explicitly checked, otherwise null
    const finalBlockers = hasBlocker && blockers.trim() ? blockers.trim() : null;
    
    postMutation.mutate(
      { didYesterday, doingToday, teamName, blockers: finalBlockers },
      {
        onSuccess: () => {
          toast.success('Standup posted! Keep it up 🔥');
          setTimeout(() => router.push('/dashboard'), 1500);
        },
        onError: (error: any) => {
          if (error.response?.data?.error) {
            toast.error(error.response.data.error);
          } else if (error.response?.data) {
            setErrors(error.response.data);
          } else {
            toast.error('Failed to post standup.');
          }
        },
      }
    );
  };

  if (isLoadingToday) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '50vh' }}>
        <div style={{ width: '32px', height: '32px', border: '3px solid #1e1e2e', borderTop: '3px solid #26187D', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (todayStandup) {
    return (
      <div style={{ maxWidth: '560px', margin: '0 auto', padding: '40px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}>
          <CheckCircle2 style={{ color: '#1D9E75', marginBottom: '20px' }} size={80} />
        </motion.div>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 10px 0' }}>Already posted today!</h1>
        <p style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '16px', margin: '0 0 32px 0' }}>Come back tomorrow to maintain your streak.</p>
        <div style={{ background: '#16161f', border: '1px solid #1e1e2e', borderRadius: '14px', padding: '20px 24px', width: '100%', textAlign: 'left', marginBottom: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {[{ label: 'Yesterday', text: todayStandup.didYesterday }, { label: 'Today', text: todayStandup.doingToday }].map(col => (
              <div key={col.label}>
                <div style={{ color: '#7b7da8', fontSize: '11px', fontFamily: 'var(--font-dm, sans-serif)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>{col.label}</div>
                <div style={{ color: '#c8cae8', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)', lineHeight: 1.6, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' as any }}>{col.text}</div>
              </div>
            ))}
          </div>
        </div>
        <Link href="/dashboard/history" style={{ textDecoration: 'none' }}>
          <button style={{ padding: '11px 22px', background: 'rgba(38,24,125,0.2)', border: '1px solid rgba(38,24,125,0.35)', borderRadius: '10px', color: '#c8cae8', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600, cursor: 'pointer' }}>
            View History
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto' }}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 6px 0' }}>Daily Standup</h1>
        <p style={{ color: '#7b7da8', fontFamily: 'var(--font-mono, monospace)', fontSize: '14px', margin: '0 0 36px 0' }}>
          {format(new Date(), 'EEEE, MMMM d')}
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {[
            {
              label: 'What did you accomplish yesterday?',
              field: 'didYesterday', value: didYesterday, onChange: setDidYesterday,
              placeholder: 'Completed the auth service endpoints, fixed 3 bugs in the standup filter...',
              minHeight: '120px', required: true,
            },
            {
              label: 'What are you working on today?',
              field: 'doingToday', value: doingToday, onChange: setDoingToday,
              placeholder: 'Starting the React frontend, reviewing team PRs...',
              minHeight: '120px', required: true,
            },
            {
              label: 'Any blockers?',
              labelSub: '(optional)',
              field: 'blockers', value: blockers, onChange: setBlockers,
              placeholder: 'None / Waiting for design assets...',
              minHeight: '80px', required: false,
            },
          ].map(f => (
            <div key={f.field}>
              <label style={{ display: 'block', color: '#c8cae8', fontSize: '15px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500, marginBottom: '8px' }}>
                {f.label} {f.labelSub && <span style={{ color: '#7b7da8', fontWeight: 400, fontSize: '13px' }}>{f.labelSub}</span>}
              </label>
              {f.field === 'blockers' && (
                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', marginBottom: '12px' }}>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <input 
                      type="checkbox" 
                      checked={hasBlocker}
                      onChange={(e) => setHasBlocker(e.target.checked)}
                      style={{ appearance: 'none', width: '20px', height: '20px', border: '1px solid #1e1e2e', borderRadius: '6px', background: '#16161f', cursor: 'pointer' }}
                    />
                    {hasBlocker && (
                      <CheckCircle2 size={14} style={{ position: 'absolute', color: '#6E56CF', pointerEvents: 'none' }} />
                    )}
                  </div>
                  <span style={{ color: '#c8cae8', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500 }}>I am currently blocked by something</span>
                </label>
              )}

              {f.field !== 'blockers' || hasBlocker ? (
                <>
                  <textarea
                    value={f.value}
                    onChange={e => f.onChange(e.target.value)}
                    placeholder={f.placeholder}
                    required={f.required}
                    style={{ ...inputStyle, minHeight: f.minHeight, borderColor: errors[f.field] ? '#e53e3e' : '#1e1e2e' }}
                    onFocus={e => e.target.style.borderColor = '#6E56CF'}
                    onBlur={e => e.target.style.borderColor = errors[f.field] ? '#e53e3e' : '#1e1e2e'}
                  />
                  {errors[f.field] && <p style={{ color: '#e53e3e', fontSize: '13px', margin: '4px 0 0', fontFamily: 'var(--font-dm, sans-serif)' }}>{errors[f.field]}</p>}
                </>
              ) : null}
            </div>
          ))}

          <div>
            <label style={{ display: 'block', color: '#c8cae8', fontSize: '15px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500, marginBottom: '8px' }}>
              Team name
            </label>
            <input
              type="text"
              value={teamName}
              onChange={e => setTeamName(e.target.value)}
              placeholder="phoenix, alpha, backend-team..."
              required
              suppressHydrationWarning
              style={{ ...inputStyle, borderColor: errors.teamName ? '#e53e3e' : '#1e1e2e' }}
              onFocus={e => e.target.style.borderColor = '#6E56CF'}
              onBlur={e => e.target.style.borderColor = errors.teamName ? '#e53e3e' : '#1e1e2e'}
            />
            {errors.teamName && <p style={{ color: '#e53e3e', fontSize: '13px', margin: '4px 0 0' }}>{errors.teamName}</p>}
          </div>

          <div style={{ paddingTop: '8px' }}>
            <button
              type="submit"
              disabled={postMutation.isPending}
              style={{
                padding: '13px 28px', background: postMutation.isPending ? 'rgba(38,24,125,0.5)' : 'linear-gradient(135deg, #26187D, #3420a8)',
                border: 'none', borderRadius: '12px', color: '#F6F7FF',
                fontSize: '15px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600,
                cursor: postMutation.isPending ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s',
                boxShadow: '0 4px 20px rgba(38,24,125,0.35)',
              }}
            >
              {postMutation.isPending ? (
                <><Loader2 size={16} style={{ animation: 'spin 0.8s linear infinite' }} /><span>Posting...</span></>
              ) : (
                <><span>Post Standup</span><ArrowRight size={16} /></>
              )}
            </button>
          </div>
        </form>
      </motion.div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
