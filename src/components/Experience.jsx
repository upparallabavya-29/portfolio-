import Section from './Section';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <article key={job.company} className="grid gap-4 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <h3 className="text-xl font-semibold">{job.role}</h3>
            <p className="mt-1 text-paper">{job.company}</p>
            <p className="mt-1 text-sm">{job.period}</p>
          </div>
          <ul className="max-w-[65ch] list-disc space-y-2 pl-5 leading-relaxed marker:text-accent md:col-span-8">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </Section>
  );
}
