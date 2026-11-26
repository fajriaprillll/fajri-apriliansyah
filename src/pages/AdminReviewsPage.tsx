import { useEffect, useState } from 'react';
import { Check, Copy, LoaderCircle, LogOut, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import { projects } from '../data/projects';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const ADMIN_EMAIL = 'fajriapril78@gmail.com';

type ReviewStatus = 'pending' | 'approved' | 'rejected';
type Review = { id: string; project_title: string; client_name: string; client_role: string | null; client_company: string | null; rating: number; testimonial: string; public_consent: boolean; status: ReviewStatus; created_at: string };
type Invite = { id: string; project_title: string; token_hash: string; expires_at: string; used_at: string | null; created_at: string };

const AdminReviewsPage = () => {
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [loginSent, setLoginSent] = useState(false);
  const [selectedProject, setSelectedProject] = useState(projects[0]?.id ?? '');
  const [createdLink, setCreatedLink] = useState('');
  const [reviews, setReviews] = useState<Review[]>([]);
  const [invites, setInvites] = useState<Invite[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  const loadData = async () => {
    if (!supabase) return;
    const [{ data: reviewData }, { data: inviteData }] = await Promise.all([
      supabase.rpc('admin_list_reviews'),
      supabase.rpc('admin_list_review_invites'),
    ]);
    setReviews((reviewData ?? []) as Review[]);
    setInvites((inviteData ?? []) as Invite[]);
  };

  useEffect(() => {
    const checkAdmin = async () => {
      if (!supabase) return setChecking(false);
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return setChecking(false);
      const { data } = await supabase.rpc('is_review_admin');
      setAuthorized(Boolean(data));
      if (data) await loadData();
      setChecking(false);
    };
    void checkAdmin();
  }, []);

  const login = async () => {
    if (!supabase) return;
    setBusy('login');
    const { error } = await supabase.auth.signInWithOtp({ email: ADMIN_EMAIL, options: { emailRedirectTo: window.location.href } });
    setBusy(null);
    setLoginSent(!error);
    if (error) setNotice('Link login belum dapat dikirim. Coba lagi beberapa saat.');
  };

  const createLink = async () => {
    if (!supabase || !selectedProject) return;
    setBusy('create');
    setNotice('');
    const { data, error } = await supabase.rpc('admin_create_review_invite', { p_project_id: selectedProject });
    setBusy(null);
    if (error || !data?.[0]?.token) return setNotice('Link belum dapat dibuat. Coba muat ulang halaman.');
    const link = `${window.location.origin}/review/${data[0].token}`;
    setCreatedLink(link);
    await navigator.clipboard.writeText(link);
    setNotice('Link berhasil dibuat dan sudah disalin.');
    await loadData();
  };

  const updateStatus = async (reviewId: string, status: ReviewStatus) => {
    if (!supabase) return;
    setBusy(reviewId);
    const { error } = await supabase.rpc('admin_update_review_status', { p_review_id: reviewId, p_status: status });
    setBusy(null);
    if (error) return setNotice('Status review belum dapat diubah.');
    await loadData();
  };

  const deleteReview = async (reviewId: string) => {
    if (!supabase || !window.confirm('Hapus review ini permanen?')) return;
    setBusy(reviewId);
    const { error } = await supabase.rpc('admin_delete_review', { p_review_id: reviewId });
    setBusy(null);
    if (error) return setNotice('Review belum dapat dihapus.');
    await loadData();
  };

  const revokeInvite = async (invite: Invite) => {
    if (!supabase || !window.confirm(`Cabut link untuk ${invite.project_title}?`)) return;
    setBusy(invite.id);
    const { error } = await supabase.rpc('admin_revoke_review_invite', { p_token_hash: invite.token_hash });
    setBusy(null);
    if (error) return setNotice('Link belum dapat dicabut.');
    await loadData();
  };

  const logout = async () => { await supabase?.auth.signOut(); window.location.reload(); };

  if (!isSupabaseConfigured) return <AdminShell><p className="text-muted">Supabase belum dikonfigurasi.</p></AdminShell>;
  if (checking) return <AdminShell><div className="flex items-center gap-3 text-muted"><LoaderCircle className="animate-spin" size={20} /> Memeriksa akses...</div></AdminShell>;
  if (!authorized) return <AdminShell><div className="max-w-md"><ShieldCheck className="text-accent-soft mb-5" size={34} /><h1 className="text-3xl font-bold text-primary tracking-tighter mb-3">Manage client reviews</h1><p className="text-muted leading-relaxed mb-7">Masuk dengan email owner untuk membuat link, memeriksa review, dan mengatur apa yang tampil publik.</p><button onClick={login} disabled={busy === 'login'} className="btn-elegant w-full disabled:opacity-60">{busy === 'login' ? 'Mengirim link...' : 'Kirim link login ke email owner'}</button>{loginSent && <p className="text-sm text-emerald-700 mt-4">Link login sudah dikirim. Buka inbox, lalu kembali ke halaman ini.</p>}{notice && <p className="text-sm text-rose-700 mt-4">{notice}</p>}</div></AdminShell>;

  const pendingReviews = reviews.filter((review) => review.status === 'pending');
  const liveReviews = reviews.filter((review) => review.status === 'approved');
  const activeInvites = invites.filter((invite) => !invite.used_at && new Date(invite.expires_at) > new Date());

  return <AdminShell>
    <div className="flex items-start justify-between gap-5 mb-10"><div><p className="text-xs uppercase tracking-[0.2em] font-bold text-accent-soft mb-3">Private admin</p><h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tighter">Client reviews</h1></div><button onClick={logout} className="p-3 text-muted hover:text-primary" aria-label="Keluar"><LogOut size={19} /></button></div>
    <section className="border-y border-charcoal-line py-7 mb-10"><label className="review-label" htmlFor="project">Buat link untuk proyek</label><div className="flex flex-col sm:flex-row gap-3"><select id="project" value={selectedProject} onChange={(event) => setSelectedProject(event.target.value)} className="review-input flex-1"><option value="" disabled>Pilih proyek</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}</select><button onClick={createLink} disabled={busy === 'create'} className="btn-elegant whitespace-nowrap inline-flex items-center justify-center gap-2 disabled:opacity-60"><Plus size={17} /> {busy === 'create' ? 'Membuat...' : 'Buat link'}</button></div>{createdLink && <div className="mt-5 p-4 rounded-2xl bg-indigo-300/10 border border-indigo-300/20"><p className="text-xs text-indigo-100 mb-3">Kirim link ini ke client. Link berlaku 14 hari dan hanya bisa dipakai sekali.</p><div className="flex items-center gap-3"><code className="text-xs text-copy break-all flex-1">{createdLink}</code><button onClick={() => navigator.clipboard.writeText(createdLink)} className="p-2 text-indigo-100 hover:text-primary" aria-label="Salin link"><Copy size={17} /></button></div></div>}{notice && <p className="text-sm text-emerald-700 mt-4">{notice}</p>}</section>
    <ReviewGroup title={`Perlu ditinjau (${pendingReviews.length})`} empty="Belum ada review baru." hasItems={pendingReviews.length > 0}>{pendingReviews.map((review) => <ReviewItem key={review.id} review={review} busy={busy === review.id} onApprove={() => updateStatus(review.id, 'approved')} onReject={() => updateStatus(review.id, 'rejected')} onDelete={() => deleteReview(review.id)} />)}</ReviewGroup>
    <ReviewGroup title={`Sudah tampil (${liveReviews.length})`} empty="Belum ada review yang tampil publik." hasItems={liveReviews.length > 0}>{liveReviews.map((review) => <ReviewItem key={review.id} review={review} busy={busy === review.id} onReject={() => updateStatus(review.id, 'rejected')} onDelete={() => deleteReview(review.id)} />)}</ReviewGroup>
    <section><h2 className="text-xl font-bold text-primary mb-4">Link aktif ({activeInvites.length})</h2>{activeInvites.length === 0 ? <p className="text-sm text-primary0">Tidak ada link yang belum digunakan.</p> : <div className="space-y-3">{activeInvites.map((invite) => <div key={invite.id} className="flex items-center justify-between gap-4 border border-charcoal-line rounded-2xl p-4"><div><p className="font-semibold text-primary">{invite.project_title}</p><p className="text-xs text-primary0 mt-1">Berakhir {new Date(invite.expires_at).toLocaleDateString('id-ID')}</p></div><button onClick={() => revokeInvite(invite)} disabled={busy === invite.id} className="text-xs font-bold text-rose-700 hover:text-rose-800">Cabut</button></div>)}</div>}</section>
  </AdminShell>;
};

const ReviewGroup = ({ title, empty, hasItems, children }: { title: string; empty: string; hasItems: boolean; children: React.ReactNode }) => <section className="mb-10"><h2 className="text-xl font-bold text-primary mb-4">{title}</h2>{hasItems ? <div className="space-y-4">{children}</div> : <p className="text-sm text-primary0">{empty}</p>}</section>;
const ReviewItem = ({ review, busy, onApprove, onReject, onDelete }: { review: Review; busy: boolean; onApprove?: () => void; onReject: () => void; onDelete: () => void }) => <article className="border border-charcoal-line rounded-2xl p-5"><div className="flex items-start justify-between gap-4 mb-4"><div><p className="font-bold text-primary">{review.client_name} <span className="text-primary0 font-normal">for {review.project_title}</span></p><p className="text-sm text-primary0 mt-1">{[review.client_role, review.client_company].filter(Boolean).join(', ')}</p></div><p className="text-accent-soft font-bold">{review.rating}/5</p></div><p className="text-copy leading-relaxed">“{review.testimonial}”</p><div className="flex flex-wrap gap-3 mt-5">{onApprove && <button onClick={onApprove} disabled={busy} className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 hover:text-emerald-800"><Check size={16} /> Approve</button>}<button onClick={onReject} disabled={busy} className="inline-flex items-center gap-2 text-xs font-bold text-muted hover:text-primary"><X size={16} /> Sembunyikan</button><button onClick={onDelete} disabled={busy} className="inline-flex items-center gap-2 text-xs font-bold text-rose-700 hover:text-rose-800"><Trash2 size={16} /> Hapus</button></div></article>;
const AdminShell = ({ children }: { children: React.ReactNode }) => <main className="relative z-10 min-h-[100dvh] px-6 py-24"><div className="max-w-3xl mx-auto elegant-card p-6 md:p-10">{children}</div></main>;

export default AdminReviewsPage;
