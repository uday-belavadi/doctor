'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogIn, Mail, Phone, User } from 'lucide-react';
import toast from 'react-hot-toast';

export default function UserLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      toast.error('Please fill all fields');
      return;
    }

    localStorage.setItem('clinicUser', JSON.stringify(form));
    toast.success('Logged in successfully');
    router.push('/appointments');
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 460 }}>
        <div className="card" style={{ padding: 28 }}>
          <div style={{ marginBottom: 24, textAlign: 'center' }}>
            <h1 style={{ fontSize: '1.6rem', marginBottom: 8 }}>User Login</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>Login before booking an appointment.</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={16} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
                <input className="form-input" style={{ paddingLeft: 38 }} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
                <input type="email" className="form-input" style={{ paddingLeft: 38 }} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <div style={{ position: 'relative' }}>
                <Phone size={16} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
                <input className="form-input" style={{ paddingLeft: 38 }} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="10-digit mobile number" />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
              <LogIn size={16} /> Login
            </button>
          </form>

          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 20, textAlign: 'center' }}>
            Doctor/admin? <Link href="/admin" style={{ color: 'var(--primary)', fontWeight: 600 }}>Login here</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
