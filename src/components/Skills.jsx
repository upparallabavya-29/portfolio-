import Section from './Section';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Technologies I’ve used in projects, training and my internship.">
      <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div key={group.title} className="border-t border-line pt-4">
            <dt className="font-semibold text-paper">{group.title}</dt>
            <dd className="mt-2 leading-relaxed">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
