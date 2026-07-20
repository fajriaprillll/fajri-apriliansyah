import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

type Review = {
  id: string;
  client_name: string;
  client_role: string | null;
  client_company: string | null;
  rating: number;
  testimonial: string;
  project_title: string;
};

const Testimonials = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const client = supabase;
    if (!client) return;

    const loadReviews = async () => {
      const { data } = await client
        .from('approved_reviews')
        .select('id, client_name, client_role, client_company, rating, testimonial, project_title')
        .order('published_at', { ascending: false })
        .limit(6);

      if (data) setReviews(data as Review[]);
    };

    void loadReviews();
  }, []);

  if (!isSupabaseConfigured) return null;

  return (
    <section id="reviews" className="section-container pt-0" aria-labelledby="reviews-heading">
      <div className="max-w-2xl mb-12">
        <h2 id="reviews-heading" className="text-4xl md:text-6xl font-bold tracking-tighter mb-5">CLIENT REVIEWS</h2>
        <p className="text-zinc-500 text-base md:text-lg">Testimoni dari client yang telah menyetujui publikasi ulasannya.</p>
      </div>
      {reviews.length === 0 ? (
        <div className="border-t border-white/10 pt-8 max-w-xl">
          <p className="text-zinc-500 leading-relaxed">Testimoni yang telah disetujui akan tampil di sini setelah proyek selesai.</p>
        </div>
      ) : (
      <div className="grid md:grid-cols-2 gap-6">
        {reviews.map((review, index) => (
          <motion.article
            key={review.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className="elegant-card p-7 md:p-8"
          >
            <div className="flex items-center justify-between gap-4 mb-7">
              <Quote size={22} className="text-indigo-300" aria-hidden="true" />
              <div className="flex gap-1 text-indigo-200" aria-label={`${review.rating} dari 5 bintang`}>
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} size={14} fill={starIndex < review.rating ? 'currentColor' : 'none'} className={starIndex < review.rating ? '' : 'text-zinc-700'} />
                ))}
              </div>
            </div>
            <p className="text-zinc-300 leading-relaxed mb-8">“{review.testimonial}”</p>
            <div className="border-t border-white/5 pt-5">
              <p className="font-bold text-white">{review.client_name}</p>
              <p className="text-sm text-zinc-500 mt-1">{[review.client_role, review.client_company].filter(Boolean).join(', ') || review.project_title}</p>
              <p className="text-xs text-indigo-200/70 mt-3">{review.project_title}</p>
            </div>
          </motion.article>
        ))}
      </div>
      )}
    </section>
  );
};

export default Testimonials;
