import { useEffect, useRef, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { navLinks, profile } from '../data/portfolio';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuButtonRef = useRef(null);

  // Highlight the section crossing the upper part of the screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-30% 0px -65% 0px' }
    );

    ['home', ...navLinks.map((link) => link.id)].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink">
      <nav aria-label="Main" className="page-width flex h-16 items-center justify-between gap-6">
        <a href="#home" onClick={closeMenu} className="font-display text-lg font-semibold text-paper">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={activeSection === link.id ? 'true' : undefined}
                className={`border-b-2 py-2 text-sm font-medium transition-colors hover:text-paper ${
                  activeSection === link.id ? 'border-accent text-paper' : 'border-transparent'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="button button-secondary">
              Résumé
            </a>
          </li>
        </ul>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-paper lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line lg:hidden"
      >
        <ul className="page-width py-4">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={closeMenu}
                aria-current={activeSection === link.id ? 'true' : undefined}
                className={`block py-3 text-lg font-medium ${activeSection === link.id ? 'text-accent' : 'text-paper'}`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="button button-secondary w-full"
            >
              Résumé
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
