import { Github, Globe } from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { useTheme } from '@/contexts/ThemeContext';
import { favoriteLinks, openLink, sections, type SectionId } from '@/data/portfolio';
import { projects } from '@/data/projects';

interface CommandBarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (id: SectionId) => void;
}

export function CommandBar({ open, onOpenChange, onNavigate }: CommandBarProps) {
  const { setTheme, themes } = useTheme();

  const run = (action: () => void) => {
    onOpenChange(false);
    action();
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search sections, projects, links or spaces…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Go to">
          {sections.map(({ id, label, icon: Icon }) => (
            <CommandItem key={id} value={`go to ${label}`} onSelect={() => run(() => onNavigate(id))}>
              <Icon className="mr-2 size-4" />
              {label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Projects">
          {projects.map((project) => (
            <CommandItem
              key={project.title}
              value={`${project.title} ${project.category} ${project.technologies.join(' ')}`}
              onSelect={() => run(() => openLink(project.live || project.github))}
            >
              {project.live ? <Globe className="mr-2 size-4" /> : <Github className="mr-2 size-4" />}
              <span className="truncate">{project.title}</span>
              <span className="ml-auto pl-3 text-xs text-muted-foreground">{project.category}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Links">
          {favoriteLinks.map(({ label, href, icon: Icon }) => (
            <CommandItem key={label} value={`open ${label}`} onSelect={() => run(() => openLink(href))}>
              <Icon className="mr-2 size-4" />
              {label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Spaces">
          {themes.map(({ name, label, description, icon: Icon }) => (
            <CommandItem key={name} value={`space ${label} ${description}`} onSelect={() => run(() => setTheme(name))}>
              <Icon className="mr-2 size-4" />
              {label} space
              <span className="ml-auto pl-3 text-xs text-muted-foreground">{description}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
