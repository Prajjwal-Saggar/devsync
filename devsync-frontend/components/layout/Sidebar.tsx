"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Plus, Clock, Users, Activity, BarChart2, AlertTriangle, LogOut
} from 'lucide-react';

const navItems = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard, leadOnly: false },
  { name: 'Post Standup', href: '/dashboard/standup', icon: Plus, leadOnly: false },
  { name: 'My History', href: '/dashboard/history', icon: Clock, leadOnly: false },
  { name: 'Team Feed', href: '/dashboard/team', icon: Users, leadOnly: true },
  { name: 'Heatmap', href: '/analytics/heatmap', icon: Activity, leadOnly: true },
  { name: 'Sprint Summary', href: '/analytics/summary', icon: BarChart2, leadOnly: true },
  { name: 'Blockers', href: '/analytics/blockers', icon: AlertTriangle, leadOnly: true },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, isTeamLead, isAdmin, logout } = useAuth();

  const getInitials = (name: string) =>
    name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  const getRoleBg = (role: string) => {
    if (role === 'ADMIN') return { bg: '#F6F7FF', color: '#111118' };
    if (role === 'TEAM_LEAD') return { bg: 'rgba(29,158,117,0.2)', color: '#1D9E75' };
    return { bg: 'rgba(38,24,125,0.3)', color: '#c8cae8' };
  };

  const filteredNav = navItems.filter(i => !i.leadOnly || isTeamLead || isAdmin);

  return (
    <aside style={{
      position: 'fixed', top: 0, left: 0, bottom: 0, width: '260px',
      background: '#111118', borderRight: '1px solid #1e1e2e',
      display: 'flex', flexDirection: 'column', zIndex: 50,
      overflowY: 'auto',
    }}>
      {/* Logo */}
      <div style={{ padding: '24px 24px 20px', borderBottom: '1px solid #1e1e2e' }}>
        <span style={{ fontSize: '22px', fontFamily: 'var(--font-neue, sans-serif)', fontWeight: 700, color: '#F6F7FF', letterSpacing: '-0.5px' }}>
          Dev<span style={{ color: '#6E56CF' }}>Sync</span>
        </span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {filteredNav.map((item, i) => {
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
          const Icon = item.icon;

          return (
            <Link key={item.name} href={item.href} style={{ textDecoration: 'none' }}>
              <motion.div
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '10px 14px', borderRadius: '10px', cursor: 'pointer',
                  background: isActive ? 'rgba(38,24,125,0.2)' : 'transparent',
                  border: isActive ? '1px solid rgba(38,24,125,0.35)' : '1px solid transparent',
                  borderLeft: isActive ? '3px solid #26187D' : '3px solid transparent',
                  color: isActive ? '#F6F7FF' : '#7b7da8',
                  fontFamily: 'var(--font-dm, sans-serif)',
                  fontSize: '14px', fontWeight: isActive ? 600 : 500,
                  transition: 'all 0.15s ease',
                }}
                whileHover={!isActive ? { backgroundColor: '#16161f', color: '#c8cae8' } : {}}
              >
                <Icon size={18} style={{ flexShrink: 0 }} />
                <span>{item.name}</span>
                {item.leadOnly && !isActive && (
                  <span style={{ marginLeft: 'auto', fontSize: '10px', color: '#7b7da8', background: 'rgba(38,24,125,0.2)', padding: '2px 6px', borderRadius: '4px' }}>
                    LEAD
                  </span>
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      {user && (
        <div style={{ padding: '16px 12px', borderTop: '1px solid #1e1e2e' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', marginBottom: '4px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: '#26187D', color: '#F6F7FF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '14px', fontWeight: 700, flexShrink: 0,
              fontFamily: 'var(--font-neue, sans-serif)',
            }}>
              {getInitials(user.name)}
            </div>
            <div style={{ overflow: 'hidden', flex: 1 }}>
              <div style={{ color: '#F6F7FF', fontSize: '14px', fontWeight: 600, fontFamily: 'var(--font-dm, sans-serif)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.name}
              </div>
              {(() => {
                const { bg, color } = getRoleBg(user.role);
                return (
                  <span style={{ fontSize: '11px', background: bg, color, padding: '2px 8px', borderRadius: '999px', fontFamily: 'var(--font-dm, sans-serif)', fontWeight: 600, marginTop: '3px', display: 'inline-block' }}>
                    {user.role.replace('_', ' ')}
                  </span>
                );
              })()}
            </div>
          </div>
          <button
            onClick={logout}
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              width: '100%', padding: '9px 14px', background: 'transparent',
              border: '1px solid transparent', borderRadius: '10px', cursor: 'pointer',
              color: '#7b7da8', fontSize: '14px', fontFamily: 'var(--font-dm, sans-serif)',
              fontWeight: 500, transition: 'all 0.15s', textAlign: 'left',
            }}
            onMouseEnter={e => { (e.currentTarget).style.background = '#16161f'; (e.currentTarget).style.color = '#F6F7FF'; }}
            onMouseLeave={e => { (e.currentTarget).style.background = 'transparent'; (e.currentTarget).style.color = '#7b7da8'; }}
          >
            <LogOut size={16} />
            <span>Log Out</span>
          </button>
        </div>
      )}
    </aside>
  );
}
