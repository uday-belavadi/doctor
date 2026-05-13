'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Sun, Moon, Phone, Heart } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Doctor' },
  { href: '/appointments', label: 'Appointments' },
  { href: '/login', label: 'User Login' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { dark, toggle } = useTheme();

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 999,
      background: dark ? 'var(--card)' : 'white',
      borderBottom: '1px solid var(--border)',
      transition: 'all 0.3s'
    }}>
      {/* Top bar */}
      <div style={{ background: '#f8fafc', padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Phone size={13} /> Emergency: +91 98765 43210
          </span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            Mon–Sat: 9AM–7PM | Sun: 10AM–2PM
          </span>
        </div>
      </div>

      {/* Main nav */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 24px' }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 42, height: 42, borderRadius: 8,
            background: 'var(--primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Heart size={20} color="white" fill="white" />
          </div>
          <div>
            <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 800, fontSize: '1.1rem', color: 'var(--primary)', lineHeight: 1.1 }}>
              Health Care
            </div>
            <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 500, fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1 }}>
              Dr. Prakash
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="desktop-nav">
          {navLinks.map(l => (
            <Link key={l.href} href={l.href} style={{
              padding: '8px 16px', borderRadius: 8,
              textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem',
              color: pathname === l.href ? 'var(--primary)' : 'var(--text)',
              background: pathname === l.href ? 'var(--primary-light)' : 'transparent',
              transition: 'all 0.2s'
            }}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={toggle} style={{
            background: 'var(--bg)', border: '1px solid var(--border)',
            borderRadius: 8, padding: 8, cursor: 'pointer', color: 'var(--text)',
            display: 'flex', alignItems: 'center'
          }} title="Toggle dark mode">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link href="/login" className="btn-primary" style={{ padding: '9px 20px', fontSize: '0.85rem' }}>
            Book Now
          </Link>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)} className="mobile-menu-btn" style={{
            background: 'none', border: '1px solid var(--border)',
            borderRadius: 8, padding: 8, cursor: 'pointer', color: 'var(--text)',
            display: 'none', alignItems: 'center'
          }}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: 'var(--card)', borderTop: '1px solid var(--border)',
          padding: '12px 24px 20px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)'
        }}>
          {navLinks.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              display: 'block', padding: '12px 0',
              borderBottom: '1px solid var(--border)', textDecoration: 'none',
              fontWeight: 500, color: pathname === l.href ? 'var(--primary)' : 'var(--text)'
            }}>
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
