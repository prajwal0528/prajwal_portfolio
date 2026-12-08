import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BrainCircuit,
  Check,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Network,
  Pill,
  ScanLine,
  Send,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react';
import {
  contactDetails,
  experiences,
  involvements,
  navigation,
  projects,
  skillGroups,
  type Project,
} from '@/data/portfolio';

type Accent = 'blue' | 'cyan' | 'violet';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

const iconMap = {
  brain: BrainCircuit,
  pill: Pill,
  messages: MessageSquare,
  file: FileText,
  scan: ScanLine,
  book: GraduationCap,
  layers: Layers3,
};

const accentClasses: Record<Accent, { text: string; border: string; glow: string; soft: string }> = {
  blue: { text: 'text-blue-300', border: 'border-blue-400/25', glow: 'shadow-blue-500/15', soft: 'bg-blue-400/10' },
  cyan: { text: 'text-cyan-300', border: 'border-cyan-300/25', glow: 'shadow-cyan-400/15', soft: 'bg-cyan-300/10' },
  violet: { text: 'text-violet-300', border: 'border-violet-400/25', glow: 'shadow-violet-500/15', soft: 'bg-violet-400/10' },
};

function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={isInView || reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="display-title text-3xl text-white sm:text-4xl lg:text-5xl">{title}</h2>
      </div>
      {description && <p className="max-w-sm text-sm leading-7 text-slate-400 md:text-right">{description}</p>}
    </div>
  );
}

function BrandMark() {
  return (
    <a href="#home" className="group flex items-center gap-3" aria-label="Prajwal S home">
      <span className="brand-mark">PS</span>
      <span className="hidden text-[11px] font-semibold tracking-[0.22em] text-slate-200 sm:inline">PRAJWAL S</span>
    </a>
  );
}

function Navbar({ activeSection }: { activeSection: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#0b1220]/75 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-5">
        <BrandMark />
        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <a href="/Prajwal_S_Resume.pdf" download className="button-secondary !px-4 !py-2.5 text-xs">
            <Download size={14} /> Resume
          </a>
          <a href="#contact" className="button-primary !px-4 !py-2.5 text-xs">
            Let’s talk <ArrowUpRight size={14} />
          </a>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="rounded-xl border border-white/10 p-2 text-slate-200 lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`block rounded-xl px-4 py-3 text-sm ${activeSection === item.href.slice(1) ? 'bg-blue-400/10 text-blue-200' : 'text-slate-300'}`}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              <a href="/Prajwal_S_Resume.pdf" download onClick={closeMenu} className="button-secondary !justify-center !py-3 text-xs">
                <Download size={14} /> Resume
              </a>
              <a href="#contact" onClick={closeMenu} className="button-primary !justify-center !py-3 text-xs">
                Let’s talk <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NeuralOrb() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]" aria-label="Abstract animated neural network illustration" role="img">
      <div className="absolute inset-[17%] rounded-full bg-blue-500/10 blur-3xl" />
      <div className="orb-ring orb-ring-one" />
      <div className="orb-ring orb-ring-two" />
      <div className="orb-ring orb-ring-three" />
      <svg viewBox="0 0 520 520" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="lineGradient" x1="0" x2="1">
            <stop offset="0" stopColor="#3b82f6" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#22d3ee" stopOpacity="0.8" />
            <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.15" />
          </linearGradient>
          <filter id="softGlow"><feGaussianBlur stdDeviation="3" result="coloredBlur" /><feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <g fill="none" stroke="url(#lineGradient)" strokeWidth="1">
          <path d="M88 192 L184 139 L268 190 L352 115 L433 214 L356 324 L264 376 L151 340 L88 192" />
          <path d="M184 139 L151 340 M268 190 L264 376 M352 115 L356 324 M88 192 L268 190 L433 214 M151 340 L356 324" opacity=".55" />
        </g>
        <g fill="#b5f6ff" filter="url(#softGlow)">
          <circle cx="88" cy="192" r="4" /><circle cx="184" cy="139" r="5" /><circle cx="268" cy="190" r="7" /><circle cx="352" cy="115" r="4" /><circle cx="433" cy="214" r="5" /><circle cx="356" cy="324" r="4" /><circle cx="264" cy="376" r="6" /><circle cx="151" cy="340" r="4" />
        </g>
        <g fill="#3b82f6" opacity=".9">
          <circle cx="112" cy="92" r="2" /><circle cx="402" cy="105" r="2" /><circle cx="445" cy="340" r="2" /><circle cx="76" cy="300" r="2" /><circle cx="212" cy="432" r="2" />
        </g>
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2rem] border border-cyan-200/30 bg-[#0c1b2d]/90 shadow-2xl shadow-cyan-500/20 backdrop-blur-xl sm:h-40 sm:w-40">
        <div className="absolute inset-3 rounded-[1.35rem] border border-cyan-300/20" />
        <Network className="text-cyan-200" size={54} strokeWidth={1.15} />
        <span className="absolute -bottom-6 rounded-full border border-cyan-200/20 bg-[#0b1220] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-cyan-200">agent core</span>
      </div>
      <div className="float-card absolute left-0 top-[20%] sm:left-[2%]"><Sparkles size={15} className="text-cyan-300" /><span>Agentic AI</span></div>
      <div className="float-card absolute right-0 top-[17%] sm:right-[2%]"><Code2 size={15} className="text-blue-300" /><span>LLMs & RAG</span></div>
      <div className="float-card absolute bottom-[20%] left-[2%] sm:left-[5%]"><Layers3 size={15} className="text-violet-300" /><span>Full-Stack</span></div>
      <div className="float-card absolute bottom-[12%] right-0 sm:right-[3%]"><ScanLine size={15} className="text-cyan-300" /><span>Computer Vision</span></div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-5 pb-20 pt-36 sm:px-8 lg:min-h-screen lg:px-12 lg:pb-24 lg:pt-48">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.02fr_.98fr] lg:gap-4">
        <div className="relative z-10">
          <Reveal>
            <div className="mb-7 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-cyan-200 sm:text-xs">
              <span className="status-dot" />
              <span>Agentic AI developer</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-400">Full-stack AI engineer</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display-title max-w-3xl text-[3.4rem] leading-[.98] text-white sm:text-6xl lg:text-[5.8rem]">
              Building <span className="gradient-text">intelligent</span> systems.<br />
              Engineering what’s next.
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              I’m Prajwal S, an Agentic AI Developer passionate about building scalable AI-driven solutions that solve real-world problems.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <a href="#projects" className="button-primary group">
                Explore my work <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href="/Prajwal_S_Resume.pdf" download className="button-quiet">
                <Download size={16} /> Download resume
              </a>
            </div>
            <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-cyan-200">
              Let’s connect <ArrowDown size={15} />
            </a>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-5 text-xs text-slate-500">
              <span>LLMs & RAG</span><span>AI automation</span><span>Product engineering</span><span>Computer vision</span>
            </div>
          </Reveal>
        </div>
        <Reveal className="relative lg:pl-6" delay={0.2}>
          <NeuralOrb />
        </Reveal>
      </div>
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[80%] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[100px]" />
    </section>
  );
}

function About() {
  const pillars = [
    { icon: BrainCircuit, title: 'AI & intelligent automation', text: 'Designing agentic workflows, RAG systems, and AI-powered applications that turn complexity into leverage.', accent: 'cyan' as Accent },
    { icon: Code2, title: 'Full-stack engineering', text: 'Connecting thoughtful interfaces, dependable APIs, and data systems into products people can actually use.', accent: 'blue' as Accent },
    { icon: Zap, title: 'Product development', text: 'Exploring emerging technology with a practical mindset: ship useful ideas, learn quickly, improve continuously.', accent: 'violet' as Accent },
  ];

  return (
    <section id="about" className="section-shell">
      <Reveal><SectionHeading eyebrow="01 / Perspective" title="Engineering ideas into intelligent solutions." description="A builder’s approach to AI: curious about the frontier, grounded in the details that make products useful." /></Reveal>
      <div className="grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
        <Reveal className="glass-card flex flex-col justify-between p-7 sm:p-10" delay={0.08}>
          <div>
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.18em] text-cyan-200">A little context</p>
            <p className="max-w-2xl text-xl leading-9 text-slate-200 sm:text-2xl sm:leading-10">I’m a Computer Science Engineering student at Mysore University School of Engineering with hands-on experience in Agentic AI development, full-stack engineering, mobile application development, and data analytics.</p>
            <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-400">Currently working as an AI Agent Development Intern at IVIS Labs, Mysuru, where I develop intelligent automation workflows, AI-powered applications, and scalable full-stack solutions. I enjoy experimenting with emerging technologies, solving real-world engineering problems, and transforming innovative ideas into practical applications.</p>
          </div>
          <div className="mt-12 flex items-center gap-3 text-xs text-slate-500"><MapPin size={15} className="text-cyan-300" /> Mysuru, India <span className="text-slate-700">·</span> Learning in public</div>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const colors = accentClasses[pillar.accent];
            return (
              <Reveal key={pillar.title} delay={0.12 + index * 0.08}>
                <div className={`glass-card group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[.07] ${colors.border} hover:shadow-xl ${colors.glow}`}>
                  <div className={`mb-5 flex h-10 w-10 items-center justify-center rounded-xl ${colors.soft}`}><Icon size={20} className={colors.text} strokeWidth={1.5} /></div>
                  <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{pillar.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <Reveal delay={0.1}>
        <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-white/[.025] sm:grid-cols-3">
          {[['30+', 'freelance projects'], ['3', 'internship experiences'], ['15+', 'professionals trained']].map(([value, label], index) => (
            <div key={label} className={`stat-cell ${index < 2 ? 'border-b sm:border-b-0 sm:border-r' : ''}`}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-shell">
      <Reveal><SectionHeading eyebrow="02 / Experience" title="Learning by building in the real world." description="Three chapters across intelligent automation, analytics, and mobile product engineering." /></Reveal>
      <div className="relative ml-2 border-l border-white/10 pl-7 sm:ml-5 sm:pl-12">
        <div className="timeline-line" />
        {experiences.map((experience, index) => (
          <Reveal key={experience.role} className="relative mb-8 last:mb-0" delay={index * 0.1}>
            <span className={`timeline-dot ${experience.current ? 'current' : ''}`} />
            <div className="glass-card p-6 sm:p-8">
              <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-3"><p className="text-xl font-semibold text-white sm:text-2xl">{experience.role}</p>{experience.current && <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-200">Current</span>}</div>
                  <p className="text-sm text-cyan-200">{experience.company}</p>
                </div>
                <span className="whitespace-nowrap text-xs font-medium tracking-wide text-slate-500">{experience.period}</span>
              </div>
              <ul className="grid gap-3 text-sm leading-7 text-slate-400 sm:grid-cols-2">
                {experience.description.map((item) => <li key={item} className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />{item}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, onSelect, index }: { project: Project; onSelect: (project: Project) => void; index: number }) {
  const Icon = iconMap[project.icon];
  const colors = accentClasses[project.accent as Accent];
  return (
    <Reveal delay={index * 0.07} className={project.featured ? 'h-full' : ''}>
      <article className={`glass-card group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[.07] ${project.featured ? 'min-h-[330px]' : 'min-h-[260px]'} ${colors.border} hover:shadow-2xl ${colors.glow}`}>
        <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl ${colors.soft}`} />
        <div className="relative flex items-start justify-between">
          <div className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${colors.border} ${colors.soft}`}><Icon size={21} className={colors.text} strokeWidth={1.5} /></div>
          <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-slate-500">0{index + 1}</span>
        </div>
        <div className="relative mt-8 flex-1">
          <p className={`mb-3 text-[10px] font-semibold uppercase tracking-[.18em] ${colors.text}`}>{project.category}</p>
          <h3 className="text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
          <p className="mt-3 max-w-lg text-sm leading-7 text-slate-400">{project.description}</p>
        </div>
        <div className="relative mt-7 flex items-end justify-between gap-4 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-1.5">{project.technologies.slice(0, 4).map((technology) => <span key={technology} className="tag">{technology}</span>)}{project.technologies.length > 4 && <span className="tag">+{project.technologies.length - 4}</span>}</div>
          <button type="button" onClick={() => onSelect(project)} className="icon-button shrink-0" aria-label={`View details for ${project.title}`}><ArrowUpRight size={17} /></button>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const Icon = iconMap[project.icon];
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handleKeyDown); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[60] flex items-end justify-center bg-[#02050b]/80 p-3 backdrop-blur-md sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="glass-card max-h-[90vh] w-full max-w-2xl overflow-y-auto border-white/15 bg-[#0b1423] p-6 sm:p-9" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: .98 }} transition={{ duration: .25 }} onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200"><Icon size={24} /></div><div><p className="eyebrow mb-1">{project.category}</p><h2 id="project-dialog-title" className="text-2xl font-semibold text-white">{project.title}</h2></div></div>
          <button type="button" onClick={onClose} className="icon-button" aria-label="Close project details"><X size={18} /></button>
        </div>
        <p className="mt-8 text-base leading-8 text-slate-300">{project.description}</p>
        {project.features.length > 0 && <div className="mt-8"><p className="mb-4 text-xs font-semibold uppercase tracking-[.18em] text-slate-500">What it does</p><ul className="grid gap-3 sm:grid-cols-2">{project.features.map((feature) => <li key={feature} className="flex gap-3 text-sm leading-6 text-slate-300"><Check size={17} className="mt-0.5 shrink-0 text-cyan-300" />{feature}</li>)}</ul></div>}
        <div className="mt-8 border-t border-white/10 pt-6"><p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-slate-500">Built with</p><div className="flex flex-wrap gap-2">{project.technologies.map((technology) => <span key={technology} className="tag tag-large">{technology}</span>)}</div></div>
        <p className="mt-8 text-xs leading-6 text-slate-500">Project links are intentionally omitted where a public URL has not been provided.</p>
      </motion.div>
    </motion.div>
  );
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return (
    <section id="projects" className="section-shell">
      <Reveal><SectionHeading eyebrow="03 / Selected work" title="Ideas, shaped into working products." description="A closer look at the systems, applications, and experiments that have shaped my engineering practice." /></Reveal>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => <ProjectCard key={project.title} project={project} onSelect={setSelectedProject} index={index} />)}
        <Reveal delay={0.4}>
          <div className="flex h-full min-h-[260px] flex-col justify-between rounded-3xl border border-dashed border-white/15 bg-white/[.02] p-6"><div><div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[.04] text-slate-300"><Sparkles size={20} /></div><h3 className="text-xl font-semibold text-white">30+ freelance projects</h3><p className="mt-3 text-sm leading-7 text-slate-400">A growing collection of practical builds, collaborations, and problem-solving across different domains.</p></div><span className="mt-7 text-xs uppercase tracking-[.18em] text-slate-600">More in progress</span></div>
        </Reveal>
      </div>
      <AnimatePresence>{selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}</AnimatePresence>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-shell">
      <Reveal><SectionHeading eyebrow="04 / Toolkit" title="The tools behind the thinking." description="Technologies supported by my resume and project experience, organized by the way I use them." /></Reveal>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, index) => {
          const colors = accentClasses[group.accent as Accent];
          return (
            <Reveal key={group.label} className={index === 1 || index === 3 ? 'lg:col-span-2' : index === 0 ? 'lg:col-span-2' : 'lg:col-span-2'} delay={index * 0.07}>
              <div className={`glass-card h-full p-6 ${colors.border}`}>
                <div className="mb-7 flex items-center justify-between gap-4"><span className={`text-[10px] font-semibold uppercase tracking-[.18em] ${colors.text}`}>{group.shortLabel}</span><span className="text-xs text-slate-600">{String(index + 1).padStart(2, '0')}</span></div>
                <h3 className="max-w-[14rem] text-lg font-semibold leading-7 text-white">{group.label}</h3>
                <div className="mt-6 flex flex-wrap gap-2">{group.skills.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}</div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Involvement() {
  return (
    <section id="involvement" className="section-shell pt-8">
      <Reveal><SectionHeading eyebrow="05 / Beyond the role" title="Building with people, not just technology." description="The work gets richer when ideas move between disciplines, teams, and communities." /></Reveal>
      <div className="grid gap-5 lg:grid-cols-3">
        {involvements.map((item, index) => {
          const Icon = iconMap[item.icon];
          return <Reveal key={item.organization} delay={index * .08}><article className="glass-card group h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[.07]"><div className="mb-10 flex items-center justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200"><Icon size={20} /></div><ArrowUpRight size={18} className="text-slate-600 transition-colors group-hover:text-cyan-200" /></div><h3 className="text-xl font-semibold text-white">{item.organization}</h3><p className="mt-2 text-sm font-medium text-cyan-200">{item.role}</p><p className="mt-1 text-xs text-slate-500">{item.place}</p><p className="mt-7 text-sm leading-7 text-slate-400">{item.description}</p></article></Reveal>;
        })}
      </div>
      <Reveal delay={0.12}>
        <div className="mt-5 flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/[.025] p-6 sm:flex-row sm:items-center sm:p-8"><div className="flex items-start gap-4"><div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300"><GraduationCap size={20} /></div><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-blue-300">Education</p><h3 className="mt-2 text-lg font-semibold text-white">Mysore University School of Engineering</h3><p className="mt-1 text-sm text-slate-400">Bachelor of Engineering — Computer Science Engineering · Mysore</p></div></div><span className="whitespace-nowrap text-xs font-medium tracking-wide text-slate-500">2023 — Present</span></div>
      </Reveal>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    setFormMessage('');
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(`${form.message.trim()}\n\nReply to: ${form.email.trim()}`);
    window.location.href = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;
    setFormMessage('Your email app is ready with this message drafted.');
  };

  return (
    <section id="contact" className="section-shell pb-24">
      <Reveal><div className="contact-panel overflow-hidden rounded-[2rem] border border-cyan-200/15 p-6 sm:p-10 lg:p-14"><div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20"><div><p className="eyebrow mb-5">06 / Start a conversation</p><h2 className="display-title text-4xl leading-tight text-white sm:text-5xl">Have an idea?<br /><span className="gradient-text">Let’s build</span> something intelligent.</h2><p className="mt-6 max-w-md text-sm leading-8 text-slate-400">I’m always interested in innovative ideas, meaningful collaborations, and opportunities to build impactful technology.</p><div className="mt-9 space-y-4"><a href={`mailto:${contactDetails.email}`} className="contact-link"><Mail size={17} className="text-cyan-300" /> {contactDetails.email}</a><a href={contactDetails.linkedin} target="_blank" rel="noreferrer" className="contact-link"><Linkedin size={17} className="text-blue-300" /> LinkedIn <ExternalLink size={13} className="ml-auto text-slate-600" /></a><a href={contactDetails.github} target="_blank" rel="noreferrer" className="contact-link"><Github size={17} className="text-slate-200" /> GitHub <ExternalLink size={13} className="ml-auto text-slate-600" /></a></div></div><form onSubmit={handleSubmit} className="space-y-5" noValidate><div className="grid gap-5 sm:grid-cols-2"><label className="field-label">Your name<input className="field-input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Jane Smith" /></label><label className="field-label">Email address<input type="email" className="field-input" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="jane@company.com" /></label></div><label className="field-label">Your message<textarea className="field-input min-h-36 resize-y" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Tell me a little about what you’re building..." /></label>{formError && <p className="text-sm text-rose-300" role="alert">{formError}</p>}{formMessage && <p className="text-sm text-cyan-200" role="status">{formMessage}</p>}<div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center"><p className="max-w-xs text-xs leading-5 text-slate-500">This opens your email app with the message drafted. No messages are stored by this site.</p><button type="submit" className="button-primary shrink-0">Open email app <Send size={16} /></button></div></form></div></div></Reveal>
    </section>
  );
}

function Footer() {
  return <footer className="border-t border-white/10 px-5 py-7 sm:px-8 lg:px-12"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-xs text-slate-500 sm:flex-row sm:items-center"><p>Designed & built by Prajwal S. <span className="text-slate-700">© {new Date().getFullYear()}</span></p><div className="flex items-center gap-5"><a href={contactDetails.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-cyan-200">LinkedIn</a><a href={contactDetails.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-cyan-200">GitHub</a><a href="#home" className="flex items-center gap-2 transition-colors hover:text-cyan-200">Back to top <ArrowUp size={14} /></a></div></div></footer>;
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const sections = ['home', ...navigation.map((item) => item.href.slice(1)), 'involvement'];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0.1, 0.25, 0.5] });
    sections.forEach((id) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    const handleScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', handleScroll); };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#070b14] text-slate-200">
      <div className="background-grid" />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Involvement />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>{showBackToTop && <motion.a href="#home" aria-label="Back to top" className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-cyan-200/20 bg-[#0b1220]/90 text-cyan-200 shadow-xl shadow-black/30 backdrop-blur-xl" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><ArrowUp size={18} /></motion.a>}</AnimatePresence>
    </div>
  );
}

export default App;
