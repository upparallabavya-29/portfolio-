import { FiArrowUpRight } from 'react-icons/fi';
import Section from './Section';
import { projects } from '../data/portfolio';

function ProjectLink({ href, label, title, primary }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`button ${primary ? 'button-primary' : 'button-secondary'}`}
    >
      <span>
        {label}
        <span className="sr-only"> for {title}</span>
      </span>
      <FiArrowUpRight aria-hidden="true" />
    </a>
  );
}

// The first project spans the full width; the rest sit in two columns
function ProjectCard({ project, featured }) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-lg border border-line bg-surface ${
        featured ? 'md:col-span-2 lg:grid lg:grid-cols-2' : ''
      }`}
    >
      <img
        src={project.image}
        srcSet={project.imageSmall && `${project.imageSmall} 720w, ${project.image} 1280w`}
        sizes={project.imageSmall && '(min-width: 1152px) 530px, (min-width: 768px) 46vw, 92vw'}
        alt={project.alt}
        width="720"
        height="450"
        loading="lazy"
        decoding="async"
        className={`aspect-[16/10] w-full object-cover object-top ${featured ? 'lg:aspect-auto lg:h-full' : ''}`}
      />

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-sm text-accent">{project.category}</p>
        <h3 className="mt-1 text-2xl font-semibold">{project.title}</h3>
        <p className="mt-3 leading-relaxed">{project.description}</p>

        <ul className="mt-5 list-disc space-y-1.5 pl-5 leading-relaxed text-paper marker:text-accent">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <p className="mt-5 text-sm leading-relaxed">
          <span className="sr-only">Built with </span>
          {project.stack.join(', ')}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-6">
          {project.demoUrl && (
            <ProjectLink href={project.demoUrl} label={project.demoLabel ?? 'Live demo'} title={project.title} primary />
          )}
          {project.codeUrl && <ProjectLink href={project.codeUrl} label="View code" title={project.title} />}
          {project.status && <p className="text-sm">{project.status}</p>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Work across machine learning, full-stack and frontend development.">
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} featured={index === 0} />
        ))}
      </div>
    </Section>
  );
}
