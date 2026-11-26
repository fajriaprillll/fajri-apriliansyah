import { ArrowRight, Code, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../types';
import BevelPanel from './BevelPanel';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

const ProjectCard = ({ project, featured = false }: ProjectCardProps) => {
  const headingId = `work-${project.id}`;

  return (
    <BevelPanel as="article" aria-labelledby={headingId} className={`project-card group flex min-w-0 flex-col overflow-hidden rounded-[20px] ${featured ? 'md:col-span-2 md:grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:items-stretch' : ''}`}>
      <div className={`aspect-video overflow-hidden border-b border-charcoal-line bg-[#efefec] p-3 md:p-4 ${featured ? 'md:aspect-auto md:min-h-80 md:border-r md:border-b-0 lg:p-5' : ''}`}>
        <div className="project-image relative size-full overflow-hidden rounded-xl border border-charcoal-line bg-charcoal-surface">
        {project.image ? (
          <img
            src={project.image}
            alt={`Tampilan proyek ${project.title}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[#e9e9e4] text-accent-soft">
            <Code size={40} />
          </div>
        )}
        </div>
      </div>

      <div className={`flex min-w-0 flex-1 flex-col p-5 ${featured ? 'md:justify-center md:p-8 lg:p-10' : 'md:p-7'}`}>
        <h3 id={headingId} className={`mb-3 text-[1.375rem] leading-tight font-semibold tracking-[-0.035em] text-primary ${featured ? 'md:text-[2rem]' : 'md:text-[1.625rem]'}`}>{project.title}</h3>
        <p className="mb-5 max-w-lg text-[0.9375rem] leading-[1.8] text-muted">{project.shortDescription}</p>

        <ul aria-label="Teknologi dan kategori" className="mb-6 flex flex-wrap gap-1.5 text-xs leading-relaxed font-medium text-muted">
          {project.techStack.map(tech => (
            <li key={tech} className="rounded-md border border-charcoal-line bg-[#f6f6f3] px-2.5 py-1">
              {tech}
            </li>
          ))}
        </ul>

        <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-charcoal-line pt-4 ${featured ? 'md:mt-0' : 'mt-auto'}`}>
          <Link to={`/project/${project.id}`} aria-label={`View details: ${project.title}`} className="project-action">
            Detail proyek <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit site: ${project.title}`} className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-medium text-copy underline-offset-4 hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft">
              Lihat situs <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${project.title}`} className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-medium text-copy underline-offset-4 hover:text-accent-soft hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft">
              GitHub <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </BevelPanel>
  );
};

export default ProjectCard;
