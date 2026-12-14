export function TypographySection() {
  return (
    <section id="typography" className="bg-light-surface-container-lowest py-section-sm lg:py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-light-primary tracking-wide">
            Type Scale &amp; Readability
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Typography Showcase
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Red Hat Text anchors geometric headings, Instrument Sans keeps body copy effortless to scan, and Source Code Pro renders crisp code examples.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Heading Hierarchy Specimen */}
          <div className="lg:col-span-7 bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-light-outline-variant">
              <span className="font-mono text-mono-sm text-light-secondary">
                H1 · Red Hat Text · 56px / 700 · -1px
              </span>
              <p className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
                Display Heading
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-light-outline-variant">
              <span className="font-mono text-mono-sm text-light-secondary">
                H2 · Red Hat Text · 32px / 700 · -0.5px
              </span>
              <p className="font-headline text-headline-lg text-light-on-surface">
                Section Headline
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs pb-gutter-md border-b border-light-outline-variant">
              <span className="font-mono text-mono-sm text-light-secondary">
                H3 · Red Hat Text · 24px / 600 · -0.25px
              </span>
              <p className="font-headline text-headline-md text-light-on-surface">
                Subsection Title
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-light-secondary">
                Body · Instrument Sans · 18px / 400 · 1.55 line-height
              </span>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                Well-proportioned line lengths (55–70 characters) and generous line heights reduce eye fatigue and establish instant visual rhythm.
              </p>
            </div>
          </div>

          {/* Font Pairing & Readability Card */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
              <h3 className="font-headline text-title-lg text-light-on-surface">Font Pairing System</h3>
              <div className="flex flex-col gap-gutter-sm">
                <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
                  <div>
                    <p className="font-headline text-title-md text-light-on-surface">Red Hat Text</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Headings &amp; Display</p>
                  </div>
                  <span className="font-headline text-headline-md text-light-primary">Aa</span>
                </div>

                <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
                  <div>
                    <p className="font-body text-title-md text-light-on-surface">Instrument Sans</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">Body &amp; UI Controls</p>
                  </div>
                  <span className="font-body text-headline-md text-light-secondary">Aa</span>
                </div>

                <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between">
                  <div>
                    <p className="font-mono text-title-md text-light-on-surface">Source Code Pro</p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">HTML &amp; CSS Snippets</p>
                  </div>
                  <span className="font-mono text-headline-md text-light-primary">&lt;/&gt;</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
