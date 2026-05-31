"use client";

import React, { useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { BottomNav } from './BottomNav';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

const SIDEBAR_W = '260px';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div style={{ minHeight: '100vh', background: '#0a0a0f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: '40px', height: '40px', border: '3px solid #1e1e2e', borderTop: '3px solid #26187D', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f' }}>
      {/* Desktop Sidebar */}
      <div style={{ display: 'none' }} className="sidebar-wrapper">
        <Sidebar />
      </div>

      {/* Main content area */}
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }} className="main-wrapper">
        <Topbar />
        <main style={{ flex: 1, padding: '32px', paddingBottom: '80px' }} className="main-content">
          {children}
        </main>
      </div>

      {/* Mobile BottomNav */}
      <div className="bottom-nav-wrapper">
        <BottomNav />
      </div>

      <style jsx global>{`
        @media (min-width: 1024px) {
          .sidebar-wrapper { display: block !important; }
          .main-wrapper { margin-left: ${SIDEBAR_W}; }
          .main-content { padding-bottom: 32px !important; }
          .bottom-nav-wrapper { display: none; }
        }
        @media (max-width: 1023px) {
          .main-content { padding: 20px 16px 80px !important; }
        }
      `}</style>
    </div>
  );
}
