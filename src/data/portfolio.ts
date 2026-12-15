import {
  FileText,
  FolderKanban,
  Github,
  Home,
  Linkedin,
  Mail,
  Send,
  User,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

export const sections = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'contact', label: 'Contact', icon: Send },
] as const satisfies ReadonlyArray<{ id: string; label: string; icon: LucideIcon }>;

export type SectionId = (typeof sections)[number]['id'];

// Shown as the "favorites" tiles at the top of the sidebar and in the command bar.
export const favoriteLinks: Array<{ label: string; href: string; icon: LucideIcon }> = [
  { label: 'GitHub', href: 'https://github.com/viswa15', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/viswateja-tummala/', icon: Linkedin },
  { label: 'Email', href: 'mailto:viswatejatummala@gmail.com', icon: Mail },
  {
    label: 'Resume',
    href: 'https://drive.google.com/file/d/1cCXklgIMhXTjxVbqZub4nIUU5UJ_uw4A/view?usp=sharing',
    icon: FileText,
  },
];

export function openLink(href: string) {
  if (href.startsWith('mailto:')) {
    window.location.href = href;
  } else {
    window.open(href, '_blank', 'noopener,noreferrer');
  }
}
