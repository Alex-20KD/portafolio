import { marqueeTech } from '../data/portfolio';
import { TechIcon } from './TechIcon';

const MARQUEE_ICONS: Record<string, string> = {
  TypeScript: 'typescript',
  'React 19': 'react',
  'Node.js': 'node',
  Python: 'python',
  Go: 'go',
  PHP: 'php',
  PostgreSQL: 'postgres',
  Docker: 'docker',
  FastAPI: 'fastapi',
  Laravel: 'laravel',
  'Tailwind CSS': 'tailwind',
  Supabase: 'supabase',
  Prisma: 'prisma',
  Vercel: 'vercel',
  OpenCV: 'opencv',
  LangChain: 'langchain',
  'GitHub Actions': 'githubactions',
  MCP: 'mcp',
};

export function TechMarquee() {
  return (
    <div className="relative my-10 border-y border-white/10 bg-[#050912]/70 py-4 backdrop-blur-sm sm:my-14">
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="marquee-group" aria-hidden={copy === 1}>
              {marqueeTech.map((name) => (
                <span key={name} className="marquee-item">
                  <span className="text-cyan-300/80">
                    <TechIcon name={MARQUEE_ICONS[name] ?? 'default'} size={16} />
                  </span>
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
