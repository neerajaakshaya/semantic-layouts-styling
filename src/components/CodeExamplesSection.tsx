import { useState, KeyboardEvent } from 'react';
import { Check, Copy } from 'lucide-react';

type CodeTabId = 'html' | 'flexbox' | 'grid';

const CODE_TABS: { id: CodeTabId; label: string }[] = [
  { id: 'html', label: 'Semantic HTML5' },
  { id: 'flexbox', label: 'Flexbox Cards' },
  { id: 'grid', label: 'CSS Grid Areas' },
];

const CODE_SNIPPETS: Record<CodeTabId, string> = {
  html: `<header class="site-header">
  <a href="/" class="brand">LayoutLab</a>
  <nav aria-label="Primary Navigation">
    <a href="#features">Features</a>
    <a href="#layouts">Layouts</a>
    <a href="#examples">Examples</a>
  </nav>
</header>

<main>
  <section aria-labelledby="hero-title">
    <h1 id="hero-title">Design Better. Structure Smarter.</h1>
    <article>...</article>
    <aside>...</aside>
  </section>
</main>`,
  flexbox: `.card-row {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: stretch;
  gap: 24px;
}

.card-row > article {
  flex: 1 1 280px;
}`,
  grid: `.page-shell {
  display: grid;
  grid-template-columns: 260px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header"
    "aside  main"
    "footer footer";
  gap: 24px;
}`,
};

export function CodeExamplesSection() {
  const [activeTab, setActiveTab] = useState<CodeTabId>('html');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const snippet = CODE_SNIPPETS[activeTab];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(snippet).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % CODE_TABS.length;
      setActiveTab(CODE_TABS[nextIndex].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + CODE_TABS.length) % CODE_TABS.length;
      setActiveTab(CODE_TABS[prevIndex].id);
    }
  };

  return (
    <section id="code-examples" className="bg-light-surface py-section-sm lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-light-secondary tracking-wide">
            Production Snippets
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Code Examples
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Copy clean, maintainable semantic HTML5 and modern CSS patterns directly into your project.
          </p>
        </div>

        <div className="bg-dark-surface text-dark-on-surface rounded-xl border border-dark-outline-variant shadow-lg overflow-hidden">
          {/* Code Tabs & Copy Button */}
          <div className="bg-dark-surface-container-low px-gutter-lg py-gutter-md border-b border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
            <div role="tablist" aria-label="Code snippet selector" className="flex flex-wrap items-center gap-gutter-xs">
              {CODE_TABS.map((tab, index) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`px-gutter-md py-1.5 rounded-sm font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary ${
                      active
                        ? 'bg-dark-primary text-dark-on-primary'
                        : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-sm bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant hover:border-dark-primary font-label text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-dark-primary" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          {/* Code Content */}
          <div className="p-gutter-lg overflow-x-auto">
            <pre className="font-mono text-mono-md leading-relaxed">
              <code>{CODE_SNIPPETS[activeTab]}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
