import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#semantic-html', label: 'Features' },
  { href: '#flexbox', label: 'Layouts' },
  { href: '#typography', label: 'Typography' },
  { href: '#code-examples', label: 'Examples' },
];

export function BrandLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#004AC6" />
      <rect x="6" y="7" width="20" height="5" rx="2" fill="#FFFFFF" />
      <rect x="6" y="14" width="9" height="11" rx="2" fill="#B4C5FF" />
      <rect x="17" y="14" width="9" height="11" rx="2" fill="#8A4CFC" />
    </svg>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin h-16 flex items-center justify-between gap-8">
        <a
          href="#home"
          className="inline-flex items-center gap-gutter-sm whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
        >
          <BrandLogo size={32} />
          <span className="font-headline text-title-lg text-light-on-surface">LayoutLab</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#flexbox"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-[10px] bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
          >
            Explore Layouts
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="px-gutter-sm py-2.5 rounded-sm font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#flexbox"
            onClick={closeMenu}
            className="mt-gutter-xs inline-flex items-center justify-center px-gutter-md py-2.5 rounded-[10px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150"
          >
            Explore Layouts
          </a>
        </nav>
      )}
    </header>
  );
}
