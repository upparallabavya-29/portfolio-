import { FiArrowUpRight } from 'react-icons/fi';
import Section from './Section';
import { caseStudies, otherProjects } from '../data/portfolio';

function CaseStudy({ project }) {
  return (
    <article className="border-t border-line pt-10 first:border-t-0 first:pt-0">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <figure className="lg:col-span-7">
          <img
            src={project.image.large}
            srcSet={`${project.image.small} 720w, ${project.image.large} 1280w`}
            sizes="(min-width: 1152px) 640px, (min-width: 1024px) 56vw, 92vw"
            alt={project.alt}
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-lg border border-line"
          />
          <figcaption className="mt-3 text-sm">{project.caption}</figcaption>
        </figure>

        <div className="lg:col-span-5">
          <h3 className="text-2xl font-semibold md:text-3xl">{project.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-paper">{project.summary}</p>
          <p className="mt-5 text-sm leading-relaxed">
            <span className="sr-only">Built with </span>
            {project.stack.join(', ')}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="button button-primary">
                <span>
                  Live demo<span className="sr-only"> of {project.title}</span>
                </span>
                <FiArrowUpRight aria-hidden="true" />
              </a>
            )}
            <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="button button-secondary">
              <span>
                View code<span className="sr-only"> for {project.title}</span>
              </span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          {project.note && <p className="mt-5 border-l-2 border-accent pl-4 text-sm leading-relaxed">{project.note}</p>}
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <h4 className="font-semibold text-paper">The problem</h4>
            <p className="mt-2 max-w-[62ch] leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <h4 className="font-semibold text-paper">The solution</h4>
            <p className="mt-2 max-w-[62ch] leading-relaxed">{project.solution}</p>
          </div>
        </div>
        <div className="lg:col-span-5">
          <h4 className="font-semibold text-paper">What I built</h4>
          <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
            {project.contribution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-paper">{project.evidence}</p>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Three full-stack applications and the problems they solve."
    >
      <div className="space-y-16 md:space-y-20">
        {caseStudies.map((project) => (
          <CaseStudy key={project.title} project={project} />
        ))}
      </div>

      <h3 className="mt-20 text-2xl font-semibold">Other projects</h3>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {otherProjects.map((project) => (
          <li key={project.title} className="grid gap-3 py-6 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <h4 className="font-semibold text-paper">{project.title}</h4>
              <p className="mt-1 text-sm">{project.status}</p>
            </div>
            <p className="max-w-[60ch] leading-relaxed md:col-span-6">{project.description}</p>
            <div className="flex flex-wrap items-start gap-x-6 md:col-span-2 md:flex-col">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-block py-1.5"
                >
                  {link.label}
                  <span className="sr-only"> for {project.title}</span>
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
