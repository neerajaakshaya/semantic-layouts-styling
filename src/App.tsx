import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SemanticHtmlSection } from './components/SemanticHtmlSection';
import { FlexboxSection } from './components/FlexboxSection';
import { GridSection } from './components/GridSection';
import { TypographySection } from './components/TypographySection';
import { ResponsiveGallerySection } from './components/ResponsiveGallerySection';
import { ComponentShowcaseSection } from './components/ComponentShowcaseSection';
import { CodeExamplesSection } from './components/CodeExamplesSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <SemanticHtmlSection />
        <FlexboxSection />
        <GridSection />
        <TypographySection />
        <ResponsiveGallerySection />
        <ComponentShowcaseSection />
        <CodeExamplesSection />
      </main>
      <Footer />
    </div>
  );
}
