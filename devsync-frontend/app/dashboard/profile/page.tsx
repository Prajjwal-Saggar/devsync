"use client";

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { LogOut, Mail, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  const getRoleBg = (role: string) => {
    if (role === 'ADMIN') return { bg: '#F6F7FF', color: '#111118' };
    if (role === 'TEAM_LEAD') return { bg: 'rgba(29,158,117,0.2)', color: '#1D9E75' };
    return { bg: 'rgba(110,86,207,0.2)', color: '#6E56CF' };
  };

  const { bg, color } = getRoleBg(user.role);

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '10px 0' }}>
      <h1 style={{ fontSize: '32px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 28px 0', fontWeight: 700 }}>
        Profile
      </h1>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{
        background: 'linear-gradient(145deg, #16161f, #111118)',
        border: '1px solid #1e1e2e', borderRadius: '16px', padding: '32px 24px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
        marginBottom: '24px'
      }}>
        <div style={{
          width: '88px', height: '88px', borderRadius: '50%',
          background: '#6E56CF', color: '#F6F7FF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '32px', fontWeight: 700, fontFamily: 'var(--font-neue, sans-serif)',
          marginBottom: '20px', boxShadow: '0 8px 24px rgba(110,86,207,0.35)'
        }}>
          {getInitials(user.name)}
        </div>
        
        <h2 style={{ fontSize: '24px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: '0 0 8px 0', fontWeight: 600 }}>
          {user.name}
        </h2>
        
        <span style={{ fontSize: '12px', background: bg, color: color, padding: '4px 12px', borderRadius: '999px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 700, letterSpacing: '0.05em', marginBottom: '32px' }}>
          {user.role.replace('_', ' ')}
        </span>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '36px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#0a0a0f', padding: '16px', borderRadius: '12px', border: '1px solid #1e1e2e' }}>
            <Mail style={{ color: '#7b7da8' }} size={20} />
            <div style={{ textAlign: 'left' }}>
              <div style={{ color: '#7b7da8', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'var(--font-dm, sans-serif)', marginBottom: '2px' }}>Email Address</div>
              <div style={{ color: '#F6F7FF', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500 }}>{user.email}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#0a0a0f', padding: '16px', borderRadius: '12px', border: '1px solid #1e1e2e' }}>
            <User style={{ color: '#7b7da8' }} size={20} />
            <div style={{ textAlign: 'left' }}>
              <div style={{ color: '#7b7da8', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'var(--font-dm, sans-serif)', marginBottom: '2px' }}>Full Name</div>
              <div style={{ color: '#F6F7FF', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500 }}>{user.name}</div>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            logout();
            router.push('/login');
          }}
          style={{
            width: '100%', padding: '15px',
            background: 'rgba(229,62,62,0.1)', border: '1px solid rgba(229,62,62,0.25)',
            borderRadius: '12px', color: '#e53e3e', fontSize: '15px',
            fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            transition: 'all 0.2s',
          }}
        >
          <LogOut size={18} />
          Log Out
        </button>
      </motion.div>
    </div>
  );
}
