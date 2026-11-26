import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Braces, Radio } from 'lucide-react';
import {
  siDrizzle, siExpress, siFramer, siNodedotjs, siPassport, siPostgresql,
  siReact, siReactquery, siShadcnui, siTailwindcss, siTypescript, siVite,
} from 'simple-icons';
import { profileData } from '../data/profile';

const logos: Record<string, { path: string }> = {
  'Node.js': siNodedotjs,
  'Express.js': siExpress,
  PostgreSQL: siPostgresql,
  'Drizzle ORM': siDrizzle,
  'Passport.js': siPassport,
  'React.js': siReact,
  TypeScript: siTypescript,
  'Tailwind CSS': siTailwindcss,
  'Framer Motion': siFramer,
  'TanStack Query': siReactquery,
  'Shadcn UI': siShadcnui,
  Vite: siVite,
};

function SkillLogo({ name }: { name: string }) {
  const logo = logos[name];
  const className = 'size-7 text-accent-mint md:size-8';
  if (logo) {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor"><path d={logo.path} /></svg>;
  }

  const Icon = name === 'WebSocket' ? Radio : Braces;
  return <Icon aria-hidden="true" className={className} />;
}

const rows = [
  { label: 'Backend', skills: profileData.skills.tools, direction: 'left' },
  { label: 'Frontend', skills: profileData.skills.frontend, direction: 'right' },
];

function StackLoop({ label, direction, skills }: (typeof rows)[number]) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(1);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const sequence = sequenceRef.current;
    if (!viewport || !sequence) return;

    const fit = () => {
      const sequenceWidth = sequence.getBoundingClientRect().width;
      if (sequenceWidth) setCopies(Math.max(1, Math.ceil(viewport.clientWidth / sequenceWidth)));
    };
    fit();

    const observer = new ResizeObserver(fit);
    observer.observe(viewport);
    observer.observe(sequence);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <h3 className="mb-2 text-center text-sm font-semibold tracking-normal text-accent-mint md:mb-3 md:text-base">{label}</h3>
      <div ref={viewportRef} className="stack-loop-viewport overflow-hidden">
        <div className="stack-loop-track" data-direction={direction} style={{ '--stack-loop-copies': copies } as CSSProperties}>
          {Array.from({ length: copies * 2 }, (_, index) => (
            <ul key={index} ref={index === 0 ? sequenceRef : undefined} aria-hidden={index > 0 || undefined} className={index > 0 ? 'flex shrink-0 motion-reduce:hidden' : 'flex shrink-0 motion-reduce:justify-center motion-reduce:flex-wrap'}>
              {skills.map(skill => (
                <li key={skill} className="stack-loop-item flex shrink-0 flex-col items-center gap-2.5 px-2 pt-3 pb-1 text-center text-[0.8125rem] leading-tight font-semibold whitespace-nowrap text-zinc-100 md:gap-3 md:pt-4 md:text-sm">
                  <SkillLogo name={skill} />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CoreStack() {
  return (
    <section id="core-stack" className="border-y border-mint-line/60 bg-[#0b100e] py-10 md:py-14" aria-labelledby="core-stack-heading">
      <h2 id="core-stack-heading" className="mb-7 px-6 text-center text-[clamp(2.125rem,6vw,3.75rem)] leading-none font-black tracking-[-0.06em] md:mb-9">Core Stack</h2>
      <div className="space-y-7 md:space-y-9">
        {rows.map(row => <StackLoop key={row.label} {...row} />)}
      </div>
    </section>
  );
}
