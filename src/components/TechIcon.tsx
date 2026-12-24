import type { IconType } from 'react-icons';
import type { LucideIcon } from 'lucide-react';
import {
  SiAngular,
  SiCss,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiFedora,
  SiFramer,
  SiGit,
  SiGithubactions,
  SiGnubash,
  SiGo,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiLaravel,
  SiLinux,
  SiMediapipe,
  SiMysql,
  SiNeon,
  SiNestjs,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPhp,
  SiPlotly,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiReactquery,
  SiReactrouter,
  SiRender,
  SiSqlite,
  SiSqlalchemy,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTypeorm,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
} from 'react-icons/si';
import {
  BrainCircuit,
  CloudCog,
  Database,
  FlaskConical,
  KeyRound,
  MonitorPlay,
  Plug,
  Radio,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';

/**
 * Diccionario de iconos para los skills y la marquesina.
 * Para usar uno nuevo: añade la clave aquí y referénciala en portfolio.ts.
 */
const iconMap: Record<string, IconType | LucideIcon> = {
  // Lenguajes
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: SiPython,
  go: SiGo,
  php: SiPhp,
  sql: Database,
  bash: SiGnubash,
  html: SiHtml5,
  css: SiCss,
  // Frontend
  react: SiReact,
  reactrouter: SiReactrouter,
  vite: SiVite,
  tailwind: SiTailwindcss,
  tanstack: SiReactquery,
  framer: SiFramer,
  angular: SiAngular,
  expo: SiExpo,
  // Backend
  node: SiNodedotjs,
  express: SiExpress,
  nestjs: SiNestjs,
  fastapi: SiFastapi,
  laravel: SiLaravel,
  websocket: Radio,
  mcp: Plug,
  oauth: KeyRound,
  jwt: ShieldCheck,
  // IA & datos
  openai: Sparkles,
  langchain: SiLangchain,
  rag: BrainCircuit,
  gemini: SiGooglegemini,
  opencv: SiOpencv,
  mediapipe: SiMediapipe,
  numpy: SiNumpy,
  pandas: SiPandas,
  streamlit: SiStreamlit,
  plotly: SiPlotly,
  // Bases de datos
  postgres: SiPostgresql,
  supabase: SiSupabase,
  prisma: SiPrisma,
  mysql: SiMysql,
  sqlite: SiSqlite,
  typeorm: SiTypeorm,
  sqlalchemy: SiSqlalchemy,
  // Cloud & DevOps
  vercel: SiVercel,
  neon: SiNeon,
  render: SiRender,
  docker: SiDocker,
  githubactions: SiGithubactions,
  linux: SiLinux,
  fedora: SiFedora,
  git: SiGit,
  aws: CloudCog,
  vitest: FlaskConical,
  playwright: MonitorPlay,
  // Genérico
  default: Wrench,
};

export function TechIcon({
  name,
  size = 16,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const Icon = iconMap[name] ?? iconMap.default;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
