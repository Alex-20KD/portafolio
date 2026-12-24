import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, FileText, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { profile } from '../data/portfolio';
import { NetworkBackground } from './NetworkBackground';
import { HeroTerminal } from './HeroTerminal';
import { TechIcon } from './TechIcon';
import { useTypewriter } from '../hooks/useTypewriter';

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease },
});

export function Hero() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(profile.roles, { enabled: !reduce });

  return (
    <section id="inicio" className="hero" aria-label="Presentación">
      <NetworkBackground />

      <div className="container-x relative z-10 w-full">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Columna de texto */}
          <div>
            <motion.div className="pill" {...fadeUp(0.05)}>
              <span className="status-dot" />
              <span className="whitespace-nowrap text-emerald-300">{profile.availability}</span>
              <span className="hidden text-slate-600 sm:inline">·</span>
              <span className="hidden whitespace-nowrap text-slate-400 sm:inline">
                {profile.location}
              </span>
            </motion.div>

            <motion.p className="code-line mt-7" {...fadeUp(0.12)}>
              <span className="text-emerald-400">$</span> whoami{' '}
              <span className="text-slate-600">// portafolio v1.0</span>
            </motion.p>

            <motion.h1 className="hero-title" {...fadeUp(0.18)}>
              <span className="block text-white">{profile.name}</span>
              <span className="block">
                <span className="gradient-text">{profile.lastName}</span>
                <span className="text-cyan-300">.</span>
              </span>
            </motion.h1>

            <motion.div className="hero-type" {...fadeUp(0.26)} aria-live="off">
              <span className="mr-2.5 shrink-0 text-cyan-300">&gt;</span>
              <span>
                {typed}
                <span className="caret" />
              </span>
            </motion.div>

            <motion.p className="hero-tagline" {...fadeUp(0.32)}>
              {profile.tagline}
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap gap-3" {...fadeUp(0.4)}>
              <a href="#proyectos" className="btn btn-primary">
                Ver proyectos <ArrowUpRight size={18} className="icon-shift" />
              </a>
              <a href="#contacto" className="btn btn-ghost">
                <Mail size={17} /> Contáctame
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <FileText size={17} /> Ver CV
              </a>
            </motion.div>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3"
              {...fadeUp(0.48)}
            >
              <div className="flex items-center gap-2.5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn"
                  aria-label="GitHub de Gonzalo Delgado"
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-btn"
                  aria-label="LinkedIn de Gonzalo Delgado"
                >
                  <FaLinkedinIn size={18} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="icon-btn"
                  aria-label="Enviar correo electrónico"
                >
                  <Mail size={18} />
                </a>
              </div>
              <span className="hidden h-6 w-px bg-white/10 sm:block" />
              <span className="code-line truncate">
                github.com/<span className="text-slate-300">{profile.handle}</span>
              </span>
            </motion.div>
          </div>

          {/* Columna de la terminal */}
          <motion.div
            className="relative mx-auto w-full max-w-[580px] lg:max-w-none"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.22, ease }}
          >
            <div
              className="pointer-events-none absolute -inset-8 -z-10 rounded-[36px] opacity-80 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 25% 20%, rgba(34,211,238,0.22), transparent 55%), radial-gradient(circle at 78% 82%, rgba(139,92,246,0.24), transparent 55%)',
              }}
              aria-hidden="true"
            />

            <HeroTerminal />

            <div
              className="float-badge"
              style={{ left: -14, top: -18, animationDelay: '0s', color: '#7dd3fc' }}
            >
              <TechIcon name="typescript" size={14} /> TypeScript
            </div>
            <div
              className="float-badge"
              style={{ right: -14, top: 64, animationDelay: '1.4s', color: '#67e8f9' }}
            >
              <TechIcon name="react" size={14} /> React 19
            </div>
            <div
              className="float-badge"
              style={{ left: -22, bottom: -18, animationDelay: '2.2s', color: '#7dd3fc' }}
            >
              <TechIcon name="postgres" size={14} /> PostgreSQL
            </div>
            <div
              className="float-badge"
              style={{ right: -12, bottom: -18, animationDelay: '0.7s', color: '#5eead4' }}
            >
              <TechIcon name="go" size={14} /> Go
            </div>
          </motion.div>
        </div>
      </div>

      <a
        href="#sobre-mi"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 transition-colors hover:text-cyan-300 lg:flex"
        aria-label="Bajar a la sección Sobre mí"
      >
        scroll
        <ArrowDown size={14} className="animate-bounce text-cyan-300/80" />
      </a>
    </section>
  );
}
