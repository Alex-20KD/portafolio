import { useEffect, useRef } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { TechMarquee } from './components/TechMarquee';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const reduce = useReducedMotion();
  const glowRef = useRef<HTMLDivElement>(null);

  /* Halo suave que sigue al cursor (solo escritorio y sin reduced-motion) */
  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = glowRef.current;
    if (!el) return;

    let raf = 0;
    let targetX = window.innerWidth * 0.62;
    let targetY = window.innerHeight * 0.34;
    let x = targetX;
    let y = targetY;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      el.style.opacity = '1';
    };

    const loop = () => {
      x += (targetX - x) * 0.075;
      y += (targetY - y) * 0.075;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    el.style.opacity = '0';
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-fx" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-glow bg-glow-a" />
        <div className="bg-glow bg-glow-b" />
        <div className="bg-glow bg-glow-c" />
        <div ref={glowRef} className="cursor-glow" />
        <div className="bg-noise" />
      </div>

      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>

      <Nav />

      <main id="contenido">
        <Hero />
        <Stats />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}
