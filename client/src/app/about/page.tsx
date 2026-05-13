import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Award, BookOpen, Globe, Heart, Star, Shield, CheckCircle, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Doctor',
  description: 'Learn about Dr. Prakash - General Physician with 15+ years of experience, qualifications, specializations, and patient care philosophy.',
};

const achievements = [
  { icon: Award, title: 'Best Physician Award', desc: 'Karnataka Medical Association, 2022', color: '#f59e0b' },
  { icon: Star, title: 'Excellence in Patient Care', desc: 'District Health Department, 2020', color: '#8b5cf6' },
  { icon: Shield, title: 'Community Health Champion', desc: 'Local Government Recognition, 2019', color: '#10b981' },
  { icon: BookOpen, title: 'Published Research', desc: '5+ research papers in indexed journals', color: '#2563eb' },
];

const qualifications = [
  { degree: 'MBBS', institution: 'Rajiv Gandhi University of Health Sciences', year: '2005' },
  { degree: 'MD – General Medicine', institution: 'Bangalore Medical College', year: '2009' },
  { degree: 'Certificate in Diabetology', institution: 'Dr. Mohan\'s Diabetes Specialities Centre', year: '2012' },
  { degree: 'Advanced Cardiac Life Support', institution: 'American Heart Association', year: '2015' },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section style={{ background:'#f8fafc', padding:'56px 0', borderBottom:'1px solid var(--border)' }}>
        <div className="container" style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:60,alignItems:'center' }}>
          <div>
            <div className="badge"><Heart size={14}/> About The Doctor</div>
            <h1 className="section-title">Dr. <span className="gradient-text">Prakash</span></h1>
            <p style={{ fontSize:'1.15rem',color:'var(--primary)',fontWeight:600,marginBottom:12 }}>MBBS, MD – General Physician</p>
            <p style={{ color:'var(--text-muted)',lineHeight:1.8,marginBottom:24 }}>
              A passionate and dedicated physician serving the community with evidence-based medicine and compassionate care since 2009. Committed to making quality healthcare accessible to every family.
            </p>
            <div style={{ display:'flex',gap:12,flexWrap:'wrap',marginBottom:28 }}>
              {[['15+','Years Experience'],['0','Patients'],['0','Rating'],['0','Appointments']].map(([v,l])=>(
                <div key={l} style={{ textAlign:'center',padding:'14px 20px',background:'white',borderRadius:8,border:'1px solid var(--border)' }}>
                  <div style={{ fontWeight:800,fontSize:'1.3rem',color:'var(--primary)' }}>{v}</div>
                  <div style={{ fontSize:'0.75rem',color:'var(--text-muted)' }}>{l}</div>
                </div>
              ))}
            </div>
            <Link href="/login" className="btn-primary"><Calendar size={16}/> Book Appointment</Link>
          </div>
          <div style={{ display:'flex',justifyContent:'center' }}>
            <div style={{ position:'relative',width:320,height:380,borderRadius:8,overflow:'hidden',border:'1px solid var(--border)' }}>
              <Image src="/doctor.png" alt="Dr. Prakash" fill style={{ objectFit:'cover',objectPosition:'top' }} priority/>
            </div>
          </div>
        </div>
      </section>

      {/* QUALIFICATIONS */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign:'center',marginBottom:48 }}>
            <div className="badge" style={{ margin:'0 auto 12px' }}><BookOpen size={14}/> Education</div>
            <h2 className="section-title">Qualifications & <span className="gradient-text">Education</span></h2>
          </div>
          <div style={{ maxWidth:800,margin:'0 auto',display:'flex',flexDirection:'column',gap:0 }}>
            {qualifications.map((q,i)=>(
              <div key={i} style={{ display:'flex',gap:24,paddingBottom:32,position:'relative' }}>
                <div style={{ display:'flex',flexDirection:'column',alignItems:'center' }}>
                  <div style={{ width:44,height:44,borderRadius:8,background:'var(--primary)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                    <BookOpen size={20} color="white"/>
                  </div>
                  {i<qualifications.length-1 && <div style={{ width:2,flex:1,background:'var(--border)',marginTop:8 }}/>}
                </div>
                <div className="card" style={{ flex:1,marginBottom:0 }}>
                  <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:8 }}>
                    <div>
                      <h3 style={{ fontSize:'1rem',marginBottom:4 }}>{q.degree}</h3>
                      <p style={{ color:'var(--text-muted)',fontSize:'0.875rem' }}>{q.institution}</p>
                    </div>
                    <span style={{ background:'var(--primary-light)',color:'var(--primary)',padding:'4px 10px',borderRadius:6,fontSize:'0.8rem',fontWeight:600 }}>{q.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALIZATIONS */}
      <section className="section" style={{ background:'#f8fafc', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign:'center',marginBottom:48 }}>
            <div className="badge" style={{ margin:'0 auto 12px' }}><Shield size={14}/> Expertise</div>
            <h2 className="section-title">Areas of <span className="gradient-text">Specialization</span></h2>
          </div>
          <div className="grid-3">
            {[
              { title:'Diabetes Management',desc:'Expert in Type 1 & 2 diabetes, insulin therapy, and dietary counselling for blood sugar control.',icon:'🩺'},
              { title:'Hypertension Care',desc:'Comprehensive blood pressure management with lifestyle modification and medication.',icon:'❤️'},
              { title:'Preventive Medicine',desc:'Annual health screenings, lifestyle counselling, and early disease detection programs.',icon:'🛡️'},
              { title:'Respiratory Diseases',desc:'Management of asthma, bronchitis, and chronic respiratory conditions.',icon:'🫁'},
              { title:'Gastroenterology',desc:'Diagnosis and treatment of digestive disorders, acidity, and gut health issues.',icon:'🔬'},
              { title:'Child & Family Care',desc:'Paediatric consultations, vaccination schedules, and family health management.',icon:'👶'},
            ].map(s=>(
              <div key={s.title} className="card">
                <div style={{ fontSize:'2.2rem',marginBottom:12 }}>{s.icon}</div>
                <h3 style={{ fontSize:'1rem',marginBottom:8 }}>{s.title}</h3>
                <p style={{ color:'var(--text-muted)',fontSize:'0.875rem',lineHeight:1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign:'center',marginBottom:48 }}>
            <div className="badge" style={{ margin:'0 auto 12px' }}><Award size={14}/> Recognition</div>
            <h2 className="section-title">Awards & <span className="gradient-text">Achievements</span></h2>
          </div>
          <div className="grid-2" style={{ maxWidth:800,margin:'0 auto' }}>
            {achievements.map(a=>(
              <div key={a.title} className="card" style={{ display:'flex',gap:16,alignItems:'flex-start' }}>
                <div style={{ width:48,height:48,borderRadius:12,background:`${a.color}15`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                  <a.icon size={22} color={a.color}/>
                </div>
                <div>
                  <h3 style={{ fontSize:'0.95rem',marginBottom:4 }}>{a.title}</h3>
                  <p style={{ color:'var(--text-muted)',fontSize:'0.82rem' }}>{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY + LANGUAGES */}
      <section className="section" style={{ background:'#0f172a',color:'white' }}>
        <div className="container" style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:48 }}>
          <div>
            <div style={{ display:'flex',alignItems:'center',gap:8,marginBottom:20 }}>
              <Heart size={22} color="#f87171"/>
              <h2 style={{ color:'white',fontSize:'1.4rem' }}>Patient Care Philosophy</h2>
            </div>
            <p style={{ color:'#94a3b8',lineHeight:1.9,marginBottom:16 }}>
              "I believe every patient deserves to be heard, understood, and treated with dignity. Medicine is not just about prescriptions — it is about building trust and guiding patients toward a healthier life."
            </p>
            <p style={{ color:'#94a3b8',lineHeight:1.9 }}>
              Dr. Prakash follows a holistic approach - addressing not just the symptoms but the root cause, lifestyle, and mental well-being of every patient.
            </p>
          </div>
          <div>
            <div style={{ display:'flex',alignItems:'center',gap:8,marginBottom:20 }}>
              <Globe size={22} color="#60a5fa"/>
              <h2 style={{ color:'white',fontSize:'1.4rem' }}>Languages Spoken</h2>
            </div>
            {['Kannada (Native)','English (Fluent)','Hindi (Fluent)','Telugu (Conversational)'].map(l=>(
              <div key={l} style={{ display:'flex',alignItems:'center',gap:10,padding:'12px 0',borderBottom:'1px solid rgba(255,255,255,0.08)' }}>
                <CheckCircle size={16} color="#10b981"/>
                <span style={{ color:'#cbd5e1' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
