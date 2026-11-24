import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { sections, site } from '../../data/portfolio';
import { useActiveSection } from '../../hooks/useActiveSection';
import { cn, EASE } from '../ui/cn';
import IconButton from '../ui/IconButton';
import LogoMark from '../ui/LogoMark';
import ThemeToggle from './ThemeToggle';

const SECTION_IDS = sections.map((section) => section.id);
const DESKTOP_QUERY = '(min-width: 1024px)';

function MobileMenu({ active, onClose }) {
  const panelRef = useRef(null);

  // While open: lock page scroll, close on Escape or when the layout turns
  // desktop, and keep Tab focus inside the panel.
  useEffect(() => {
    const panel = panelRef.current;
    const focusable = () => panel.querySelectorAll('a[href], button');
    const desktop = window.matchMedia(DESKTOP_QUERY);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const items = focusable();
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onDesktopChange = () => desktop.matches && onClose();

    focusable()[0]?.focus();
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onDesktopChange);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktopChange);
    };
  }, [onClose]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-[70] bg-bg/70 backdrop-blur-sm lg:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
      <motion.div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="fixed inset-y-0 right-0 z-[80] flex w-[min(20rem,86vw)] flex-col border-l border-line/15 bg-surface px-5 pb-8 pt-4 shadow-glass lg:hidden"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="flex justify-end">
          <IconButton label="Close menu" icon={X} onClick={onClose} />
        </div>
        <nav aria-label="Mobile" className="mt-4">
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } } }}
          >
            {sections.map(({ id, label }, index) => (
              <motion.li
                key={id}
                variants={{
                  hidden: { opacity: 0, x: 24 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
                }}
              >
                <a
                  href={`#${id}`}
                  onClick={onClose}
                  aria-current={active === id ? 'location' : undefined}
                  className={cn(
                    'flex min-h-[52px] items-center gap-4 rounded-xl px-3 font-display text-lg transition-colors',
                    active === id ? 'bg-raised text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  <span className="font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </nav>
      </motion.div>
    </>
  );
}

export default function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* The blurred bar is a sibling of the menu: backdrop-filter would
          otherwise trap the menu's fixed positioning inside the bar. */}
      <div
        className={cn(
          'border-b transition-[padding,background-color,border-color] duration-500 ease-out-expo',
          scrolled
            ? 'border-line/15 bg-bg/75 py-2 backdrop-blur-xl'
            : 'border-transparent bg-transparent py-4',
        )}
      >
        <div className="shell flex items-center justify-between gap-4">
          <a
            href="#top"
            aria-label={`${site.name}, back to top`}
            className="flex min-h-[44px] items-center gap-3 font-display font-semibold text-ink"
          >
            <LogoMark className="h-7 w-auto" />
            <span>{site.shortName}</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'location' : undefined}
                    className={cn(
                      'relative inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm transition-colors duration-300',
                      active === id ? 'text-ink' : 'text-muted hover:text-ink',
                    )}
                  >
                    {active === id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-raised ring-1 ring-line/20"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <IconButton
              ref={menuButtonRef}
              label="Open menu"
              icon={Menu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden"
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && <MobileMenu active={active} onClose={closeMenu} />}
      </AnimatePresence>
    </header>
  );
}
