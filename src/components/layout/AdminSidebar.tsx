'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: '◈' },
  { href: '/admin/cikkek', label: 'Cikkek', icon: '◉' },
  { href: '/admin/cikkek/uj', label: 'Új cikk', icon: '+' },
  { href: '/admin/jatekek', label: 'Játékok', icon: '◎' },
  { href: '/admin/felhasznalok', label: 'Felhasználók', icon: '◐' },
  { href: '/admin/media', label: 'Médiatár', icon: '◼' },
  { href: '/admin/seo', label: 'SEO', icon: '◇' },
];

export default function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside style={{
      width: collapsed ? '60px' : '220px',
      minHeight: '100vh',
      background: 'var(--s1)',
      borderRight: '1px solid var(--brd)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.25s ease',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      <div style={{
        padding: collapsed ? '1rem 0' : '1rem 1.25rem',
        borderBottom: '1px solid var(--brd)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
      }}>
        {!collapsed && (
          <span style={{
            fontFamily: 'var(--font-barlow-condensed, sans-serif)',
            fontWeight: 800,
            fontSize: '1.1rem',
            color: 'var(--green)',
          }}>GAMEPULSE</span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--txt2)',
            cursor: 'pointer',
            fontSize: '1rem',
            padding: '0.25rem',
          }}
        >
          {collapsed ? '→' : '←'}
        </button>
      </div>

      <nav style={{ padding: '0.75rem 0', flex: 1 }}>
        {NAV_ITEMS.map(({ href, label, icon }) => {
          const isActive = pathname === href || (href !== '/admin' && pathname.startsWith(href));
          return (
            <Link key={href} href={href} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: collapsed ? '0.75rem' : '0.75rem 1.25rem',
              color: isActive ? 'var(--green)' : 'var(--txt2)',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: isActive ? 600 : 400,
              background: isActive ? 'rgba(0,255,136,0.07)' : 'transparent',
              borderLeft: isActive ? '2px solid var(--green)' : '2px solid transparent',
              justifyContent: collapsed ? 'center' : 'flex-start',
              transition: 'all 0.15s',
            }}>
              <span style={{ fontSize: '1rem', flexShrink: 0 }}>{icon}</span>
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      <div style={{
        padding: collapsed ? '1rem 0' : '1rem 1.25rem',
        borderTop: '1px solid var(--brd)',
        color: 'var(--muted)',
        fontSize: '0.75rem',
        textAlign: collapsed ? 'center' : 'left',
      }}>
        {collapsed ? '◉' : 'Admin Panel v1.0'}
      </div>
    </aside>
  );
}
