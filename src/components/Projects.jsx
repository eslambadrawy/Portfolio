import { motion } from 'framer-motion';
import { FolderGit2, Github, ExternalLink, Code2, Sparkles } from 'lucide-react';
import { projects } from '../data/projects';
import { personalInfo } from '../data/personalInfo';
import SectionHeader from './SectionHeader';

/**
 * Reusable project card supporting project image, description, tech tags,
 * GitHub repository button, and optional Live Demo button.
 */
function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="group rounded-2xl bg-[#121B2A] border border-white/[0.08] hover:border-[#3B82F6]/40 overflow-hidden flex flex-col transition-colors duration-300"
    >
      {/* Project Image */}
      <div className="relative aspect-video w-full bg-[#101624] border-b border-white/[0.08] overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} preview screenshot`}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-dev-grid">
            <Code2 className="w-10 h-10 text-[#3B82F6]/60" />
          </div>
        )}
      </div>

      {/* Project Body */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-[#F8FAFC] mb-2.5 group-hover:text-[#3B82F6] transition-colors">
          {project.name}
        </h3>

        <p className="text-sm text-[#94A3B8] leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Technologies */}
        {project.technologies?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-[#101624] border border-white/[0.08] text-xs font-mono text-[#94A3B8]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#101624] border border-white/[0.08] hover:border-[#3B82F6]/50 text-xs sm:text-sm font-medium text-[#F8FAFC] transition-colors"
            >
              <Github className="w-4 h-4 text-[#3B82F6]" />
              <span>GitHub</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-xs sm:text-sm font-medium text-[#F8FAFC] hover:opacity-95 transition-opacity"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Featured Projects showcase with clean empty-state until real projects are added to src/data/projects.js.
 */
export default function Projects() {
  const hasProjects = Array.isArray(projects) && projects.length > 0;

  return (
    <section
      id="projects"
      className="relative py-20 md:py-28 bg-[#101624]/45 border-y border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          indexLabel="03 / Portfolio"
          title="Featured Projects"
          description="Selected software engineering and backend development work."
        />

        {hasProjects ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id || project.name} project={project} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-2xl bg-[#121B2A] border border-white/[0.08] p-8 sm:p-12 md:p-16 text-center overflow-hidden"
          >
            <div
              className="absolute inset-0 bg-dev-grid opacity-40 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-[#3B82F6]/10 blur-[90px] pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-lg mx-auto flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-[#101624] border border-white/[0.1] flex items-center justify-center mb-6 shadow-lg">
                <FolderGit2 className="w-8 h-8 text-[#3B82F6]" strokeWidth={1.6} />
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#101624] border border-white/[0.08] text-xs font-mono text-[#8B5CF6] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>In Progress</span>
              </span>

              <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC] mb-3">
                Projects are being updated. Stay tuned!
              </h3>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-8">
                Real backend applications and Laravel repositories are currently being prepared and
                documented. You can follow upcoming commits and code directly on GitHub.
              </p>

              <a
                href={personalInfo.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#101624] border border-white/[0.1] hover:border-[#3B82F6]/50 text-sm font-medium text-[#F8FAFC] transition-colors"
              >
                <Github className="w-4 h-4 text-[#3B82F6]" />
                <span>View GitHub (@{personalInfo.contact.githubUsername})</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#94A3B8]" />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
