import { BrandLogo } from './Header';

export function Footer() {
  return (
    <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-section-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
          <div className="inline-flex items-center gap-gutter-sm">
            <BrandLogo size={28} />
            <span className="font-headline text-title-lg text-light-on-surface">LayoutLab</span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
            Semantic HTML5 structure, modern CSS Flexbox &amp; Grid demonstrations, and accessible typography patterns for frontend teams.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-lg text-light-on-surface">Quick Links</h3>
          <ul className="flex flex-col gap-gutter-xs">
            <li>
              <a href="#home" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150">
                Home
              </a>
            </li>
            <li>
              <a href="#semantic-html" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150">
                Semantic HTML
              </a>
            </li>
            <li>
              <a href="#flexbox" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150">
                Flexbox &amp; Grid
              </a>
            </li>
            <li>
              <a href="#typography" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150">
                Typography
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-lg text-light-on-surface">Resources</h3>
          <ul className="flex flex-col gap-gutter-xs">
            <li>
              <a href="#responsive-gallery" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150">
                Responsive Breakpoint Gallery
              </a>
            </li>
            <li>
              <a href="#components" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150">
                Component Showcase
              </a>
            </li>
            <li>
              <a href="#code-examples" className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150">
                Copyable Code Snippets
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            © 2026 LayoutLab – Semantic Layouts &amp; Styling. All rights reserved.
          </p>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            Built with Semantic HTML5 &amp; Modern CSS
          </span>
        </div>
      </div>
    </footer>
  );
}
