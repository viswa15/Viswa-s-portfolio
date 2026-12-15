import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Folder,
  FolderOpen,
  PanelLeft,
  Plus,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/contexts/ThemeContext';
import { favoriteLinks, sections, type SectionId } from '@/data/portfolio';
import { projects } from '@/data/projects';

interface SidebarProps {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenCommand: () => void;
  onHide?: () => void;
  className?: string;
}

// "HealthCarePro - Doctor Appointment ... (Version 1.0)" -> "HealthCarePro"
const shortTitle = (title: string) => title.split(' - ')[0].split('(')[0].trim();

const iconButton =
  'grid size-8 place-items-center rounded-md text-white/85 transition hover:bg-white/15 hover:text-white disabled:opacity-35 disabled:hover:bg-transparent';

export function Sidebar({ active, onNavigate, onOpenCommand, onHide, className }: SidebarProps) {
  const { theme, setTheme, themes } = useTheme();
  const [projectsOpen, setProjectsOpen] = useState(true);
  const activeIndex = sections.findIndex((s) => s.id === active);
  const currentSpace = themes.find((t) => t.name === theme) ?? themes[0];

  return (
    <nav aria-label="Portfolio" className={cn('min-h-0 flex-col gap-3 text-white', className)}>
      <div className="flex items-center gap-1 px-2 pt-1">
        <div className="mr-auto flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-white/35" />
          <span className="size-3 rounded-full bg-white/35" />
          <span className="size-3 rounded-full bg-white/35" />
        </div>
        {onHide && (
          <button type="button" className={iconButton} onClick={onHide} aria-label="Hide sidebar">
            <PanelLeft className="size-4" />
          </button>
        )}
        <button
          type="button"
          className={iconButton}
          disabled={activeIndex <= 0}
          onClick={() => onNavigate(sections[activeIndex - 1].id)}
          aria-label="Previous section"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          type="button"
          className={iconButton}
          disabled={activeIndex >= sections.length - 1}
          onClick={() => onNavigate(sections[activeIndex + 1].id)}
          aria-label="Next section"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={onOpenCommand}
        className="mx-1 flex items-center gap-2 rounded-lg bg-white/15 px-3 py-2 text-left text-[13px] transition hover:bg-white/25"
      >
        <Search className="size-3.5 shrink-0 opacity-80" />
        <span className="min-w-0 truncate">
          <span className="opacity-75">{window.location.host}/</span>
          {active === 'home' ? '' : active}
        </span>
        <kbd className="ml-auto shrink-0 font-sans text-[11px] opacity-70 max-lg:hidden">Ctrl K</kbd>
      </button>

      <div className="grid grid-cols-4 gap-2 px-1">
        {favoriteLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="grid h-12 place-items-center rounded-xl bg-white/15 transition hover:-translate-y-0.5 hover:bg-white/25"
          >
            <Icon className="size-5" />
          </a>
        ))}
      </div>

      <div className="mx-2 h-px bg-white/20" />

      <div className="-mr-1 flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto pr-1">
        {sections.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            aria-current={active === id ? 'page' : undefined}
            className={cn(
              'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] font-medium transition',
              active === id ? 'bg-white/90 text-slate-900 shadow-sm' : 'hover:bg-white/15',
            )}
          >
            <Icon className="size-4 shrink-0" />
            {label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setProjectsOpen((open) => !open)}
          aria-expanded={projectsOpen}
          className="mt-2 flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13.5px] font-medium transition hover:bg-white/15"
        >
          <ChevronRight className={cn('size-3.5 shrink-0 transition-transform', projectsOpen && 'rotate-90')} />
          {projectsOpen ? <FolderOpen className="size-4 shrink-0" /> : <Folder className="size-4 shrink-0" />}
          All projects
          <span className="ml-auto text-xs opacity-70">{projects.length}</span>
        </button>
        {projectsOpen &&
          projects.map((project) => (
            <a
              key={project.title}
              href={project.live || project.github}
              target="_blank"
              rel="noopener noreferrer"
              title={project.title}
              className="group flex items-center gap-2.5 rounded-lg py-1.5 pl-8 pr-2.5 text-[13px] text-white/90 transition hover:bg-white/15 hover:text-white"
            >
              <span className="size-1.5 shrink-0 rounded-full bg-white/60" aria-hidden="true" />
              <span className="min-w-0 truncate">{shortTitle(project.title)}</span>
              <ExternalLink className="ml-auto size-3.5 shrink-0 opacity-0 transition group-hover:opacity-75" />
            </a>
          ))}

        <button
          type="button"
          onClick={onOpenCommand}
          className="mt-1 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] text-white/80 transition hover:bg-white/15 hover:text-white"
        >
          <Plus className="size-4 shrink-0" />
          New Tab
        </button>
      </div>

      <div className="flex items-center gap-2 px-2 pb-1">
        <span className="mr-auto truncate text-[12px] font-medium text-white/85">{currentSpace.label}</span>
        <div role="radiogroup" aria-label="Spaces" className="flex gap-1">
          {themes.map(({ name, label, icon: Icon }) => (
            <button
              key={name}
              type="button"
              role="radio"
              aria-checked={theme === name}
              aria-label={`${label} space`}
              title={`${label} space`}
              onClick={() => setTheme(name)}
              className={cn(
                'grid size-8 place-items-center rounded-full transition',
                theme === name ? 'bg-white/90 text-slate-900 shadow-sm' : 'text-white/85 hover:bg-white/15',
              )}
            >
              <Icon className="size-4" />
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
