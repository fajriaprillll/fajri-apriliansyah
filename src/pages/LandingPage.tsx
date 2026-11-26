import { motion, useReducedMotion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { ArrowDownRight, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import CoreStack from '../components/CoreStack';
import AboutParticles from '../components/AboutParticles';
import BevelPanel from '../components/BevelPanel';
import DarkVeil from '../components/DarkVeil';
import { socials } from '../components/Footer';
import HeroDither from '../components/HeroDither';
import ProjectCard from '../components/ProjectCard';
import SpotlightCard from '../components/SpotlightCard';
import { projects } from '../data/projects';
import { profileData } from '../data/profile';
import Testimonials from '../components/Testimonials';

const ProfileLanyard = lazy(() => import('../components/ProfileLanyard'));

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
          <p className="mb-6 font-mono text-xs leading-relaxed font-semibold tracking-[0.13em] text-accent-soft uppercase md:mb-7">
            Full-stack developer · Fokus backend
          </p>
          <h1 id="portfolio-name" className="portfolio-hero-name mb-6 font-black text-primary uppercase md:mb-8">
            {profileData.name}
          </h1>
          <p className="mb-7 max-w-[26rem] text-base leading-relaxed text-copy md:mb-8 md:text-lg">
            Saya membangun backend, API, dan sistem yang membantu tim menjalankan operasional bisnis sehari-hari.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:gap-x-7">
            <a href="#projects" className="ink-button">
              View Work <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center rounded px-2 text-sm font-semibold text-copy transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6" aria-labelledby="featured-erp">
        <BevelPanel className="panel-erp grid gap-7 rounded-[22px] p-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-center md:gap-12 md:p-10">
          <div>
            <p className="mb-4 text-xs font-medium tracking-[0.06em] text-muted">Pekerjaan saat ini</p>
            <h2 id="featured-erp" className="max-w-lg text-[clamp(1.5rem,3.4vw,2.125rem)] leading-[1.2] font-semibold tracking-[-0.045em]">ERP Hyundai Adisucipto</h2>
            <p className="mt-4 max-w-md text-sm leading-[1.8] text-copy md:text-base">Sistem internal untuk operasional harian Hyundai Adisucipto.</p>
          </div>
          <div className="border-t border-charcoal-line pt-6 text-sm leading-[1.8] text-copy md:border-t-0 md:border-l md:pt-0 md:pl-9">
            <p className="font-medium text-primary">Kontribusi saya</p>
            <p className="mt-1.5">Saya mengembangkan modul inventaris dan merancang dashboard KPI operasional.</p>
            <a href="#experience" className="mt-3 inline-flex min-h-10 items-center gap-2 rounded font-medium text-accent-soft underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft">Lihat pengalaman <ArrowDownRight size={15} aria-hidden="true" /></a>
          </div>
        </BevelPanel>
      </section>

      <section id="selected-work" className="mb-10 md:mb-14" aria-labelledby="selected-work-heading">
        <div className="mx-auto max-w-6xl px-6 pt-12 md:pt-20">
          <h2 id="selected-work-heading" className="section-heading mb-7 md:mb-10">Selected Work</h2>
          <div className="grid gap-x-8 gap-y-8 md:grid-cols-2 md:gap-y-10">
            {projects.map((project, index) => <ProjectCard key={project.id} project={project} featured={index === 0} />)}
          </div>
        </div>
      </section>

      <Testimonials />

      <CoreStack />
      <div className="relative isolate">
      <AboutParticles />

      <section id="about" className="mx-auto grid max-w-6xl items-center gap-4 px-6 py-10 md:grid-cols-[minmax(0,1fr)_minmax(19rem,0.85fr)] md:gap-8 md:py-16 lg:gap-12" aria-labelledby="about-heading">
        <div>
          <h2 id="about-heading" className="mb-5 text-[clamp(2.125rem,6vw,3.75rem)] leading-none font-black tracking-[-0.06em]">Behind the Code</h2>
          <div className="max-w-2xl space-y-4 text-base leading-relaxed text-copy md:text-lg">
            <p>{profileData.about.description}</p>
            <p>{profileData.about.subDescription}</p>
          </div>
        </div>
        <Suspense fallback={<div className="flex h-[480px] items-center justify-center"><img src={profileData.about.image} alt={profileData.name} className="w-52 rounded-2xl" /></div>}>
          <ProfileLanyard />
        </Suspense>
      </section>

      <section id="experience" aria-labelledby="experience-heading">
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
          <h2 id="experience-heading" className="section-heading mb-7 md:mb-10">Experience</h2>
          <ol>
            {profileData.experience.map((exp, index) => (
              <motion.li key={exp.company}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="group relative grid gap-3 pb-10 pl-7 last:pb-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10 md:pb-12 md:pl-9">
                <span aria-hidden="true" className="absolute top-[11px] -bottom-[11px] left-[3px] w-px bg-gradient-to-b from-[#b9b9b3] to-[#d2d2cc] group-last:hidden" />
                <span aria-hidden="true" className={`absolute top-2 left-0 size-[7px] rounded-full ${index === 0 ? 'bg-accent-soft shadow-[0_0_0_4px_rgb(80_80_75_/_10%)]' : 'bg-[#a0a09a]'}`} />
                <p className="self-start text-xs leading-relaxed font-medium text-accent-soft md:pt-1.5">{exp.period}</p>
                <div className="max-w-2xl">
                  <h3 className="text-xl leading-[1.3] font-semibold tracking-[-0.035em] text-primary md:text-[1.4rem]">{exp.role}</h3>
                  <p className="mt-1.5 text-sm font-medium text-muted md:text-base">{exp.company}</p>
                  <p className="mt-5 text-[0.9375rem] leading-[1.8] text-copy">{exp.summary}</p>
                  <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-[1.8] text-muted marker:text-accent-soft/60">
                    {exp.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      </div>
      <section id="contact" className="mx-auto max-w-6xl px-6 py-12 md:py-20" aria-labelledby="contact-heading">
        <BevelPanel className="panel-contact relative isolate grid gap-8 overflow-hidden rounded-[24px] p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:p-10 xl:gap-14 xl:p-12">
          <div className="contact-veil" aria-hidden="true">
            <DarkVeil
              color="#92928e"
              speed={0.18}
              flow={0.72}
              rotation={-18}
              brightness={0.55}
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
            <h2 id="contact-heading" className="section-heading mb-5 text-primary">
              Kontak
            </h2>
            <p className="mb-6 max-w-sm text-base leading-relaxed text-copy md:mb-8">
              Kalau ada proyek atau peluang kerja yang ingin dibahas, kirim pesan lewat email atau formulir ini.
            </p>
            <ul className="grid gap-3.5 text-sm font-semibold text-primary sm:text-base">
              <li className="flex min-w-0 items-center gap-3">
                <Mail size={18} className="shrink-0 text-accent-soft" aria-hidden="true" />
                <a href={`mailto:${profileData.contact.email}`} className="min-w-0 rounded break-all underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft">
                  {profileData.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="shrink-0 text-accent-soft" aria-hidden="true" />
                <span>{profileData.contact.location}</span>
              </li>
            </ul>
            <SpotlightCard className="panel-inset mt-6 max-w-sm rounded-2xl p-4 md:mt-7 md:p-5">
              <h3 className="text-sm font-medium tracking-normal text-copy">Profil sosial</h3>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-0">
                {socials.map(({ label, href, icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-copy transition-colors hover:bg-accent-soft/10 hover:text-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft">
                      <span aria-hidden="true" className="shrink-0 text-accent-soft">{icon}</span>{label}
                    </a>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>

          <form className="panel-inset relative grid min-w-0 gap-5 rounded-[18px] p-5 sm:p-6 lg:p-8" onSubmit={handleContactSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid min-w-0 gap-2">
                <label htmlFor="contact-name" className="contact-form-label">Nama</label>
                <input id="contact-name" className="contact-form-field" name="name" type="text" autoComplete="name" required />
              </div>
              <div className="grid min-w-0 gap-2">
                <label htmlFor="contact-email" className="contact-form-label">Email</label>
                <input id="contact-email" className="contact-form-field" name="email" type="email" autoComplete="email" required />
              </div>
            </div>
            <div className="grid gap-2">
              <label htmlFor="contact-message" className="contact-form-label">Pesan</label>
              <textarea id="contact-message" className="contact-form-field resize-y" name="message" rows={4} required />
            </div>
            <button type="submit" className="ink-button justify-self-start">
              Buka draf email <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </form>
        </BevelPanel>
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
