import { useState } from 'react';

interface LandmarkCard {
  tag: string;
  role: string;
  description: string;
  accent: 'primary' | 'secondary';
  spanTwo?: boolean;
  highlightLine: number;
}

const LANDMARKS: LandmarkCard[] = [
  {
    tag: '<header>',
    role: 'Banner',
    description: 'Introduces the page or section with brand identity, headings, and top-level controls.',
    accent: 'primary',
    highlightLine: 2,
  },
  {
    tag: '<nav>',
    role: 'Navigation',
    description: 'Groups major site links and anchor menus so assistive tech can jump directly to them.',
    accent: 'primary',
    highlightLine: 3,
  },
  {
    tag: '<main>',
    role: 'Primary Content',
    description: 'Wraps the dominant, unique content of the document—only one visible main per page.',
    accent: 'primary',
    highlightLine: 6,
  },
  {
    tag: '<section>',
    role: 'Thematic Group',
    description: 'Organizes related content blocks under a clear heading inside the document outline.',
    accent: 'secondary',
    highlightLine: 7,
  },
  {
    tag: '<article>',
    role: 'Self-Contained',
    description: 'Represents an independent card, post, or widget that makes sense on its own.',
    accent: 'secondary',
    highlightLine: 8,
  },
  {
    tag: '<aside>',
    role: 'Complementary',
    description: 'Holds tangentially related sidebars, callouts, or table-of-contents panels.',
    accent: 'secondary',
    highlightLine: 9,
  },
  {
    tag: '<footer>',
    role: 'Contentinfo',
    description: 'Closes the page or section with copyright notices, resource links, and metadata.',
    accent: 'primary',
    spanTwo: true,
    highlightLine: 13,
  },
];

const OUTLINE_LINES = [
  '<body>',
  '  <header>',
  '    <nav aria-label="Primary">...</nav>',
  '  </header>',
  '',
  '  <main>',
  '    <section aria-labelledby="intro">',
  '      <article>...</article>',
  '      <aside>...</aside>',
  '    </section>',
  '  </main>',
  '',
  '  <footer>...</footer>',
  '</body>',
];

export function SemanticHtmlSection() {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const activeCard = LANDMARKS.find((item) => item.tag === activeTag);

  return (
    <section id="semantic-html" className="bg-light-surface py-section-sm lg:py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-light-secondary tracking-wide">
            Document Architecture
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Semantic HTML Structure
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Meaningful HTML5 landmarks replace generic div soup, giving screen readers, keyboard users, and search crawlers a clear map of every page.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Landmark Explanations (7 Cards) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {LANDMARKS.map((landmark) => {
              const isActive = activeTag === landmark.tag;
              return (
                <article
                  key={landmark.tag}
                  onClick={() => setActiveTag((prev) => (prev === landmark.tag ? null : landmark.tag))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveTag((prev) => (prev === landmark.tag ? null : landmark.tag));
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  className={`${
                    landmark.spanTwo ? 'sm:col-span-2' : ''
                  } bg-light-surface-container-lowest border rounded-lg p-gutter-md shadow-sm flex flex-col gap-gutter-xs cursor-pointer text-left transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isActive
                      ? 'border-light-primary ring-2 ring-light-primary/20'
                      : 'border-light-outline-variant hover:border-light-primary/60'
                  }`}
                >
                  <header className="flex items-center justify-between gap-2">
                    <code
                      className={`font-mono text-mono-md font-semibold ${
                        landmark.accent === 'primary' ? 'text-light-primary' : 'text-light-secondary'
                      }`}
                    >
                      {landmark.tag}
                    </code>
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      {landmark.role}
                    </span>
                  </header>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {landmark.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Visual HTML Document Structure & Clean Code */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="bg-dark-surface text-dark-on-surface rounded-lg p-gutter-lg border border-dark-outline-variant shadow-md">
              <div className="flex items-center justify-between pb-gutter-sm mb-gutter-sm border-b border-dark-outline-variant">
                <span className="font-mono text-mono-sm text-dark-primary">
                  index.html — Semantic Outline
                </span>
                <span className="font-label text-label-md text-dark-on-surface-variant">HTML5</span>
              </div>
              <pre className="font-mono text-mono-sm overflow-x-auto leading-relaxed">
                <code>
                  {OUTLINE_LINES.map((line, index) => {
                    const lineNumber = index + 1;
                    const isHighlighted = activeCard?.highlightLine === lineNumber;
                    return (
                      <div
                        key={lineNumber}
                        className={`px-2 -mx-2 rounded-sm transition-colors duration-150 ${
                          isHighlighted ? 'bg-dark-primary/20 text-white' : ''
                        }`}
                      >
                        {line || ' '}
                      </div>
                    );
                  })}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
