import { useState } from 'react';

export function ComponentShowcaseSection() {
  const [selectedAction, setSelectedAction] = useState<'primary' | 'secondary' | null>(null);

  return (
    <section id="components" className="bg-light-surface-container-lowest py-section-sm lg:py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-light-primary tracking-wide">
            Reusable Patterns
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Component Showcase
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Every button, card, testimonial, and navigation bar shares one spacing scale and contrast-verified color system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {/* Buttons Showcase Card */}
          <article className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-title-lg text-light-on-surface">Action Buttons</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
                Primary, secondary, and icon-paired triggers with focus rings.
              </p>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setSelectedAction('primary')}
                  className="px-gutter-md py-2 rounded-[10px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Primary
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedAction('secondary')}
                  className="px-gutter-md py-2 rounded-[10px] bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Secondary
                </button>
              </div>
              {selectedAction && (
                <span className="font-mono text-mono-sm text-light-primary">
                  Activated: {selectedAction} variant
                </span>
              )}
            </div>
          </article>

          {/* Feature Card Showcase */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
            <header className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-secondary">Feature Card</span>
              <h3 className="font-headline text-title-lg text-light-on-surface">Subgrid Card Alignment</h3>
            </header>
            <p className="font-body text-body-md text-light-on-surface-variant text-balance">
              Headers, descriptions, and action footers stay aligned across sibling cards in every row.
            </p>
            <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
              <span className="font-mono text-mono-sm text-light-primary">items-stretch</span>
              <a href="#grid" className="font-label text-label-md text-light-primary hover:underline">
                View Grid
              </a>
            </footer>
          </article>

          {/* Testimonial Card Showcase */}
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md md:col-span-2 lg:col-span-1">
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              &ldquo;Switching our marketing pages to semantic landmarks and CSS Grid cut our layout CSS in half while improving keyboard navigation.&rdquo;
            </p>
            <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <div
                className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-label text-label-md shrink-0"
                aria-hidden="true"
              >
                ER
              </div>
              <div>
                <p className="font-label text-label-lg text-light-on-surface">Elena Rostova</p>
                <p className="font-body text-body-sm text-light-on-surface-variant">Staff Frontend Engineer</p>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
