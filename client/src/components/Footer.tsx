'use client';

import Link from 'next/link';
import { Clock, Heart, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#0f172a', color: '#cbd5e1', paddingTop: 40 }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32, paddingBottom: 32 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Heart size={20} color="white" fill="white" />
              </div>
              <div>
                <div style={{ fontFamily: 'Poppins,sans-serif', fontWeight: 800, fontSize: '1rem', color: 'white' }}>Health Care</div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Your Health, Our Priority</div>
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.7, color: '#94a3b8' }}>
              Practical, reliable medical care for families.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'white', fontFamily: 'Poppins,sans-serif', marginBottom: 14, fontSize: '1rem' }}>Quick Links</h4>
            {[['/', 'Home'], ['/about', 'About Doctor'], ['/appointments', 'Book Appointment'], ['/contact', 'Contact Us']].map(([href, label]) => (
              <Link key={href} href={href} style={{ display: 'block', color: '#94a3b8', textDecoration: 'none', fontSize: '0.875rem', marginBottom: 10 }}>
                {label}
              </Link>
            ))}
          </div>

          <div>
            <h4 style={{ color: 'white', fontFamily: 'Poppins,sans-serif', marginBottom: 14, fontSize: '1rem' }}>Contact</h4>
            {[
              { Icon: MapPin, text: 'Karnataka, India' },
              { Icon: Phone, text: '+91 98765 43210' },
              { Icon: Mail, text: 'prakash@gmail.com' },
              { Icon: Clock, text: 'Mon-Sat: 9AM-7PM | Sun: 10AM-2PM' },
            ].map(({ Icon, text }) => (
              <div key={text} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 12 }}>
                <Icon size={16} style={{ color: '#60a5fa', flexShrink: 0, marginTop: 3 }} />
                <span style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.5 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '18px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: '0.8rem', color: '#64748b' }}>© {year} Health Care. All rights reserved.</p>
          <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Dr. Prakash - General Physician</p>
        </div>
      </div>
    </footer>
  );
}
