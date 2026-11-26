import { useEffect, useState } from 'react';
import { Quote, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';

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

    const controller = new AbortController();
    const loadReviews = async () => {
      const { data, error } = await client
        .from('approved_reviews')
        .select('id, client_name, client_role, client_company, rating, testimonial, project_title')
        .order('published_at', { ascending: false })
        .limit(6)
        .abortSignal(controller.signal);

      if (!controller.signal.aborted && !error && data) {
        setReviews(data as Review[]);
      }
    };

    void loadReviews();
    return () => controller.abort();
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="mx-auto max-w-6xl px-6 pt-2 pb-10 md:pt-0 md:pb-16" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="mb-6 text-[clamp(2.125rem,6vw,3.75rem)] leading-none font-black tracking-[-0.06em] md:mb-8">Client Reviews</h2>
      <div className={reviews.length > 1 ? 'grid gap-4 md:grid-cols-2 md:gap-6' : 'max-w-2xl'}>
        {reviews.map(review => {
          const byline = [review.client_role, review.client_company].filter(Boolean).join(' · ');

          return (
            <figure key={review.id} className="flex min-w-0 flex-col rounded-2xl border border-charcoal-line bg-charcoal-surface p-5 md:p-7">
              <div className="mb-4 flex items-center justify-between gap-4 text-accent-soft">
                <Quote size={22} aria-hidden="true" />
                <div role="img" aria-label={`${review.rating} dari 5 bintang`} className="flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} size={15} aria-hidden="true" fill={index < review.rating ? 'currentColor' : 'none'} className={index < review.rating ? '' : 'text-primary0'} />
                  ))}
                </div>
              </div>
              <blockquote className="mb-5 flex-1 leading-relaxed wrap-anywhere whitespace-pre-line text-copy">
                {review.testimonial}
              </blockquote>
              <figcaption className="border-t border-charcoal-line pt-4 text-sm leading-relaxed wrap-anywhere">
                <p className="font-bold text-primary">{review.client_name}</p>
                {byline && <p className="mt-0.5 text-copy">{byline}</p>}
                <p className="mt-2 font-medium text-accent-soft">{review.project_title}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
};

export default Testimonials;
