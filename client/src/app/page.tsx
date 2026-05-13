import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, Phone, Stethoscope } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      <section style={{ padding: '64px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 48, alignItems: 'center' }}>
          <div>
            <div className="badge"><Stethoscope size={14} /> Health Care</div>
            <h1 className="section-title">Simple, reliable care for your family</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: 560, marginBottom: 24 }}>
              Consult Dr. Prakash for general health concerns, chronic disease follow-ups, preventive checkups, and family care.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link href="/login" className="btn-primary"><Calendar size={16} /> Book Appointment</Link>
              <Link href="/contact" className="btn-secondary"><Phone size={16} /> Contact Clinic</Link>
            </div>
          </div>

          <div style={{ position: 'relative', width: '100%', maxWidth: 320, aspectRatio: '4 / 5', justifySelf: 'center', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
            <Image src="/doctor.png" alt="Dr. Prakash" fill sizes="(max-width: 768px) 80vw, 320px" style={{ objectFit: 'cover', objectPosition: 'top' }} priority />
          </div>
        </div>
        <style>{`@media(max-width:768px){.container{grid-template-columns:1fr!important}}`}</style>
      </section>

      <section className="section" style={{ background: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: 12 }}>About Dr. Prakash</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 16 }}>
              Dr. Prakash is a general physician with 15+ years of clinical experience, focused on practical diagnosis, clear advice, and long-term patient care.
            </p>
            <Link href="/about" className="btn-secondary">Read More</Link>
          </div>
          <div className="card">
            <h3 style={{ fontSize: '1rem', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={18} color="var(--primary)" /> Clinic Hours
            </h3>
            {[
              ['Monday - Friday', '9:00 AM - 7:00 PM'],
              ['Saturday', '9:00 AM - 5:00 PM'],
              ['Sunday', '10:00 AM - 2:00 PM'],
            ].map(([day, time]) => (
              <div key={day} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '10px 0', borderTop: '1px solid var(--border)' }}>
                <span>{day}</span>
                <strong>{time}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '48px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '1.6rem', marginBottom: 10 }}>Need to see the doctor?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>Choose a date and available time slot.</p>
          <Link href="/login" className="btn-primary"><Calendar size={16} /> Book Appointment</Link>
        </div>
      </section>
    </>
  );
}
