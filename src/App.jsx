import { useEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundGlow from './components/BackgroundGlow';

// Moves the glow directly in the DOM so mouse movement doesn't re-render the app
function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.left = `${e.clientX}px`;
      glowRef.current.style.top = `${e.clientY}px`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return <div ref={glowRef} aria-hidden="true" className="cursor-glow" style={{ left: '-100px', top: '-100px' }} />;
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-darkBg text-slate-300 font-sans overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accentCyan focus:text-darkBg focus:font-semibold"
        >
          Skip to main content
        </a>

        {/* Background glow effects */}
        <BackgroundGlow />

        {/* Interactive cursor glow for modern screens */}
        <CursorGlow />

        {/* Main layout container */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main id="main" tabIndex={-1} className="focus:outline-none flex-grow container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-24 pb-12 space-y-24 md:space-y-36">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Achievements />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
