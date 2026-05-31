"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { LayoutDashboard, Plus, Clock, Users, Activity, BarChart2, AlertTriangle } from 'lucide-react';

export function BottomNav() {
  const pathname = usePathname();
  const { isTeamLead, isAdmin } = useAuth();

  const navItems = [
    { name: 'Home', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Post', href: '/dashboard/standup', icon: Plus },
    { name: 'History', href: '/dashboard/history', icon: Clock },
    ...(isTeamLead || isAdmin
      ? [
          { name: 'Team', href: '/dashboard/team', icon: Users },
          { name: 'Heatmap', href: '/analytics/heatmap', icon: Activity },
          { name: 'Summary', href: '/analytics/summary', icon: BarChart2 },
          { name: 'Blockers', href: '/analytics/blockers', icon: AlertTriangle },
        ]
      : []),
  ];

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, height: '60px',
      background: 'rgba(17,17,24,0.95)', backdropFilter: 'blur(16px)',
      borderTop: '1px solid #1e1e2e',
      display: 'flex', alignItems: 'center', justifyContent: 'flex-start',
      overflowX: 'auto', gap: '16px', padding: '0 20px',
      zIndex: 50, scrollbarWidth: 'none', msOverflowStyle: 'none'
    }}>
      <style>{`nav::-webkit-scrollbar { display: none; }`}</style>
      {navItems.map(item => {
        const isActive = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link key={item.name} href={item.href} style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', flexShrink: 0 }}>
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px',
              padding: '6px 12px', borderRadius: '10px',
              color: isActive ? '#6E56CF' : '#7b7da8',
              background: isActive ? 'rgba(110,86,207,0.1)' : 'transparent',
              transition: 'all 0.15s',
            }}>
              <Icon size={20} />
              <span style={{ fontSize: '10px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 500 }}>{item.name}</span>
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
