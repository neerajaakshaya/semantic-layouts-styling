import { useState } from 'react';
import { Monitor, Smartphone, Tablet } from 'lucide-react';

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

interface ViewportPreset {
  id: ViewportMode;
  label: string;
  description: string;
  maxWidth: string;
  gridColsClass: string;
  navGapClass: string;
}

const VIEWPORTS: Record<ViewportMode, ViewportPreset> = {
  desktop: {
    id: 'desktop',
    label: 'Desktop',
    description: 'Viewport: 1280px (3-Column Grid + Inline Nav)',
    maxWidth: '100%',
    gridColsClass: 'grid-cols-3 gap-gutter-md',
    navGapClass: 'gap-gutter-md',
  },
  tablet: {
    id: 'tablet',
    label: 'Tablet',
    description: 'Viewport: 768px (2-Column Grid + Compact Nav)',
    maxWidth: '720px',
    gridColsClass: 'grid-cols-2 gap-gutter-md',
    navGapClass: 'gap-gutter-sm',
  },
  mobile: {
    id: 'mobile',
    label: 'Mobile',
    description: 'Viewport: 390px (1-Column Stacked Layout)',
    maxWidth: '360px',
    gridColsClass: 'grid-cols-1 gap-gutter-sm',
    navGapClass: 'gap-gutter-xs',
  },
};

export function ResponsiveGallerySection() {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const activePreset = VIEWPORTS[viewport];

  const renderIcon = (mode: ViewportMode) => {
    if (mode === 'desktop') return <Monitor className="w-4 h-4" aria-hidden="true" />;
    if (mode === 'tablet') return <Tablet className="w-4 h-4" aria-hidden="true" />;
    return <Smartphone className="w-4 h-4" aria-hidden="true" />;
  };

  return (
    <section id="responsive-gallery" className="bg-light-surface py-section-sm lg:py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-light-secondary tracking-wide">
              Adaptive Breakpoints
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Responsive Layout Gallery
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Preview how Flexbox navigation and CSS Grid card rows reflow across desktop, tablet, and mobile viewports.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Responsive viewport switcher"
            className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-md bg-light-surface-container border border-light-outline-variant w-fit"
          >
            {(['desktop', 'tablet', 'mobile'] as ViewportMode[]).map((mode) => {
              const active = viewport === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewport(mode)}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    active
                      ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {renderIcon(mode)}
                  <span>{VIEWPORTS[mode].label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Preview Frame */}
        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col items-center gap-gutter-md">
          <div className="w-full flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-mono-sm text-light-primary">
              {activePreset.description}
            </span>
            <span className="font-label text-label-md text-light-on-surface-variant">
              Mobile-first CSS
            </span>
          </div>

          <div
            style={{ maxWidth: activePreset.maxWidth }}
            className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md shadow-sm flex flex-col gap-gutter-md transition-[max-width] duration-200 ease-out"
          >
            {/* Sample Mini Header */}
            <div className="flex items-center justify-between pb-gutter-sm border-b border-light-outline-variant gap-2">
              <span className="font-headline text-title-md text-light-on-surface whitespace-nowrap">
                Sample App
              </span>
              <div className={`flex items-center ${activePreset.navGapClass}`}>
                <span className="font-label text-label-md text-light-on-surface-variant">Overview</span>
                {viewport !== 'mobile' && (
                  <span className="font-label text-label-md text-light-on-surface-variant">Analytics</span>
                )}
                <span className="px-2.5 py-1 rounded-sm bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap">
                  Action
                </span>
              </div>
            </div>

            {/* Sample Grid Cards */}
            <div className={`grid ${activePreset.gridColsClass}`}>
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-primary">Metric 01</span>
                <span className="font-headline text-title-lg text-light-on-surface tabular-nums">99.4%</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">Accessibility score</span>
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-secondary">Metric 02</span>
                <span className="font-headline text-title-lg text-light-on-surface tabular-nums">16px</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">Base grid gutter</span>
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-primary">Metric 03</span>
                <span className="font-headline text-title-lg text-light-on-surface tabular-nums">3 Views</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">Fluid breakpoints</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
