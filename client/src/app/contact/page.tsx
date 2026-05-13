'use client';
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error('Please fill all required fields'); return; }
    setSubmitting(true);
    try {
      await api.post('/contact', form);
      setSent(true);
      toast.success('Message sent successfully!');
    } catch { toast.error('Failed to send message. Please try again.'); }
    finally { setSubmitting(false); }
  };

  return (
    <>
      {/* HERO */}
      <section style={{ background:'#f8fafc', padding:'48px 0', textAlign:'center', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div className="badge" style={{ margin:'0 auto 12px' }}><MapPin size={14}/> Get In Touch</div>
          <h1 className="section-title">Contact <span className="gradient-text">Us</span></h1>
          <p style={{ color:'var(--text-muted)',fontSize:'1.05rem',maxWidth:520,margin:'12px auto 0' }}>
            We're here to help. Reach out for appointments, queries, or emergency assistance.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:40 }}>

          {/* Contact Info */}
          <div style={{ display:'flex',flexDirection:'column',gap:20 }}>
            {[
              { Icon:MapPin, title:'Clinic Address', text:'123 Health Street, Karnataka\nKarnataka \u2013 560001, India', color:'#2563eb' },
              { Icon:Phone, title:'Phone Number', text:'+91 98765 43210\n+91 80 2345 6789', color:'#10b981' },
              { Icon:Mail, title:'Email Address', text:'prakash@gmail.com', color:'#06b6d4' },
              { Icon:Clock, title:'Working Hours', text:'Mon–Fri: 9:00 AM – 7:00 PM\nSat: 9:00 AM – 5:00 PM | Sun: 10AM–2PM', color:'#f59e0b' },
            ].map(({ Icon, title, text, color })=>(
              <div key={title} className="card" style={{ display:'flex',gap:16,alignItems:'flex-start' }}>
                <div style={{ width:48,height:48,borderRadius:12,background:`${color}15`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                  <Icon size={22} color={color}/>
                </div>
                <div>
                  <h3 style={{ fontSize:'0.95rem',marginBottom:6 }}>{title}</h3>
                  {text.split('\n').map((t,i)=><p key={i} style={{ color:'var(--text-muted)',fontSize:'0.875rem' }}>{t}</p>)}
                </div>
              </div>
            ))}

            {/* WhatsApp */}
            <a href="https://wa.me/919876543210" target="_blank" style={{ display:'flex',alignItems:'center',gap:12,padding:'16px 20px',background:'#dcfce7',borderRadius:14,border:'1px solid #86efac',textDecoration:'none' }}>
              <div style={{ width:44,height:44,borderRadius:12,background:'#25d366',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                <MessageCircle size={22} color="white"/>
              </div>
              <div>
                <div style={{ fontWeight:700,color:'#166534',fontSize:'0.95rem' }}>Chat on WhatsApp</div>
                <div style={{ fontSize:'0.8rem',color:'#4ade80' }}>Usually replies within 30 minutes</div>
              </div>
            </a>

            {/* Emergency */}
            <div style={{ padding:20,borderRadius:8,background:'#fff7ed',border:'1px solid #fed7aa' }}>
              <div style={{ fontWeight:700,color:'#991b1b',marginBottom:6,fontSize:'0.95rem' }}>🚨 Medical Emergency?</div>
              <a href="tel:+919876543210" style={{ fontSize:'1.4rem',fontWeight:800,color:'#dc2626',textDecoration:'none' }}>+91 98765 43210</a>
              <p style={{ color:'#b91c1c',fontSize:'0.8rem',marginTop:4 }}>Available 24/7 for emergencies</p>
            </div>
          </div>

          {/* Contact Form + Map */}
          <div style={{ display:'flex',flexDirection:'column',gap:24 }}>
            <div className="card" style={{ padding:24 }}>
              <h2 style={{ fontSize:'1.1rem',marginBottom:24,display:'flex',alignItems:'center',gap:8 }}>
                <Send size={18} color="var(--primary)"/> Send Us a Message
              </h2>
              {sent ? (
                <div style={{ textAlign:'center',padding:32 }}>
                  <CheckCircle size={48} color="#10b981" style={{ marginBottom:12 }}/>
                  <h3 style={{ color:'#10b981',marginBottom:8 }}>Message Sent!</h3>
                  <p style={{ color:'var(--text-muted)',fontSize:'0.875rem' }}>We'll get back to you within 24 hours.</p>
                  <button onClick={()=>{ setSent(false); setForm({name:'',email:'',phone:'',message:''}); }} className="btn-primary" style={{ marginTop:16 }}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display:'flex',flexDirection:'column',gap:16 }}>
                  <div className="form-group">
                    <label className="form-label">Your Name *</label>
                    <input className="form-input" placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
                  </div>
                  <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input type="email" className="form-input" placeholder="you@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input className="form-input" placeholder="Mobile number" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message *</label>
                    <textarea className="form-input" rows={4} placeholder="How can we help you?" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} style={{ resize:'vertical' }}/>
                  </div>
                  <button type="submit" className="btn-primary" disabled={submitting} style={{ justifyContent:'center' }}>
                    {submitting ? <><Loader2 size={16} style={{ animation:'spin 1s linear infinite' }}/> Sending...</> : <><Send size={16}/> Send Message</>}
                  </button>
                </form>
              )}
            </div>

            {/* OpenStreetMap Embed */}
            <div className="card" style={{ padding:0,overflow:'hidden',height:240 }}>
              <iframe
                title="Health Care Location"
                width="100%" height="240"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.5,12.95,77.7,13.05&layer=mapnik"
                style={{ border:0 }}
                loading="lazy"
              />
            </div>
            <a href="https://maps.app.goo.gl/example" target="_blank" style={{ textAlign:'center',fontSize:'0.85rem',color:'var(--primary)',textDecoration:'none' }}>
              📍 Open in Google Maps
            </a>
          </div>
        </div>
      </section>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}@media(max-width:768px){.container>div{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
