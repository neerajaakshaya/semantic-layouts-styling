import { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';

type JustifyContent = 'flex-start' | 'center' | 'space-between';
type AlignItems = 'stretch' | 'center' | 'flex-end';
type FlexDirection = 'row' | 'column';
type FlexWrap = 'wrap' | 'nowrap';
type GapValue = '8px' | '16px' | '24px';

interface FlexConfig {
  justifyContent: JustifyContent;
  alignItems: AlignItems;
  flexDirection: FlexDirection;
  flexWrap: FlexWrap;
  gap: GapValue;
}

const DEFAULT_FLEX_CONFIG: FlexConfig = {
  justifyContent: 'flex-start',
  alignItems: 'stretch',
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: '16px',
};

const JUSTIFY_OPTIONS: JustifyContent[] = ['flex-start', 'center', 'space-between'];
const ALIGN_OPTIONS: AlignItems[] = ['stretch', 'center', 'flex-end'];
const DIRECTION_OPTIONS: FlexDirection[] = ['row', 'column'];
const GAP_OPTIONS: GapValue[] = ['8px', '16px', '24px'];

export function FlexboxSection() {
  const [config, setConfig] = useState<FlexConfig>(DEFAULT_FLEX_CONFIG);
  const [copied, setCopied] = useState(false);

  const cssReadout = `display: flex; justify-content: ${config.justifyContent}; align-items: ${config.alignItems}; flex-direction: ${config.flexDirection}; flex-wrap: ${config.flexWrap}; gap: ${config.gap};`;

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cssReadout).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleReset = () => {
    setConfig(DEFAULT_FLEX_CONFIG);
  };

  const buttonClass = (active: boolean) =>
    active
      ? 'px-2.5 py-1.5 rounded-sm bg-light-primary text-light-on-primary font-mono text-mono-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary'
      : 'px-2.5 py-1.5 rounded-sm bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:border-light-primary font-mono text-mono-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary';

  return (
    <section id="flexbox" className="bg-light-surface-container-lowest py-section-sm lg:py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-light-primary tracking-wide">
              One-Dimensional Alignment
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Flexbox Layout Demonstration
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Control horizontal and vertical alignment, wrapping, and spacing in real time. Toggle properties below to inspect how flex containers distribute cards.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-[10px] bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:border-light-primary font-label text-label-md transition-colors duration-150 w-fit whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-lg">
          {/* Interactive Flexbox Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">justify-content</span>
              <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="justify-content options">
                {JUSTIFY_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={config.justifyContent === option}
                    onClick={() => setConfig((prev) => ({ ...prev, justifyContent: option }))}
                    className={buttonClass(config.justifyContent === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">align-items</span>
              <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="align-items options">
                {ALIGN_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={config.alignItems === option}
                    onClick={() => setConfig((prev) => ({ ...prev, alignItems: option }))}
                    className={buttonClass(config.alignItems === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">flex-direction &amp; wrap</span>
              <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="flex-direction and wrap options">
                {DIRECTION_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={config.flexDirection === option}
                    onClick={() => setConfig((prev) => ({ ...prev, flexDirection: option }))}
                    className={buttonClass(config.flexDirection === option)}
                  >
                    {option}
                  </button>
                ))}
                <button
                  type="button"
                  aria-pressed={config.flexWrap === 'wrap'}
                  onClick={() =>
                    setConfig((prev) => ({
                      ...prev,
                      flexWrap: prev.flexWrap === 'wrap' ? 'nowrap' : 'wrap',
                    }))
                  }
                  className={buttonClass(config.flexWrap === 'wrap')}
                >
                  {config.flexWrap}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">gap</span>
              <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="gap options">
                {GAP_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={config.gap === option}
                    onClick={() => setConfig((prev) => ({ ...prev, gap: option }))}
                    className={buttonClass(config.gap === option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Flexbox Stage */}
          <div
            style={{
              display: 'flex',
              justifyContent: config.justifyContent,
              alignItems: config.alignItems,
              flexDirection: config.flexDirection,
              flexWrap: config.flexWrap,
              gap: config.gap,
            }}
            className="min-h-52 bg-light-surface-container-lowest border border-dashed border-light-outline-variant rounded-lg p-gutter-lg overflow-x-auto"
          >
            <div className="bg-light-surface-container border border-light-outline-variant rounded-md p-gutter-md min-w-40 flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-primary">Card 01</span>
              <span className="font-title text-title-md text-light-on-surface">Flex Item A</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">Base alignment unit</span>
            </div>

            <div className="bg-light-surface-container border border-light-outline-variant rounded-md p-gutter-md min-w-40 max-w-60 flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-secondary">Card 02</span>
              <span className="font-title text-title-md text-light-on-surface">Flex Item B</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Taller item to show align-items behavior clearly
              </span>
            </div>

            <div className="bg-light-surface-container border border-light-outline-variant rounded-md p-gutter-md min-w-40 flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-primary">Card 03</span>
              <span className="font-title text-title-md text-light-on-surface">Flex Item C</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">Responsive wrap</span>
            </div>
          </div>

          {/* Active CSS Readout */}
          <div className="bg-dark-surface text-dark-on-surface rounded-md px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
            <code className="font-mono text-mono-sm break-all">{cssReadout}</code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-dark-primary" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy CSS</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
