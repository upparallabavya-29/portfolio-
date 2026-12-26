import Section from './Section';
import { education } from '../data/portfolio';

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="max-w-[60ch] space-y-4 text-lg leading-relaxed lg:col-span-6">
          <p>
            I studied Computer Science with a focus on Artificial Intelligence, then trained in web development with
            generative AI at Masai School.
          </p>
          <p>
            I like building things that solve a practical problem, whether it’s classifying plant leaves with Vision
            Transformers, preparing data for AI models or making a personal finance dashboard.
          </p>
          <p>
            I’m looking for a developer role where I can use Python, React, Supabase and machine learning, and keep learning from an
            experienced team.
          </p>
        </div>

        <div className="lg:col-span-6">
          <h3 className="text-xl font-semibold">Education</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {education.map((item) => (
              <li key={item.title} className="py-4">
                <p className="font-medium text-paper">{item.title}</p>
                <p className="mt-1">{item.place}</p>
                <p className="mt-1 text-sm">
                  {item.period}
                  {item.grade && <span className="ml-4">{item.grade}</span>}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
