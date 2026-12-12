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
  html5: { Icon: SiHtml5, color: 'text-orange-500' },
  css3: { Icon: SiCss, color: 'text-sky-500' },
  javascript: { Icon: SiJavascript, color: 'text-amber-400' },
  react: { Icon: SiReact, color: 'text-cyan-400' },
  tailwind: { Icon: SiTailwindcss, color: 'text-teal-400' },
  bootstrap: { Icon: SiBootstrap, color: 'text-violet-500' },
  c: { Icon: SiC, color: 'text-blue-400' },
  cpp: { Icon: SiCplusplus, color: 'text-indigo-400' },
  python: { Icon: SiPython, color: 'text-yellow-400' },
  git: { Icon: SiGit, color: 'text-orange-500' },
  github: { Icon: SiGithub, color: 'text-[var(--text-primary)]' },
  vscode: { Icon: VscVscode, color: 'text-sky-400' },
  figma: { Icon: SiFigma, color: 'text-pink-400' },
  chrome: { Icon: SiGooglechrome, color: 'text-emerald-400' },
  vercel: { Icon: SiVercel, color: 'text-[var(--text-primary)]' },
  responsive: { Icon: MonitorSmartphone, color: 'text-cyan-400' },
  api: { Icon: Globe, color: 'text-indigo-400' },
  architecture: { Icon: Boxes, color: 'text-violet-400' },
  dom: { Icon: LayoutGrid, color: 'text-amber-400' },
  state: { Icon: Database, color: 'text-emerald-400' },
  accessibility: { Icon: Accessibility, color: 'text-sky-400' },
  design: { Icon: Sparkles, color: 'text-pink-400' },
  layers: { Icon: Layers, color: 'text-indigo-400' },
};

export default function SkillIcon({ iconKey, className = 'h-5 w-5' }) {
  const entry = ICON_MAP[iconKey];
  if (!entry) {
    return <Code2 className={`${className} text-indigo-400`} aria-hidden="true" />;
  }
  const { Icon, color } = entry;
  return <Icon className={`${className} ${color}`} aria-hidden="true" />;
}
