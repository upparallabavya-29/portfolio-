import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="page-width flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="flex flex-wrap gap-x-6">
          <li><a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-paper">GitHub</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-paper">LinkedIn</a></li>
          <li><a href={`mailto:${profile.email}`} className="inline-block py-2 hover:text-paper">Email</a></li>
          <li><a href="#home" className="inline-block py-2 hover:text-paper">Back to top</a></li>
        </ul>
      </div>
    </footer>
  );
}
