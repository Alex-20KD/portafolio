import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, Terminal, X } from 'lucide-react';
import { navLinks } from '../data/portfolio';

const sectionIds = navLinks.map((l) => l.id);

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? '');

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const probe = window.scrollY + window.innerHeight * 0.32;
        let current = ids[0] ?? '';
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= probe) current = id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
          current = ids[ids.length - 1] ?? current;
        }
        setActive(current);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(raf);
    };
  }, [ids]);

  return active;
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 26, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.div className="progress-bar" style={{ scaleX }} />

      <header className={`nav-shell ${scrolled || open ? 'scrolled' : ''}`}>
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <a
            href="#inicio"
            className="flex items-center gap-2.5 font-mono text-[15px] font-medium tracking-tight"
            aria-label="Gonzalo Delgado — ir al inicio"
            onClick={() => setOpen(false)}
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 shadow-[0_0_22px_-6px_rgba(34,211,238,0.65)]">
              <Terminal size={16} />
            </span>
            <span>
              <span className="text-cyan-300">~/</span>
              <span className="text-white">gonzalo</span>
              <span
                className="caret"
                style={{ width: 7, height: '1em', verticalAlign: '-0.12em', marginLeft: 2 }}
              />
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${active === link.id ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href="#contacto" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Hablemos <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              className="icon-btn lg:hidden"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-x-0 top-[72px] z-40 border-b border-white/10 bg-[#060a14]/95 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            <nav className="container-x flex flex-col py-4" aria-label="Navegación móvil">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between border-b border-white/5 py-3.5 text-lg ${
                    active === link.id ? 'text-cyan-300' : 'text-slate-200'
                  }`}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <span>
                    <span className="mr-3 font-mono text-xs text-slate-500">
                      0{i + 1}
                    </span>
                    {link.label}
                  </span>
                  <ArrowUpRight size={17} className="text-slate-500" />
                </motion.a>
              ))}
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="btn btn-primary mt-5 w-full"
              >
                Hablemos <ArrowUpRight size={16} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
