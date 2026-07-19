import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { Project } from '../types';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { SpotlightCard, ShimmerButton } from './PremiumEffects';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="group rounded-2xl bg-zinc-900 border border-white/5 overflow-hidden hover:shadow-[0_20px_40px_-15px_rgba(129,140,248,0.15)] hover:border-indigo-500/20 transition-all duration-500"
    >
      <SpotlightCard className="w-full h-full">
      {/* Project visual */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.05]">
        {project.image ? (
          <img
            src={project.image}
            alt={`Tampilan proyek ${project.title}`}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 scale-100 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(129,140,248,0.32),transparent_26%),linear-gradient(135deg,#18181b_0%,#09090b_55%,#111827_100%)] p-8 md:p-10 flex flex-col justify-between">
            <span className="w-fit text-[10px] font-black uppercase tracking-[0.3em] text-indigo-200 border border-indigo-300/20 bg-indigo-300/10 px-3 py-2 rounded-full">Travel & Tourism</span>
            <div>
              <p className="text-zinc-400 text-sm mb-3">Business website</p>
              <p className="text-3xl md:text-4xl text-white font-bold tracking-tighter">Bima Putra<br />Wisata</p>
            </div>
          </div>
        )}
      </div>

      {/* Project Info */}
      <div className="p-10">
        <div className="flex gap-2 mb-6 flex-wrap">
          {project.techStack.map((tech) => (
            <span key={tech} className="text-[10px] font-black tracking-widest uppercase text-zinc-600 bg-white/5 px-3 py-1 rounded-full border border-white/5">
              {tech}
            </span>
          ))}
        </div>
        <h3 className="text-3xl font-bold mb-4 tracking-tighter text-white group-hover:text-zinc-300 transition-colors">{project.title}</h3>
        <p className="text-zinc-500 text-lg leading-relaxed mb-8 line-clamp-2">{project.shortDescription}</p>
        
        <div className="flex flex-wrap items-center gap-3 mt-4">
        <Link to={`/project/${project.id}`} className="block w-fit">
          <ShimmerButton className="px-8 py-4 font-bold tracking-widest text-xs uppercase text-white inline-flex items-center gap-3">
            View Details <ArrowRight size={16} />
          </ShimmerButton>
        </Link>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Buka ${project.title}`} className="inline-flex items-center gap-2 px-5 py-4 text-xs font-bold tracking-widest uppercase text-zinc-300 hover:text-white transition-colors">
            Visit Site <ExternalLink size={15} />
          </a>
        )}
        </div>
      </div>
      </SpotlightCard>
    </motion.div>
  );
};

export default ProjectCard;
