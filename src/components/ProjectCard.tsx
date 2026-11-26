import { ArrowRight, Code, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../types';
import SpotlightCard from './SpotlightCard';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  const headingId = `work-${project.id}`;

  return (
    <SpotlightCard as="article" aria-labelledby={headingId} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#36383c] bg-[#1b1d20] transition-colors hover:border-[#53675d] focus-within:border-[#53675d]">
      <div className="relative aspect-video overflow-hidden border-b border-[#36383c]">
        {project.image ? (
          <img
            src={project.image}
            alt={`Tampilan proyek ${project.title}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]"
          />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[#222f29] text-accent-mint">
            <Code size={40} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <h3 id={headingId} className="mb-2 text-[1.35rem] leading-tight tracking-tight text-zinc-50 md:text-2xl">{project.title}</h3>
        <p className="mb-3.5 text-sm leading-relaxed text-zinc-300 md:text-[0.9375rem]">{project.shortDescription}</p>

        <ul aria-label="Teknologi dan kategori" className="mb-3 flex flex-wrap gap-1.5">
          {project.techStack.map(tech => (
            <li key={tech} className="rounded-md border border-[#3b3e43] bg-[#26282b] px-2 py-1 text-xs leading-snug font-medium text-zinc-200">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-0 border-t border-[#36383c] pt-2 md:gap-x-4">
          <Link to={`/project/${project.id}`} aria-label={`View details: ${project.title}`} className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-bold text-accent-mint underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-mint">
            View Details <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit site: ${project.title}`} className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-medium text-zinc-200 underline-offset-4 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-mint">
              Visit Site <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub: ${project.title}`} className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-medium text-zinc-200 underline-offset-4 hover:text-accent-mint hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-mint">
              GitHub <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
};

export default ProjectCard;
