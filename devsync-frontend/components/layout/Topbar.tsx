"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import { Bell } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Overview',
  '/dashboard/standup': 'Post Standup',
  '/dashboard/history': 'My History',
  '/dashboard/team': 'Team Feed',
  '/analytics/heatmap': 'Heatmap',
  '/analytics/summary': 'Sprint Summary',
  '/analytics/blockers': 'Blockers',
};

export function Topbar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const title = PAGE_TITLES[pathname] || 'Dashboard';

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <header style={{
      height: '64px', background: 'rgba(17,17,24,0.85)',
      backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
      borderBottom: '1px solid #1e1e2e',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 32px', position: 'sticky', top: 0, zIndex: 40,
    }}>
      <h2 style={{ fontSize: '18px', fontFamily: 'var(--font-neue, sans-serif)', color: '#F6F7FF', margin: 0, fontWeight: 600 }}>
        {title}
      </h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button style={{
          width: '36px', height: '36px', borderRadius: '50%',
          background: '#16161f', border: '1px solid #1e1e2e',
          cursor: 'pointer', display: 'flex', alignItems: 'center',
          justifyContent: 'center', color: '#7b7da8', transition: 'all 0.2s',
        }}
          onMouseEnter={e => { (e.currentTarget).style.color = '#F6F7FF'; (e.currentTarget).style.borderColor = '#26187D'; }}
          onMouseLeave={e => { (e.currentTarget).style.color = '#7b7da8'; (e.currentTarget).style.borderColor = '#1e1e2e'; }}
        >
          <Bell size={16} />
        </button>
        {user && (
          <Link href="/dashboard/profile" style={{ textDecoration: 'none' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: '#6E56CF', color: '#F6F7FF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '13px', fontWeight: 700, cursor: 'pointer',
              fontFamily: 'var(--font-neue, sans-serif)',
            }}>
              {getInitials(user.name)}
            </div>
          </Link>
        )}
      </div>
    </header>
  );
}
