import { About } from "./components/About";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { useLanguage } from "./i18n/useLanguage";

export default function App() {
  const { lang } = useLanguage();

  return (
    <div className="relative min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-control focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-surface"
      >
        {lang === "es" ? "Saltar al contenido" : "Skip to content"}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="relative">
        <ErrorBoundary>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
