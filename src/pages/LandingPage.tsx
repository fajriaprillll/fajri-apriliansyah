import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ChartNoAxesCombined, Mail, MapPin, Package } from 'lucide-react';
import CoreStack from '../components/CoreStack';
import DarkVeil from '../components/DarkVeil';
import { socials } from '../components/Footer';
import HeroDither from '../components/HeroDither';
import ProjectCard from '../components/ProjectCard';
import SpotlightCard from '../components/SpotlightCard';
import { projects } from '../data/projects';
import { profileData } from '../data/profile';
import Testimonials from '../components/Testimonials';

const LandingPage = () => {
  const shouldReduceMotion = useReducedMotion();

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    const mailtoUrl = `mailto:${profileData.contact.email}?subject=Project Inquiry from ${name}&body=Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    window.location.href = mailtoUrl;
  };

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
      className="overflow-hidden"
    >
      <section className="portfolio-hero relative isolate" aria-labelledby="portfolio-name">
        <HeroDither />
        <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-14 md:pt-40 md:pb-20">
          <p className="mb-6 font-mono text-xs leading-relaxed font-semibold tracking-[0.13em] text-accent-mint uppercase md:mb-7">
            Full-stack developer · Fokus backend
          </p>
          <h1 id="portfolio-name" className="portfolio-hero-name mb-6 font-black text-zinc-50 uppercase md:mb-8">
            {profileData.name}
          </h1>
          <p className="mb-7 max-w-[26rem] text-base leading-relaxed text-zinc-300 md:mb-8 md:text-lg">
            Saya membangun backend, API, dan sistem yang membantu tim menjalankan operasional bisnis sehari-hari.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:gap-x-7">
            <a href="#projects" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent-mint px-5 py-3 text-sm font-bold text-[#101612] transition-colors hover:bg-[#d2fbe8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-mint">
              View Work <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center rounded px-2 text-sm font-semibold text-zinc-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-mint">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 pb-10 md:pb-12" aria-labelledby="featured-erp">
        <div className="grid gap-5 rounded-2xl border border-[#293b33] bg-[#101612] p-5 sm:p-7 md:grid-cols-[1fr_auto] md:items-center md:gap-10 lg:px-9 lg:py-8">
          <div>
            <p className="mb-2 font-mono text-xs font-semibold tracking-[0.13em] text-accent-mint uppercase">Pekerjaan saat ini</p>
            <h2 id="featured-erp" className="mb-2 text-[clamp(1.375rem,4.8vw,2rem)] leading-tight tracking-tight text-zinc-50">ERP Hyundai Adisucipto</h2>
            <p className="max-w-lg text-sm leading-relaxed text-zinc-300 md:text-base">
              Sistem internal untuk memantau dan mengelola operasional harian Hyundai Adisucipto.
            </p>
          </div>
          <ul aria-label="Kontribusi" className="grid gap-2.5 border-t border-[#293b33] pt-4 text-sm font-medium text-zinc-200 md:border-t-0 md:border-l md:pt-0 md:pl-7">
            <li className="flex items-center gap-2.5">
              <Package size={17} className="shrink-0 text-accent-mint" aria-hidden="true" />
              Pengembangan modul inventaris
            </li>
            <li className="flex items-center gap-2.5">
              <ChartNoAxesCombined size={17} className="shrink-0 text-accent-mint" aria-hidden="true" />
              Perancangan dashboard KPI
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-10 md:pb-16" aria-label="Ringkasan profil">
        <div className="grid grid-cols-3 gap-4 md:gap-8 border-y border-white/5 py-8 md:py-10">
          <div className="text-center"><div className="text-xl md:text-3xl font-bold text-white mb-1">Fullstack</div><div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Focus</div></div>
          <div className="text-center"><div className="text-xl md:text-3xl font-bold text-white mb-1">{profileData.stats.projects}</div><div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Projects</div></div>
          <div className="text-center"><div className="text-xl md:text-3xl font-bold text-white mb-1">S1</div><div className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Informatika</div></div>
        </div>
      </section>

      <section id="selected-work" className="mb-10 border-y border-white/[0.07] bg-[#101113] md:mb-16" aria-labelledby="selected-work-heading">
        <div className="mx-auto max-w-6xl px-6 py-9 md:py-14">
          <div className="mb-6 max-w-2xl md:mb-8">
            <h2 id="selected-work-heading" className="mb-2.5 text-[clamp(2.125rem,6vw,3.75rem)] leading-none font-black tracking-[-0.06em] text-zinc-50">Selected Work</h2>
            <p className="text-base leading-relaxed text-zinc-300 md:text-lg">Proyek web untuk bisnis dan pembelajaran.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {projects.map(project => <ProjectCard key={project.id} project={project} />)}
          </div>
        </div>
      </section>

      <Testimonials />

      <CoreStack />

      <section id="about" className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-10 md:grid-cols-[minmax(0,1fr)_clamp(13.5rem,27vw,18rem)] md:gap-12 md:py-16 lg:gap-16" aria-labelledby="about-heading">
        <div>
          <h2 id="about-heading" className="mb-5 text-[clamp(2.125rem,6vw,3.75rem)] leading-none font-black tracking-[-0.06em]">Behind the Code</h2>
          <div className="max-w-2xl space-y-4 text-base leading-relaxed text-zinc-300 md:text-lg">
            <p>{profileData.about.description}</p>
            <p>{profileData.about.subDescription}</p>
          </div>
        </div>
        <div className="relative aspect-[3/4] w-[clamp(12rem,58vw,16rem)] max-w-full justify-self-center overflow-hidden rounded-2xl border border-mint-line bg-mint-surface md:w-full md:justify-self-end">
          <img src={profileData.about.image} alt={profileData.name} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-top" />
        </div>
      </section>

      <section id="experience" className="border-y border-white/[0.07] bg-[#101113]" aria-labelledby="experience-heading">
        <div className="mx-auto max-w-6xl px-6 py-9 md:py-14">
          <h2 id="experience-heading" className="mb-7 text-[clamp(2.125rem,6vw,3.75rem)] leading-none font-black tracking-[-0.06em] md:mb-9">Experience</h2>
          <motion.ol initial={shouldReduceMotion ? false : { opacity: 0.8 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: shouldReduceMotion ? 0 : 0.35 }} className="ml-1 max-w-5xl border-l border-mint-line">
            {profileData.experience.map(exp => (
              <li key={exp.company} className="relative grid gap-2.5 pb-5 pl-5 last:pb-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-5 md:pb-7 md:pl-7">
                <span aria-hidden="true" className="absolute top-2 -left-[4.5px] size-2 rounded-full bg-accent-mint" />
                <p className="pt-0.5 font-mono text-xs leading-relaxed font-semibold text-accent-mint md:text-[0.8125rem]">{exp.period}</p>
                <article className="rounded-xl border border-white/10 bg-[#181b1a] p-4 md:p-5">
                  <h3 className="text-xl leading-tight tracking-tight text-zinc-50 md:text-2xl">{exp.role}</h3>
                  <p className="mt-1 text-sm leading-snug font-semibold text-[#c0d6cb] md:text-base">{exp.company}</p>
                  <p className="mt-2.5 text-sm leading-normal text-zinc-200 md:text-base">{exp.summary}</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-normal text-zinc-300 marker:text-accent-mint/70">
                    {exp.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </article>
              </li>
            ))}
          </motion.ol>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pt-8 pb-24 md:pt-20 md:pb-32" aria-labelledby="contact-heading">
        <div className="contact-panel relative isolate grid gap-6 overflow-hidden rounded-3xl border border-[#2b3e35] bg-[#0b110e] p-5 sm:gap-8 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-12 lg:p-10 xl:gap-16 xl:p-12">
          <div className="contact-veil" aria-hidden="true">
            <DarkVeil
              color="#68d5a9"
              speed={0.18}
              flow={0.72}
              rotation={-18}
              brightness={0.78}
              sheen={0.36}
              grain={0.015}
              fade={0.32}
              quality={0.4}
              dpr={1}
              intro={false}
              mouseInteraction={false}
              paused={shouldReduceMotion ?? false}
            />
          </div>
          <div className="relative min-w-0 pt-2 lg:pt-0">
            <h2 id="contact-heading" className="mb-5 text-[clamp(2.75rem,9vw,5rem)] leading-[0.9] font-black tracking-[-0.07em] text-zinc-50">
              LET'S<br />CONNECT.
            </h2>
            <p className="mb-6 max-w-sm text-base leading-relaxed text-[#d3e0d8] md:mb-8">
              Saya selalu terbuka untuk ide baru, peluang kerja, atau diskusi tentang teknologi.
            </p>
            <ul className="grid gap-3.5 text-sm font-semibold text-zinc-100 sm:text-base">
              <li className="flex min-w-0 items-center gap-3">
                <Mail size={18} className="shrink-0 text-accent-mint" aria-hidden="true" />
                <a href={`mailto:${profileData.contact.email}`} className="min-w-0 rounded break-all underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-mint">
                  {profileData.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="shrink-0 text-accent-mint" aria-hidden="true" />
                <span>{profileData.contact.location}</span>
              </li>
            </ul>
            <SpotlightCard className="mt-5 max-w-sm rounded-xl border border-mint-line bg-mint-surface p-3.5 focus-within:border-accent-mint/40 md:mt-6">
              <h3 className="mb-2 text-sm font-bold tracking-normal text-zinc-100">Temui saya di</h3>
              <ul className="grid grid-cols-2 gap-1">
                {socials.map(({ label, href, icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-accent-mint/10 hover:text-accent-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-mint">
                      <span aria-hidden="true" className="shrink-0 text-accent-mint">{icon}</span>{label}
                    </a>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>

          <form className="relative grid min-w-0 gap-4 rounded-2xl border border-[#34493e] bg-[#111a15] p-4 sm:p-6 lg:p-7" onSubmit={handleContactSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid min-w-0 gap-2">
                <label htmlFor="contact-name" className="contact-form-label">Full Name</label>
                <input id="contact-name" className="contact-form-field" name="name" type="text" autoComplete="name" placeholder="Your name" required />
              </div>
              <div className="grid min-w-0 gap-2">
                <label htmlFor="contact-email" className="contact-form-label">Email Address</label>
                <input id="contact-email" className="contact-form-field" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </div>
            </div>
            <div className="grid gap-2">
              <label htmlFor="contact-message" className="contact-form-label">Your Message</label>
              <textarea id="contact-message" className="contact-form-field resize-y" name="message" rows={3} placeholder="What's on your mind?" required />
            </div>
            <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 justify-self-start rounded-lg bg-accent-mint px-5 py-3 text-sm font-bold text-[#101612] transition-colors hover:bg-[#d2fbe8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-mint">
              Send Message <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .outline-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.1);
          color: transparent;
        }
        .outline-text:hover {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 1);
          color: white;
        }
      `}} />
    </motion.div>
  );
};

export default LandingPage;
