"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { authAxios } from '@/lib/axios';
import { AuthResponse } from '@/types';
import { Spinner } from '@/components/ui/Spinner';

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'DEVELOPER' | 'TEAM_LEAD' | 'ADMIN'>('DEVELOPER');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsLoading(true);

    try {
      const response = await authAxios.post<AuthResponse>('/api/auth/register', {
        name, email, password, role: role || 'DEVELOPER',
      });
      const { token, name: userName, email: userEmail, role: userRole } = response.data;
      login(token, { name: userName, email: userEmail, role: userRole });
      toast.success('Welcome to DevSync! 🚀');
      router.push('/dashboard');
    } catch (error: any) {
      if (error.response?.data?.error) {
        toast.error(error.response.data.error);
      } else if (error.response?.data) {
        setErrors(error.response.data);
      } else {
        toast.error('Cannot reach server. Is the backend running?');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle = (hasError?: boolean): React.CSSProperties => ({
    width: '100%', boxSizing: 'border-box',
    background: '#16161f', border: `1px solid ${hasError ? '#e53e3e' : '#1e1e2e'}`,
    borderRadius: '12px', padding: '12px 14px',
    color: '#F6F7FF', fontSize: '15px',
    fontFamily: 'var(--font-dm, sans-serif)',
    outline: 'none', transition: 'border-color 0.2s',
  });

  const withIconStyle = (hasError?: boolean): React.CSSProperties => ({
    ...inputStyle(hasError), paddingLeft: '42px',
  });

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', display: 'flex', position: 'relative', overflow: 'hidden' }}>

      {/* Animated background orbs */}
      <motion.div
        style={{
          position: 'absolute', top: '-100px', right: '-100px',
          width: '600px', height: '600px',
          background: 'radial-gradient(circle, rgba(38,24,125,0.25) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none', zIndex: 0,
        }}
        animate={{ y: [0, 60, 0], x: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={{
          position: 'absolute', bottom: '-100px', left: '-100px',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(246,247,255,0.04) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none', zIndex: 0,
        }}
        animate={{ y: [0, -40, 0], x: [0, 40, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Grid */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.025, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }} />

      {/* Left brand panel */}
      <div style={{
        display: 'none', flex: '0 0 50%', maxWidth: '50%',
        flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start',
        padding: '80px', position: 'relative', zIndex: 1,
        borderRight: '1px solid #1e1e2e',
      }} className="brand-panel">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <div style={{ marginBottom: '24px' }}>
            <span style={{ fontSize: '14px', fontFamily: 'var(--font-mono, monospace)', color: '#7b7da8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              v2.0 — Developer Productivity
            </span>
          </div>
          <h1 style={{ fontSize: '72px', lineHeight: 1, fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 20px 0', fontWeight: 700, letterSpacing: '-2px' }}>
            Dev<span style={{ color: '#6E56CF' }}>Sync</span>
          </h1>
          <p style={{ fontSize: '20px', color: '#c8cae8', fontFamily: 'var(--font-dm, sans-serif)', margin: '0 0 40px 0', lineHeight: 1.6, maxWidth: '380px' }}>
            Join your team on DevSync
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '60px' }}>
            {['JWT Secured', 'Role Based Access', 'Real-time Analytics'].map(pill => (
              <span key={pill} style={{ border: '1px solid rgba(38,24,125,0.5)', color: '#c8cae8', borderRadius: '999px', padding: '6px 14px', fontSize: '13px', fontFamily: 'var(--font-dm, sans-serif)' }}>
                {pill}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              { icon: '🚀', title: 'Get started instantly', desc: 'Register and post your first standup today' },
              { icon: '👥', title: 'Connect with your team', desc: 'Join an existing team or create your own' },
              { icon: '📈', title: 'Track your progress', desc: 'Build streaks and watch your consistency grow' },
            ].map(f => (
              <div key={f.title} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(38,24,125,0.2)', border: '1px solid rgba(38,24,125,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>
                  {f.icon}
                </div>
                <div>
                  <div style={{ color: '#F6F7FF', fontFamily: 'var(--font-neue, sans-serif)', fontSize: '15px', fontWeight: 600, marginBottom: '2px' }}>{f.title}</div>
                  <div style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', fontSize: '14px' }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right auth panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          style={{
            width: '100%', maxWidth: '440px',
            background: 'rgba(17,17,24,0.85)',
            backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid #1e1e2e', borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 0 60px rgba(38,24,125,0.2), 0 25px 50px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{ marginBottom: '32px' }}>
            <span style={{ fontSize: '28px', fontFamily: 'var(--font-neue, sans-serif)', fontWeight: 700, color: '#F6F7FF' }}>
              Dev<span style={{ color: '#6E56CF' }}>Sync</span>
            </span>
          </div>

          <h2 style={{ fontSize: '26px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 6px 0', fontWeight: 700 }}>
            Create account
          </h2>
          <p style={{ color: '#7b7da8', fontFamily: 'var(--font-dm, sans-serif)', margin: '0 0 28px 0', fontSize: '15px' }}>
            Sign up to get started with DevSync
          </p>

          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Name */}
            <div>
              <label style={{ display: 'block', color: '#7b7da8', fontSize: '13px', fontFamily: 'var(--font-dm, sans-serif)', marginBottom: '6px', fontWeight: 500 }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <svg style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#7b7da8', pointerEvents: 'none' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <input type="text" placeholder="Priya Sharma" value={name} onChange={e => setName(e.target.value)} required suppressHydrationWarning
                  style={{ ...withIconStyle(!!errors.name) }}
                  onFocus={e => e.target.style.borderColor = '#26187D'}
                  onBlur={e => e.target.style.borderColor = errors.name ? '#e53e3e' : '#1e1e2e'}
                />
              </div>
              {errors.name && <p style={{ color: '#e53e3e', fontSize: '13px', margin: '4px 0 0' }}>{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label style={{ display: 'block', color: '#7b7da8', fontSize: '13px', fontFamily: 'var(--font-dm, sans-serif)', marginBottom: '6px', fontWeight: 500 }}>Email address</label>
              <div style={{ position: 'relative' }}>
                <svg style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#7b7da8', pointerEvents: 'none' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <input type="text" inputMode="email" autoComplete="email" placeholder="name@company.com" value={email} onChange={e => setEmail(e.target.value)} required suppressHydrationWarning
                  style={{ ...withIconStyle(!!errors.email) }}
                  onFocus={e => e.target.style.borderColor = '#26187D'}
                  onBlur={e => e.target.style.borderColor = errors.email ? '#e53e3e' : '#1e1e2e'}
                />
              </div>
              {errors.email && <p style={{ color: '#e53e3e', fontSize: '13px', margin: '4px 0 0' }}>{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', color: '#7b7da8', fontSize: '13px', fontFamily: 'var(--font-dm, sans-serif)', marginBottom: '6px', fontWeight: 500 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <svg style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#7b7da8', pointerEvents: 'none' }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="min. 6 characters"
                  value={password} onChange={e => setPassword(e.target.value)} required suppressHydrationWarning
                  style={{ ...withIconStyle(!!errors.password), paddingRight: '44px' }}
                  onFocus={e => e.target.style.borderColor = '#26187D'}
                  onBlur={e => e.target.style.borderColor = errors.password ? '#e53e3e' : '#1e1e2e'}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#7b7da8', padding: '0', display: 'flex' }}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p style={{ color: '#e53e3e', fontSize: '13px', margin: '4px 0 0' }}>{errors.password}</p>}
            </div>

            {/* Role */}
            <div>
              <label style={{ display: 'block', color: '#7b7da8', fontSize: '13px', fontFamily: 'var(--font-dm, sans-serif)', marginBottom: '6px', fontWeight: 500 }}>Role</label>
              <div style={{ position: 'relative' }}>
                <select
                  value={role}
                  onChange={e => setRole(e.target.value as any)}
                  required
                  style={{ ...inputStyle(), paddingRight: '40px', appearance: 'none', WebkitAppearance: 'none', cursor: 'pointer' }}
                  onFocus={e => (e.target as HTMLElement).style.borderColor = '#26187D'}
                  onBlur={e => (e.target as HTMLElement).style.borderColor = '#1e1e2e'}
                >
                  <option value="DEVELOPER">Developer</option>
                  <option value="TEAM_LEAD">Team Lead</option>
                  <option value="ADMIN">Admin</option>
                </select>
                <ChevronDown style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#7b7da8', pointerEvents: 'none' }} size={18} />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%', padding: '13px', marginTop: '6px',
                background: isLoading ? 'rgba(38,24,125,0.5)' : 'linear-gradient(135deg, #26187D, #3420a8)',
                border: 'none', borderRadius: '12px',
                color: '#F6F7FF', fontSize: '15px',
                fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600,
                cursor: isLoading ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                transition: 'all 0.2s', boxShadow: '0 4px 20px rgba(38,24,125,0.4)',
              }}
            >
              {isLoading ? <><Spinner size="sm" /><span>Creating account...</span></> : 'Create account'}
            </button>
          </form>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '22px 0' }}>
            <div style={{ flex: 1, height: '1px', background: '#1e1e2e' }} />
            <span style={{ color: '#7b7da8', fontSize: '13px', fontFamily: 'var(--font-dm, sans-serif)' }}>or</span>
            <div style={{ flex: 1, height: '1px', background: '#1e1e2e' }} />
          </div>

          <Link href="/login" style={{ display: 'block', textDecoration: 'none' }}>
            <button style={{
              width: '100%', padding: '13px', background: 'transparent',
              border: '1px solid #1e1e2e', borderRadius: '12px',
              color: '#c8cae8', fontSize: '15px',
              fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = '#26187D'; (e.target as HTMLButtonElement).style.background = 'rgba(38,24,125,0.08)'; }}
              onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = '#1e1e2e'; (e.target as HTMLButtonElement).style.background = 'transparent'; }}
            >
              Sign in instead
            </button>
          </Link>
        </motion.div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .brand-panel { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
