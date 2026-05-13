'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, CheckCircle, LogOut, RefreshCw, XCircle } from 'lucide-react';
import { api } from '@/lib/api';
import toast from 'react-hot-toast';

type Appointment = {
  _id: string;
  patientName: string;
  phone: string;
  email: string;
  age: number;
  gender: string;
  date: string;
  timeSlot: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');

  const loadAppointments = async () => {
    setLoading(true);
    try {
      const query = status ? `?status=${status}` : '';
      const data = await api.get(`/appointments${query}`);
      setAppointments(data.appointments || []);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Could not load appointments');
      if (err instanceof Error && err.message.toLowerCase().includes('authorized')) {
        router.push('/admin');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) {
      router.push('/admin');
      return;
    }
    loadAppointments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const updateAppointment = async (id: string, nextStatus: 'approved' | 'rejected') => {
    try {
      await api.patch(`/appointments/${id}/status`, { status: nextStatus });
      toast.success(`Appointment ${nextStatus}`);
      setAppointments((items) => items.map((item) => item._id === id ? { ...item, status: nextStatus } : item));
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Could not update appointment');
    }
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    router.push('/admin');
  };

  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'center', marginBottom: 24, flexWrap: 'wrap' }}>
          <div>
            <div className="badge"><Calendar size={14} /> Doctor Admin</div>
            <h1 style={{ fontSize: '1.8rem', marginBottom: 6 }}>Appointments</h1>
            <p style={{ color: 'var(--text-muted)' }}>Dr. Prakash can accept or reject patient requests here.</p>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <select className="form-input" value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: 150 }}>
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <button className="btn-secondary" onClick={loadAppointments}><RefreshCw size={16} /> Refresh</button>
            <button className="btn-secondary" onClick={logout}><LogOut size={16} /> Logout</button>
          </div>
        </div>

        {loading ? (
          <div className="card">Loading appointments...</div>
        ) : appointments.length === 0 ? (
          <div className="card">No appointments found.</div>
        ) : (
          <div style={{ display: 'grid', gap: 14 }}>
            {appointments.map((appointment) => (
              <div key={appointment._id} className="card">
                <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr auto', gap: 18, alignItems: 'start' }}>
                  <div>
                    <h2 style={{ fontSize: '1.05rem', marginBottom: 6 }}>{appointment.patientName}</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{appointment.email} | {appointment.phone}</p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Age {appointment.age}, {appointment.gender}</p>
                    <p style={{ marginTop: 10 }}>{appointment.reason}</p>
                  </div>
                  <div>
                    <p><strong>Date:</strong> {appointment.date}</p>
                    <p><strong>Time:</strong> {appointment.timeSlot}</p>
                    <span className={`status-${appointment.status}`} style={{ display: 'inline-block', marginTop: 8 }}>{appointment.status}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    <button className="btn-green" disabled={appointment.status === 'approved'} onClick={() => updateAppointment(appointment._id, 'approved')}>
                      <CheckCircle size={16} /> Accept
                    </button>
                    <button className="btn-secondary" disabled={appointment.status === 'rejected'} onClick={() => updateAppointment(appointment._id, 'rejected')}>
                      <XCircle size={16} /> Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <style>{`@media(max-width:800px){.card>div{grid-template-columns:1fr!important}}`}</style>
    </section>
  );
}
