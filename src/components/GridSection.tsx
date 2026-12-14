import { useState, KeyboardEvent } from 'react';

type GridPresetId = 'two' | 'three' | 'areas' | 'auto';

interface GridTab {
  id: GridPresetId;
  label: string;
}

const GRID_TABS: GridTab[] = [
  { id: 'two', label: 'Two-Column' },
  { id: 'three', label: 'Three-Column' },
  { id: 'areas', label: 'Grid Areas' },
  { id: 'auto', label: 'Responsive Auto-Fit' },
];

export function GridSection() {
  const [activeTab, setActiveTab] = useState<GridPresetId>('two');

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % GRID_TABS.length;
      setActiveTab(GRID_TABS[nextIndex].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + GRID_TABS.length) % GRID_TABS.length;
      setActiveTab(GRID_TABS[prevIndex].id);
    }
  };

  return (
    <section id="grid" className="bg-light-surface py-section-sm lg:py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-light-secondary tracking-wide">
            Two-Dimensional Systems
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            CSS Grid Demonstration
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Switch between two-column, three-column, responsive auto-fit, and named grid-area templates to see rows, columns, and gaps adapt.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-md">
          <div
            role="tablist"
            aria-label="CSS Grid presets"
            className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-md bg-light-surface-container border border-light-outline-variant w-fit"
          >
            {GRID_TABS.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tab-grid-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-grid-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`px-gutter-md py-2 rounded-sm font-label text-label-lg transition-colors duration-150 ease-out whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Panel 1: Two-Column */}
          {activeTab === 'two' && (
            <div
              role="tabpanel"
              id="panel-grid-two"
              aria-labelledby="tab-grid-two"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary">1fr (Column 1)</span>
                  <span className="font-title text-title-md text-light-on-surface">Primary Editorial Track</span>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-secondary">1fr (Column 2)</span>
                  <span className="font-title text-title-md text-light-on-surface">Supporting Visual Track</span>
                </div>
              </div>
              <div className="bg-dark-surface text-dark-on-surface rounded-md px-gutter-md py-gutter-sm">
                <code className="font-mono text-mono-sm">
                  display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;
                </code>
              </div>
            </div>
          )}

          {/* Panel 2: Three-Column */}
          {activeTab === 'three' && (
            <div
              role="tabpanel"
              id="panel-grid-three"
              aria-labelledby="tab-grid-three"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary">Column 1</span>
                  <span className="font-title text-title-md text-light-on-surface">Semantic Markup</span>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-secondary">Column 2</span>
                  <span className="font-title text-title-md text-light-on-surface">Fluid Tracks</span>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary">Column 3</span>
                  <span className="font-title text-title-md text-light-on-surface">Consistent Gaps</span>
                </div>
              </div>
              <div className="bg-dark-surface text-dark-on-surface rounded-md px-gutter-md py-gutter-sm">
                <code className="font-mono text-mono-sm">
                  display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;
                </code>
              </div>
            </div>
          )}

          {/* Panel 3: Named Grid Areas */}
          {activeTab === 'areas' && (
            <div
              role="tabpanel"
              id="panel-grid-areas"
              aria-labelledby="tab-grid-areas"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-sm">
                <div className="md:col-span-4 bg-light-surface-container border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between">
                  <span className="font-mono text-mono-sm text-light-primary">grid-area: header</span>
                  <span className="font-label text-label-md text-light-on-surface-variant">Full Span</span>
                </div>
                <div className="md:col-span-1 bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md min-h-32 flex flex-col justify-between">
                  <span className="font-mono text-mono-sm text-light-secondary">grid-area: sidebar</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">1fr rail</span>
                </div>
                <div className="md:col-span-3 bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md min-h-32 flex flex-col justify-between">
                  <span className="font-mono text-mono-sm text-light-primary">grid-area: content</span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">3fr main workspace</span>
                </div>
                <div className="md:col-span-4 bg-light-surface-container border border-light-outline-variant rounded-md p-gutter-md flex items-center justify-between">
                  <span className="font-mono text-mono-sm text-light-primary">grid-area: footer</span>
                  <span className="font-label text-label-md text-light-on-surface-variant">Bottom Row</span>
                </div>
              </div>
              <div className="bg-dark-surface text-dark-on-surface rounded-md px-gutter-md py-gutter-sm">
                <code className="font-mono text-mono-sm">
                  grid-template-areas: &quot;header header&quot; &quot;sidebar content&quot; &quot;footer footer&quot;; grid-template-rows: auto 1fr auto;
                </code>
              </div>
            </div>
          )}

          {/* Panel 4: Responsive Auto-Fit */}
          {activeTab === 'auto' && (
            <div
              role="tabpanel"
              id="panel-grid-auto"
              aria-labelledby="tab-grid-auto"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <div
                className="grid gap-gutter-md"
                style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}
              >
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md">
                  <span className="font-mono text-mono-sm text-light-primary">minmax(220px, 1fr)</span>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                    Auto-wraps without breakpoints.
                  </p>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md">
                  <span className="font-mono text-mono-sm text-light-secondary">minmax(220px, 1fr)</span>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                    Expands to fill remaining space.
                  </p>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md">
                  <span className="font-mono text-mono-sm text-light-primary">minmax(220px, 1fr)</span>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                    Equal-height row tracks.
                  </p>
                </div>
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md">
                  <span className="font-mono text-mono-sm text-light-secondary">minmax(220px, 1fr)</span>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
                    Clean mobile fallback.
                  </p>
                </div>
              </div>
              <div className="bg-dark-surface text-dark-on-surface rounded-md px-gutter-md py-gutter-sm">
                <code className="font-mono text-mono-sm">
                  display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;
                </code>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
