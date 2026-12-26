import Section from './Section';
import { certifications, highlights } from '../data/portfolio';

export default function Credentials() {
  return (
    <Section id="credentials" title="Credentials">
      <div className="grid gap-12 lg:grid-cols-12">
        <ul className="space-y-8 lg:col-span-6">
          {highlights.map((item) => (
            <li key={item.title}>
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-1 text-lg">{item.detail}</p>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-6">
          <h3 className="text-xl font-semibold">Certificates and virtual internships</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {certifications.map((item) => (
              <li key={item.title} className="py-4">
                <p className="font-medium text-paper">{item.title}</p>
                <p className="mt-1 text-sm">{item.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
