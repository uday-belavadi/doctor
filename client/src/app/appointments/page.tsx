'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Calendar, Clock, User, CheckCircle, XCircle, Loader2, ClipboardList, RefreshCw } from 'lucide-react';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';

interface Slot { time: string; isAvailable: boolean; isBooked: boolean; isBlocked: boolean; }
interface Appointment {
  _id: string;
  date: string;
  timeSlot: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  notes?: string;
  createdAt: string;
}

const today = new Date().toISOString().split('T')[0];

const STATUS_STYLES: Record<string, { bg: string; color: string; border: string; label: string }> = {
  pending:  { bg: '#fef9c3', color: '#854d0e', border: '#fde047', label: '⏳ Pending'  },
  approved: { bg: '#dcfce7', color: '#166534', border: '#86efac', label: '✅ Approved' },
  rejected: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5', label: '❌ Rejected' },
};

export default function AppointmentsPage() {
  const [date, setDate] = useState('');
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [databaseAvailable, setDatabaseAvailable] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ patientName:'', phone:'', email:'', age:'', gender:'', reason:'' });
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [loggedIn, setLoggedIn] = useState(false);

  // My Appointments
  const [myAppointments, setMyAppointments] = useState<Appointment[]>([]);
  const [loadingMyAppts, setLoadingMyAppts] = useState(false);

  const fetchMyAppointments = useCallback(async (email: string) => {
    if (!email) return;
    setLoadingMyAppts(true);
    try {
      const data = await api.get(`/appointments/my?email=${encodeURIComponent(email)}`);
      setMyAppointments(data.appointments || []);
    } catch {
      // silently fail — no appointments or server issue
    } finally {
      setLoadingMyAppts(false);
    }
  }, []);

  useEffect(() => {
    const user = localStorage.getItem('clinicUser');
    if (user) {
      setLoggedIn(true);
      try {
        const parsed = JSON.parse(user);
        const email = parsed.email || '';
        setForm((current) => ({
          ...current,
          patientName: parsed.name || '',
          email,
          phone: parsed.phone || '',
        }));
        fetchMyAppointments(email);
      } catch {
        localStorage.removeItem('clinicUser');
      }
    }
  }, [fetchMyAppointments]);

  useEffect(() => {
    if (!date) return;
    setLoadingSlots(true);
    setSelectedSlot('');
    api.get(`/appointments/slots/${date}`)
      .then(d => {
        setSlots(d.slots || []);
        setDatabaseAvailable(d.databaseAvailable !== false);
      })
      .catch(() => {
        setSlots([]);
        setDatabaseAvailable(true);
        toast.error('Could not load slots. Is the server running?');
      })
      .finally(() => setLoadingSlots(false));
  }, [date]);

  const validate = () => {
    const e: Record<string,string> = {};
    if (!form.patientName.trim()) e.patientName = 'Name is required';
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter valid 10-digit mobile number';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter valid email';
    if (!form.age || Number(form.age) < 1 || Number(form.age) > 120) e.age = 'Enter valid age';
    if (!form.gender) e.gender = 'Select gender';
    if (!date) e.date = 'Select a date';
    if (!selectedSlot) e.slot = 'Select a time slot';
    if (!form.reason.trim()) e.reason = 'Please describe your reason';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await api.post('/appointments/book', { ...form, age: Number(form.age), date, timeSlot: selectedSlot });
      setSuccess(true);
      toast.success('Appointment booked successfully!');
      fetchMyAppointments(form.email);
    } catch (err: any) {
      toast.error(err.message || 'Booking failed. Please try again.');
    } finally { setSubmitting(false); }
  };

  if (!loggedIn) return (
    <section className="section">
      <div className="container" style={{ maxWidth: 520 }}>
        <div className="card" style={{ textAlign: 'center', padding: 32 }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: 10 }}>Login Required</h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: 22 }}>
            Please login as a user before booking an appointment.
          </p>
          <Link href="/login" className="btn-primary">Go to User Login</Link>
        </div>
      </div>
    </section>
  );

  if (success) return (
    <div style={{ minHeight:'80vh',display:'flex',alignItems:'center',justifyContent:'center',padding:24,background:'#f8fafc' }}>
      <div style={{ background:'white',borderRadius:8,padding:40,textAlign:'center',maxWidth:500,border:'1px solid var(--border)' }}>
        <div style={{ width:80,height:80,borderRadius:'50%',background:'#dcfce7',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 24px' }}>
          <CheckCircle size={40} color="#10b981"/>
        </div>
        <h2 style={{ fontFamily:'Poppins,sans-serif',fontSize:'1.6rem',marginBottom:12,color:'#10b981' }}>Appointment Booked!</h2>
        <p style={{ color:'var(--text-muted)',lineHeight:1.7,marginBottom:8 }}>Thank you, <strong>{form.patientName}</strong>!</p>
        <p style={{ color:'var(--text-muted)',lineHeight:1.7,marginBottom:24 }}>
          Your appointment has been submitted for <strong>{date}</strong> at <strong>{selectedSlot}</strong>.<br/>
          The clinic will confirm your slot shortly.
        </p>
        <div style={{ background:'#f0fdf4',borderRadius:12,padding:16,marginBottom:24,border:'1px solid #86efac' }}>
          <div style={{ fontSize:'0.8rem',color:'#166534' }}>📞 For urgent queries call: <strong>+91 98765 43210</strong></div>
        </div>
        <button onClick={()=>{ setSuccess(false); setForm({patientName:'',phone:'',email:'',age:'',gender:'',reason:''}); setDate(''); setSelectedSlot(''); }} className="btn-primary">
          Book Another Appointment
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* HERO */}
      <section style={{ background:'#f8fafc', padding:'48px 0', textAlign:'center', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div className="badge" style={{ margin:'0 auto 12px' }}><Calendar size={14}/> Appointment Booking</div>
          <h1 className="section-title">Book Your <span className="gradient-text">Appointment</span></h1>
          <p style={{ color:'var(--text-muted)',fontSize:'1.05rem',maxWidth:520,margin:'12px auto 0' }}>
            Fill in your details and choose a convenient time slot. We'll confirm your appointment shortly.
          </p>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section className="section">
        <div className="container" style={{ maxWidth:900 }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:24 }}>

              {/* LEFT – Patient Details */}
              <div className="card" style={{ padding:32 }}>
                <h2 style={{ fontSize:'1.1rem',marginBottom:24,display:'flex',alignItems:'center',gap:8 }}>
                  <User size={20} color="var(--primary)"/> Patient Information
                </h2>
                <div style={{ display:'flex',flexDirection:'column',gap:16 }}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input className={`form-input${errors.patientName?' error':''}`} placeholder="e.g. Ramesh Kumar" value={form.patientName} onChange={e=>setForm({...form,patientName:e.target.value})}/>
                    {errors.patientName && <span style={{ color:'#ef4444',fontSize:'0.78rem' }}>{errors.patientName}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Mobile Number *</label>
                    <input className={`form-input${errors.phone?' error':''}`} placeholder="10-digit mobile" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} maxLength={10}/>
                    {errors.phone && <span style={{ color:'#ef4444',fontSize:'0.78rem' }}>{errors.phone}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input type="email" className={`form-input${errors.email?' error':''}`} placeholder="you@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
                    {errors.email && <span style={{ color:'#ef4444',fontSize:'0.78rem' }}>{errors.email}</span>}
                  </div>
                  <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:12 }}>
                    <div className="form-group">
                      <label className="form-label">Age *</label>
                      <input type="number" className={`form-input${errors.age?' error':''}`} placeholder="Age" value={form.age} onChange={e=>setForm({...form,age:e.target.value})} min={1} max={120}/>
                      {errors.age && <span style={{ color:'#ef4444',fontSize:'0.78rem' }}>{errors.age}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Gender *</label>
                      <select className={`form-input${errors.gender?' error':''}`} value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})}>
                        <option value="">Select</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.gender && <span style={{ color:'#ef4444',fontSize:'0.78rem' }}>{errors.gender}</span>}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Reason for Visit *</label>
                    <textarea className={`form-input${errors.reason?' error':''}`} placeholder="Describe your symptoms or reason..." rows={3} value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} style={{ resize:'vertical' }}/>
                    {errors.reason && <span style={{ color:'#ef4444',fontSize:'0.78rem' }}>{errors.reason}</span>}
                  </div>
                </div>
              </div>

              {/* RIGHT – Date + Slots */}
              <div style={{ display:'flex',flexDirection:'column',gap:24 }}>
                <div className="card" style={{ padding:28 }}>
                  <h2 style={{ fontSize:'1.1rem',marginBottom:20,display:'flex',alignItems:'center',gap:8 }}>
                    <Calendar size={20} color="var(--primary)"/> Select Date
                  </h2>
                  <input type="date" className={`form-input${errors.date?' error':''}`} min={today} value={date} onChange={e=>setDate(e.target.value)}/>
                  {errors.date && <span style={{ color:'#ef4444',fontSize:'0.78rem' }}>{errors.date}</span>}
                </div>

                <div className="card" style={{ padding:28 }}>
                  <h2 style={{ fontSize:'1.1rem',marginBottom:16,display:'flex',alignItems:'center',gap:8 }}>
                    <Clock size={20} color="var(--primary)"/> Available Slots
                  </h2>
                  {!date ? (
                    <p style={{ color:'var(--text-muted)',fontSize:'0.875rem',textAlign:'center',padding:'24px 0' }}>Select a date to see available slots</p>
                  ) : loadingSlots ? (
                    <div style={{ display:'flex',justifyContent:'center',padding:24 }}><Loader2 size={28} color="var(--primary)" style={{ animation:'spin 1s linear infinite' }}/></div>
                  ) : (
                    <>
                      <div style={{ display:'flex',gap:12,flexWrap:'wrap',marginBottom:16,fontSize:'0.75rem' }}>
                        {[['#dcfce7','#166534','Available'],['#fee2e2','#991b1b','Booked'],['#f1f5f9','#64748b','Blocked']].map(([bg,c,l])=>(
                          <span key={l} style={{ display:'flex',alignItems:'center',gap:4 }}>
                            <span style={{ width:10,height:10,borderRadius:'50%',background:bg,border:`1px solid ${c}`,display:'inline-block' }}/>
                            <span style={{ color:'var(--text-muted)' }}>{l}</span>
                          </span>
                        ))}
                      </div>
                      <div style={{ display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8 }}>
                        {slots.map(s=>{
                          const isSelected = selectedSlot === s.time;
                          const disabled = !s.isAvailable;
                          return (
                            <button key={s.time} type="button" disabled={disabled}
                              onClick={()=>setSelectedSlot(s.time)}
                              style={{
                                padding:'10px 6px', borderRadius:10, fontSize:'0.78rem', fontWeight:600, cursor:disabled?'not-allowed':'pointer', transition:'all 0.2s', border:'2px solid',
                                background: isSelected?'var(--primary)': s.isBooked?'#fee2e2': s.isBlocked?'#f1f5f9':'#dcfce7',
                                color: isSelected?'white': s.isBooked?'#991b1b': s.isBlocked?'#64748b':'#166534',
                                borderColor: isSelected?'var(--primary)': s.isBooked?'#fca5a5': s.isBlocked?'#e2e8f0':'#86efac',
                                opacity: disabled?0.7:1,
                              }}>
                              {disabled ? <XCircle size={10} style={{ display:'inline',marginRight:3 }}/> : null}
                              {s.time}
                            </button>
                          );
                        })}
                      </div>
                      {!databaseAvailable && (
                        <div style={{ marginTop:14,padding:'10px 14px',background:'#fef9c3',borderRadius:10,fontSize:'0.82rem',color:'#854d0e',fontWeight:600 }}>
                          Default slots are showing. Start MongoDB to enable booking and real availability.
                        </div>
                      )}
                      {errors.slot && <span style={{ color:'#ef4444',fontSize:'0.78rem',display:'block',marginTop:8 }}>{errors.slot}</span>}
                      {selectedSlot && <div style={{ marginTop:14,padding:'10px 14px',background:'var(--primary-light)',borderRadius:10,fontSize:'0.875rem',color:'var(--primary)',fontWeight:600 }}>Selected: {selectedSlot}</div>}
                    </>
                  )}
                </div>

                <button type="submit" className="btn-primary" disabled={submitting || !databaseAvailable} style={{ padding:'14px',fontSize:'1rem',justifyContent:'center',width:'100%',borderRadius:8,opacity:(!databaseAvailable || submitting)?0.7:1 }}>
                  {submitting ? <><Loader2 size={18} style={{ animation:'spin 1s linear infinite' }}/> Booking...</> : <><CheckCircle size={18}/> Confirm Appointment</>}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* MY APPOINTMENTS */}
      <section style={{ background:'#f8fafc', borderTop:'1px solid var(--border)', padding:'48px 0' }}>
        <div className="container" style={{ maxWidth:900 }}>
          <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:24,flexWrap:'wrap',gap:12 }}>
            <div>
              <div className="badge" style={{ marginBottom:8 }}><ClipboardList size={14}/> Your History</div>
              <h2 style={{ fontSize:'1.4rem',fontFamily:'Poppins,sans-serif' }}>My Appointments</h2>
              <p style={{ color:'var(--text-muted)',fontSize:'0.875rem',marginTop:4 }}>
                Track the status of your past and upcoming bookings.
              </p>
            </div>
            <button
              onClick={() => fetchMyAppointments(form.email)}
              className="btn-secondary"
              style={{ display:'flex',alignItems:'center',gap:6 }}
            >
              <RefreshCw size={15}/> Refresh
            </button>
          </div>

          {loadingMyAppts ? (
            <div style={{ display:'flex',justifyContent:'center',padding:40 }}>
              <Loader2 size={32} color="var(--primary)" style={{ animation:'spin 1s linear infinite' }}/>
            </div>
          ) : myAppointments.length === 0 ? (
            <div className="card" style={{ textAlign:'center',padding:40,color:'var(--text-muted)' }}>
              <ClipboardList size={40} style={{ marginBottom:12,opacity:0.3 }}/>
              <p style={{ fontWeight:600,marginBottom:6 }}>No appointments yet</p>
              <p style={{ fontSize:'0.875rem' }}>Book your first appointment using the form above.</p>
            </div>
          ) : (
            <div style={{ display:'grid',gap:14 }}>
              {myAppointments.map((appt) => {
                const s = STATUS_STYLES[appt.status];
                return (
                  <div key={appt._id} className="card" style={{ padding:'20px 24px' }}>
                    <div style={{ display:'grid',gridTemplateColumns:'1fr auto auto',gap:16,alignItems:'center' }}>
                      {/* Details */}
                      <div>
                        <div style={{ display:'flex',alignItems:'center',gap:10,marginBottom:6 }}>
                          <span style={{ fontWeight:700,fontSize:'1rem' }}>
                            📅 {appt.date}
                          </span>
                          <span style={{ color:'var(--text-muted)',fontSize:'0.9rem' }}>
                            🕐 {appt.timeSlot}
                          </span>
                        </div>
                        <p style={{ color:'var(--text-muted)',fontSize:'0.875rem',marginBottom: appt.notes ? 6 : 0 }}>
                          {appt.reason}
                        </p>
                        {appt.notes && (
                          <div style={{ marginTop:6,padding:'6px 10px',background:'#f1f5f9',borderRadius:6,fontSize:'0.8rem',color:'#475569' }}>
                            📝 Doctor's note: {appt.notes}
                          </div>
                        )}
                      </div>

                      {/* Booked on */}
                      <div style={{ textAlign:'right',color:'var(--text-muted)',fontSize:'0.78rem',whiteSpace:'nowrap' }}>
                        Booked on<br/>
                        <strong>{new Date(appt.createdAt).toLocaleDateString('en-IN', { day:'numeric',month:'short',year:'numeric' })}</strong>
                      </div>

                      {/* Status badge */}
                      <div style={{
                        padding:'6px 14px',
                        borderRadius:20,
                        fontSize:'0.8rem',
                        fontWeight:700,
                        background: s.bg,
                        color: s.color,
                        border: `1px solid ${s.border}`,
                        whiteSpace:'nowrap',
                      }}>
                        {s.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}@media(max-width:768px){form>div{grid-template-columns:1fr!important}.appt-grid{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
