import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/portfolio';
import profileImage from '../assets/profile.jpg';

export default function Hero() {
  return (
    <section id="home" className="pb-16 pt-28 md:pb-24 md:pt-40">
      <div className="page-width grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        <div>
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
            {profile.name}
            <span className="mt-2 block text-2xl font-medium leading-tight tracking-normal text-accent sm:text-3xl lg:text-4xl">
              {profile.role}
            </span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed">
            I build web applications from the database to the interface with React, Node.js and Python. My recent work
            focuses on access control, safe data handling and tested APIs. I’m a B.Tech graduate in Computer Science
            (Artificial Intelligence), looking for a developer role.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="button button-primary">
              See my projects
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="button button-secondary">
              View résumé
            </a>
            <div className="flex items-center gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-xl transition-colors hover:text-paper"
              >
                <FaGithub />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-xl transition-colors hover:text-paper"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <img
          src={profileImage}
          alt={profile.name}
          width="473"
          height="602"
          fetchPriority="high"
          className="row-start-1 h-40 w-32 rounded-lg object-cover object-top md:row-start-auto md:h-80 md:w-64 lg:h-96 lg:w-[19rem]"
        />
      </div>
    </section>
  );
}
