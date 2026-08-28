"use client";

import { motion } from "framer-motion";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center bg-background px-4 text-center overflow-hidden">
      {/* Subtle Dot Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(var(--color-border-custom)_1px,transparent_1px)] bg-[size:24px_24px] opacity-25 pointer-events-none" />
      
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-2xl flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-3"
        >
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent">
            Full Stack GenAI Developer
          </span>
          <h1 className="font-sans text-4xl md:text-6xl font-black tracking-tight text-foreground leading-none">
            Nachiket Tekade
          </h1>
          <p className="font-sans text-lg md:text-xl text-text-muted font-medium">
            Building production ERPs, scalable backends, and intelligent GenAI systems using Python, React, and AWS.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex items-center gap-4 mt-2 w-full sm:w-auto justify-center font-semibold"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="flex-1 sm:flex-initial px-6 py-3 rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors text-sm cursor-pointer shadow-lg shadow-accent/15"
          >
            View Work
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="flex-1 sm:flex-initial px-6 py-3 rounded-lg border border-border-custom text-foreground hover:border-accent transition-colors text-sm bg-card-bg cursor-pointer"
          >
            Get In Touch
          </button>
        </motion.div>
      </div>
    </section>
  );
}
