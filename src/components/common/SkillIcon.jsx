import {
  SiBootstrap,
  SiC,
  SiCplusplus,
  SiCss,
  SiFigma,
  SiGit,
  SiGithub,
  SiGooglechrome,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiVercel,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import {
  Accessibility,
  Boxes,
  Code2,
  Database,
  Globe,
  Layers,
  LayoutGrid,
  MonitorSmartphone,
  Sparkles,
} from 'lucide-react';

const ICON_MAP = {
  html5: { Icon: SiHtml5, color: 'text-[#D97745]' },
  css3: { Icon: SiCss, color: 'text-[#7AA2D6]' },
  javascript: { Icon: SiJavascript, color: 'text-[#D6B984]' },
  react: { Icon: SiReact, color: 'text-[#9AC6D1]' },
  tailwind: { Icon: SiTailwindcss, color: 'text-[#84BEB8]' },
  bootstrap: { Icon: SiBootstrap, color: 'text-[#A992D4]' },
  c: { Icon: SiC, color: 'text-[#89A8D6]' },
  cpp: { Icon: SiCplusplus, color: 'text-[#9DA9DC]' },
  python: { Icon: SiPython, color: 'text-[#D4BC74]' },
  git: { Icon: SiGit, color: 'text-[#D68259]' },
  github: { Icon: SiGithub, color: 'text-[var(--text-primary)]' },
  vscode: { Icon: VscVscode, color: 'text-[#84B3DC]' },
  figma: { Icon: SiFigma, color: 'text-[#D497A6]' },
  chrome: { Icon: SiGooglechrome, color: 'text-[#91C29D]' },
  vercel: { Icon: SiVercel, color: 'text-[var(--text-primary)]' },
  responsive: { Icon: MonitorSmartphone, color: 'text-[var(--accent-primary)]' },
  api: { Icon: Globe, color: 'text-[var(--accent-primary)]' },
  architecture: { Icon: Boxes, color: 'text-[var(--accent-primary)]' },
  dom: { Icon: LayoutGrid, color: 'text-[var(--accent-primary)]' },
  state: { Icon: Database, color: 'text-[var(--accent-primary)]' },
  accessibility: { Icon: Accessibility, color: 'text-[var(--accent-primary)]' },
  design: { Icon: Sparkles, color: 'text-[var(--accent-primary)]' },
  layers: { Icon: Layers, color: 'text-[var(--accent-primary)]' },
};

export default function SkillIcon({ iconKey, className = 'h-5 w-5' }) {
  const entry = ICON_MAP[iconKey];
  if (!entry) {
    return <Code2 className={`${className} text-[var(--accent-primary)]`} aria-hidden="true" />;
  }
  const { Icon, color } = entry;
  return <Icon className={`${className} ${color}`} aria-hidden="true" />;
}
