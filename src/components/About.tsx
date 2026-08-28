"use client";

export default function About() {
  return (
    <section id="about" className="py-20 border-t border-border-custom bg-section-bg">
      <div className="mx-auto max-w-5xl px-4 md:px-8 flex flex-col gap-8">
        
        {/* Section Title */}
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold uppercase tracking-wider text-foreground">About Me</h2>
          <div className="h-[1px] flex-1 bg-border-custom" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main Description */}
          <div className="md:col-span-2 text-foreground/95 font-sans text-[15px] leading-relaxed flex flex-col gap-4">
            <p>
              I am a Full-stack developer with 4 years of experience building production ERP, inventory, healthcare, and enterprise applications using Python, React, FastAPI, PostgreSQL, and AWS. I have extensive experience in REST API development, database optimization, production debugging, cloud deployment, and end-to-end application engineering.
            </p>
            <p>
              Currently, I specialize in Generative AI with hands-on experience building LLM, RAG, and AI-assisted solutions using modern GenAI frameworks like LangChain, LlamaIndex, LangGraph, and vector databases.
            </p>
          </div>

          {/* Quick Stats Column */}
          <div className="bg-card-bg border border-card-border rounded-lg p-5 flex flex-col gap-4 font-sans text-xs">
            <h3 className="text-foreground font-bold uppercase tracking-wider border-b border-border-custom pb-2">
              Details
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex justify-between">
                <span className="text-text-muted font-semibold">Specialization:</span>
                <span className="text-foreground font-semibold">Full Stack & GenAI</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted font-semibold">Primary Stack:</span>
                <span className="text-foreground font-semibold">Python + React + AWS</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted font-semibold">Experience:</span>
                <span className="text-foreground font-semibold">4 Years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted font-semibold">Location:</span>
                <span className="text-foreground font-semibold">Pune, India</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
