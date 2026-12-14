import { useState } from 'react';

type LandmarkId = 'header' | 'nav' | 'main' | 'section' | 'article' | 'aside' | 'footer';

const LANDMARK_ROLES: Record<LandmarkId, string> = {
  header: 'role="banner" · Brand & global controls',
  nav: 'role="navigation" · Primary route links',
  main: 'role="main" · Primary 12-col CSS Grid shell',
  section: 'aria-labelledby · Thematic content group',
  article: 'Self-contained card or editorial unit',
  aside: 'role="complementary" · Sidebar rail context',
  footer: 'role="contentinfo" · Site links & copyright',
};

export function HeroSection() {
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkId | null>(null);

  return (
    <section id="home" className="bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-md text-light-primary tracking-wide">
              HTML5 · Flexbox · CSS Grid
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
            Design Better. Structure Smarter.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Explore modern semantic layouts with flexible, responsive, and accessible styling.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="#components"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[10px] bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
            >
              Explore Components
            </a>

            <a
              href="#code-examples"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-[10px] bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0"
            >
              View Examples
            </a>
          </div>
        </div>

        {/* Hero Visual Composition: Interactive Semantic Layout Wireframe */}
        <div className="lg:col-span-6">
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg shadow-lg">
            {/* Browser Chrome */}
            <div className="flex items-center justify-between pb-gutter-md mb-gutter-md border-b border-light-outline-variant gap-2">
              <div className="flex items-center gap-gutter-xs" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-light-outline-variant" />
                <span className="w-3 h-3 rounded-full bg-light-outline-variant" />
                <span className="w-3 h-3 rounded-full bg-light-outline-variant" />
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant truncate">
                layoutlab.dev / semantic-grid
              </span>
              <span className="font-label text-label-md text-light-secondary whitespace-nowrap shrink-0">
                12-col Grid
              </span>
            </div>

            {/* Semantic Layout Blueprint */}
            <div className="flex flex-col gap-gutter-sm">
              {/* Header + Nav Bar */}
              <div
                onClick={() => setSelectedLandmark((prev) => (prev === 'header' ? null : 'header'))}
                className={`bg-light-surface-container-lowest border rounded-md p-gutter-sm flex items-center justify-between cursor-pointer transition-colors duration-150 ${
                  selectedLandmark === 'header'
                    ? 'border-light-primary ring-2 ring-light-primary/20'
                    : 'border-light-outline-variant hover:border-light-primary/60'
                }`}
              >
                <span className="font-mono text-mono-sm text-light-primary">&lt;header&gt;</span>
                <div className="flex items-center gap-gutter-xs">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedLandmark((prev) => (prev === 'nav' ? null : 'nav'));
                    }}
                    className={`px-2 py-0.5 rounded-sm font-mono text-mono-sm transition-colors duration-150 ${
                      selectedLandmark === 'nav'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    &lt;nav&gt;
                  </button>
                  <span className="w-12 h-2 rounded-full bg-light-surface-container-high hidden sm:inline-block" aria-hidden="true" />
                  <span className="w-12 h-2 rounded-full bg-light-primary" aria-hidden="true" />
                </div>
              </div>

              {/* Main + Aside Split */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm items-stretch">
                <div
                  onClick={() => setSelectedLandmark((prev) => (prev === 'main' ? null : 'main'))}
                  className={`sm:col-span-8 bg-light-surface-container-lowest border rounded-md p-gutter-md flex flex-col gap-gutter-sm cursor-pointer transition-colors duration-150 ${
                    selectedLandmark === 'main'
                      ? 'border-light-primary ring-2 ring-light-primary/20'
                      : 'border-light-outline-variant hover:border-light-primary/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-sm text-light-primary">&lt;main&gt;</span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">display: grid</span>
                  </div>
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedLandmark((prev) => (prev === 'section' ? null : 'section'));
                    }}
                    className={`bg-light-surface-container-low border rounded-sm p-gutter-sm flex flex-col gap-gutter-xs transition-colors duration-150 ${
                      selectedLandmark === 'section'
                        ? 'border-light-secondary ring-2 ring-light-secondary/20'
                        : 'border-light-outline-variant hover:border-light-secondary/60'
                    }`}
                  >
                    <span className="font-mono text-mono-sm text-light-secondary">&lt;section&gt;</span>
                    <div className="grid grid-cols-2 gap-gutter-xs">
                      {[0, 1].map((idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedLandmark((prev) => (prev === 'article' ? null : 'article'));
                          }}
                          className={`text-left bg-light-surface-container-lowest border rounded-sm p-gutter-sm transition-colors duration-150 ${
                            selectedLandmark === 'article'
                              ? 'border-light-primary ring-2 ring-light-primary/20'
                              : 'border-light-outline-variant hover:border-light-primary/60'
                          }`}
                        >
                          <span className="font-mono text-mono-sm text-light-on-surface">&lt;article&gt;</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => setSelectedLandmark((prev) => (prev === 'aside' ? null : 'aside'))}
                  className={`sm:col-span-4 bg-light-surface-container-lowest border rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm cursor-pointer transition-colors duration-150 ${
                    selectedLandmark === 'aside'
                      ? 'border-light-secondary ring-2 ring-light-secondary/20'
                      : 'border-light-outline-variant hover:border-light-secondary/60'
                  }`}
                >
                  <span className="font-mono text-mono-sm text-light-secondary">&lt;aside&gt;</span>
                  <div className="flex flex-col gap-gutter-xs" aria-hidden="true">
                    <div className="h-2.5 w-full rounded-full bg-light-surface-container" />
                    <div className="h-2.5 w-4/5 rounded-full bg-light-surface-container" />
                    <div className="h-2.5 w-3/5 rounded-full bg-light-surface-container-high" />
                  </div>
                  <span className="font-label text-label-md text-light-on-surface-variant">Sidebar Rail</span>
                </div>
              </div>

              {/* Footer Bar */}
              <div
                onClick={() => setSelectedLandmark((prev) => (prev === 'footer' ? null : 'footer'))}
                className={`bg-light-surface-container-lowest border rounded-md p-gutter-sm flex items-center justify-between cursor-pointer transition-colors duration-150 ${
                  selectedLandmark === 'footer'
                    ? 'border-light-primary ring-2 ring-light-primary/20'
                    : 'border-light-outline-variant hover:border-light-primary/60'
                }`}
              >
                <span className="font-mono text-mono-sm text-light-primary">&lt;footer&gt;</span>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {selectedLandmark ? LANDMARK_ROLES[selectedLandmark] : 'Click any landmark to inspect'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
