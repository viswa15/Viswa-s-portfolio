import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Menu, PanelLeft, Search } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { sections, type SectionId } from '@/data/portfolio';
import { CommandBar } from './CommandBar';
import { Sidebar } from './Sidebar';

// Arc-browser-style frame: a gradient "space" with a sidebar, and the page
// itself in a rounded card that scrolls on its own like a browser tab.
export function ArcShell({ children }: { children: ReactNode }) {
  const contentRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<SectionId>('home');
  const [commandOpen, setCommandOpen] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Highlight the tab for whichever section crosses the middle of the card.
  useEffect(() => {
    const root = contentRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { root, rootMargin: '-45% 0px -50% 0px' },
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((id: SectionId) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileMenuOpen(false);
  }, []);

  const openCommand = useCallback(() => {
    setMobileMenuOpen(false);
    setCommandOpen(true);
  }, []);

  return (
    <div className="flex h-[100dvh] w-full gap-2 overflow-hidden bg-space-gradient p-1.5 lg:p-2">
      {sidebarVisible && (
        <Sidebar
          className="hidden w-[264px] shrink-0 lg:flex"
          active={active}
          onNavigate={navigate}
          onOpenCommand={openCommand}
          onHide={() => setSidebarVisible(false)}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <main
          ref={contentRef}
          className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-xl bg-background shadow-[0_12px_40px_-12px_rgba(0,0,0,0.45)] ring-1 ring-black/5"
        >
          {!sidebarVisible && (
            <button
              type="button"
              onClick={() => setSidebarVisible(true)}
              aria-label="Show sidebar"
              className="fixed left-4 top-4 z-50 hidden size-9 place-items-center rounded-lg bg-background/80 text-foreground shadow-md ring-1 ring-border backdrop-blur transition hover:bg-background lg:grid"
            >
              <PanelLeft className="size-4" />
            </button>
          )}
          {children}
        </main>

        <div className="flex items-center gap-2 px-0.5 pb-0.5 text-white lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-white/20 transition hover:bg-white/30"
          >
            <Menu className="size-5" />
          </button>
          <button
            type="button"
            onClick={openCommand}
            className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full bg-white/20 px-4 text-left text-sm transition hover:bg-white/30"
          >
            <Search className="size-4 shrink-0 opacity-80" />
            <span className="truncate">
              <span className="opacity-75">{window.location.host}/</span>
              {active === 'home' ? '' : active}
            </span>
          </button>
        </div>
      </div>

      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" aria-describedby={undefined} className="flex w-[300px] flex-col border-0 bg-space-gradient p-2 pt-3 text-white [&>button]:hidden">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <Sidebar className="flex h-full" active={active} onNavigate={navigate} onOpenCommand={openCommand} />
        </SheetContent>
      </Sheet>

      <CommandBar open={commandOpen} onOpenChange={setCommandOpen} onNavigate={navigate} />
    </div>
  );
}
