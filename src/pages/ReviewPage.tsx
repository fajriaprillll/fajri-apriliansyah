import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, LoaderCircle, Mail, Star } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

type Invite = { project_title: string; expires_at: string; is_valid: boolean };

const ReviewPage = () => {
  const { token = '' } = useParams();
  const [invite, setInvite] = useState<Invite | null>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [testimonial, setTestimonial] = useState('');
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<'idle' | 'sending' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadInvite = async () => {
      if (!supabase || !token) return setLoading(false);
      const [{ data: inviteData }, { data: sessionData }] = await Promise.all([
        supabase.rpc('get_review_invite', { p_token: token }),
        supabase.auth.getSession(),
      ]);
      setInvite((inviteData?.[0] as Invite | undefined) ?? null);
      setVerified(Boolean(sessionData.session));
      setLoading(false);
    };
    void loadInvite();
  }, [token]);

  const sendMagicLink = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setStatus('sending');
    setMessage('');
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.href },
    });
    if (error) {
      setStatus('error');
      setMessage('Email tidak dapat dikirim. Silakan coba lagi.');
      return;
    }
    setEmailSent(true);
    setStatus('idle');
  };

  const submitReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setStatus('submitting');
    setMessage('');
    const { error } = await supabase.rpc('submit_project_review', {
      p_token: token,
      p_client_name: name,
      p_client_role: role || null,
      p_client_company: company || null,
      p_rating: rating,
      p_testimonial: testimonial,
      p_public_consent: consent,
    });
    if (error) {
      setStatus('error');
      setMessage('Review belum dapat dikirim. Pastikan kamu membuka link dari email undangan yang benar.');
      return;
    }
    setStatus('success');
  };

  if (!isSupabaseConfigured) return <ReviewShell><Notice title="Review belum aktif" text="Sistem review sedang disiapkan. Silakan hubungi Fajri melalui email untuk memberikan testimoni." /></ReviewShell>;
  if (loading) return <ReviewShell><div className="flex items-center gap-3 text-zinc-400"><LoaderCircle className="animate-spin" size={20} /> Memeriksa undangan...</div></ReviewShell>;
  if (!invite?.is_valid) return <ReviewShell><Notice title="Link review tidak valid" text="Link ini mungkin sudah dipakai atau masa berlakunya telah berakhir." /></ReviewShell>;
  if (status === 'success') return <ReviewShell><Notice title="Terima kasih" text="Review kamu sudah diterima dan akan ditinjau sebelum dipublikasikan." success /></ReviewShell>;

  return (
    <ReviewShell>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-200 mb-4">Client review</p>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-5">Bagikan pengalamanmu.</h1>
      <p className="text-zinc-400 leading-relaxed mb-9">Review ini untuk proyek <span className="text-white font-semibold">{invite.project_title}</span>. Link ini hanya berlaku untuk satu pengiriman.</p>

      {!verified ? (
        <form onSubmit={sendMagicLink} className="space-y-5">
          <label className="block text-sm font-semibold text-zinc-300" htmlFor="review-email">Email yang menerima undangan</label>
          <input id="review-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="review-input" placeholder="nama@perusahaan.com" />
          <button type="submit" disabled={status === 'sending'} className="btn-elegant w-full inline-flex items-center justify-center gap-2 disabled:opacity-60"><Mail size={17} /> {status === 'sending' ? 'Mengirim...' : 'Kirim link verifikasi'}</button>
          {emailSent && <p className="text-sm text-emerald-300">Cek inbox email-mu, lalu buka link verifikasi untuk melanjutkan.</p>}
          {status === 'error' && <p className="text-sm text-rose-300">{message}</p>}
        </form>
      ) : (
        <form onSubmit={submitReview} className="space-y-6">
          <fieldset><legend className="text-sm font-semibold text-zinc-300 mb-3">Penilaian keseluruhan</legend><div className="flex gap-2">{[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" onClick={() => setRating(value)} className="p-2 text-indigo-200 hover:text-white" aria-label={`${value} bintang`}><Star size={26} fill={value <= rating ? 'currentColor' : 'none'} className={value <= rating ? '' : 'text-zinc-700'} /></button>)}</div></fieldset>
          <div className="grid md:grid-cols-2 gap-5"><Field label="Nama" value={name} setValue={setName} required /><Field label="Jabatan" value={role} setValue={setRole} /><Field label="Perusahaan" value={company} setValue={setCompany} /></div>
          <div><label className="review-label" htmlFor="testimonial">Testimoni</label><textarea id="testimonial" required rows={5} minLength={20} maxLength={800} value={testimonial} onChange={(event) => setTestimonial(event.target.value)} className="review-input resize-y" placeholder="Ceritakan pengalaman bekerja sama dalam proyek ini." /></div>
          <label className="flex items-start gap-3 text-sm text-zinc-400 cursor-pointer"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-1 accent-indigo-400" />Saya mengizinkan testimoni ini ditampilkan di portofolio setelah disetujui.</label>
          {status === 'error' && <p className="text-sm text-rose-300">{message}</p>}
          <button type="submit" disabled={status === 'submitting'} className="btn-elegant w-full disabled:opacity-60">{status === 'submitting' ? 'Mengirim review...' : 'Kirim review'}</button>
        </form>
      )}
    </ReviewShell>
  );
};

const Field = ({ label, value, setValue, required = false }: { label: string; value: string; setValue: (value: string) => void; required?: boolean }) => <div><label className="review-label">{label}</label><input required={required} value={value} onChange={(event) => setValue(event.target.value)} className="review-input" /></div>;
const Notice = ({ title, text, success = false }: { title: string; text: string; success?: boolean }) => <div><CheckCircle2 className={success ? 'text-emerald-300 mb-5' : 'text-zinc-500 mb-5'} size={32} /><h1 className="text-3xl font-bold text-white mb-3">{title}</h1><p className="text-zinc-400 leading-relaxed mb-8">{text}</p><Link to="/" className="btn-elegant inline-block">Kembali ke portofolio</Link></div>;
const ReviewShell = ({ children }: { children: React.ReactNode }) => <main className="relative z-10 min-h-[100dvh] px-6 py-24 flex items-center justify-center"><section className="w-full max-w-2xl elegant-card p-7 md:p-12">{children}</section></main>;

export default ReviewPage;
