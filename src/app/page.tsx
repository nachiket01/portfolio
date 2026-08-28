import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col relative w-full overflow-hidden bg-background text-foreground selection:bg-accent selection:text-white">
      {/* Sticky navigation header with theme switcher */}
      <Navbar />

      {/* Sections */}
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Contact />

      {/* Clean footer */}
      <footer className="w-full py-8 border-t border-border-custom bg-background flex items-center justify-center font-sans text-xs text-text-muted">
        <div className="w-[95%] max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-4 px-4 md:px-8">
          <span>© 2026 Nachiket Tekade. All rights reserved.</span>
          <div className="flex items-center gap-2">
            <span>Built with Next.js & Tailwind</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
