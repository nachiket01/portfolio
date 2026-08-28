"use client";

import { ExternalLink } from "lucide-react";

type Project = {
  name: string;
  problem: string;
  architecture: string[];
  technologies: string[];
  role: string;
  challenge: string;
  liveUrl?: string;
  githubUrl?: string;
  status: string;
};

const projectsData: Project[] = [
  {
    name: "MultiCare.in — Hospital ERP",
    problem: "A comprehensive healthcare SaaS platform managing clinical and administrative operations, including OPD/IPD, HR, billing, and pharmacy inventories.",
    architecture: ["React Client", "Django REST APIs", "PostgreSQL Storage", "AWS Hosting", "Nginx Proxy"],
    technologies: ["Django REST Framework", "React.js", "PostgreSQL", "AWS", "Nginx", "JWT", "AI Assistant"],
    role: "Lead Full-Stack Developer",
    challenge: "Independently architected the relational database schemas for complex medical record timelines, secured client sessions with JWT, and configured production pipelines over AWS with SSL.",
    liveUrl: "https://multicare.in",
    githubUrl: "https://github.com/nachiket01/multicare-erp",
    status: "PRODUCTION"
  },
  {
    name: "Telecom Expense Platform (TEM)",
    problem: "An enterprise platform built at Onesmarter Inc. that automates parsing, ingestion, and validation of carrier invoices from Verizon, AT&T, and T-Mobile.",
    architecture: ["React Client", "FastAPI Server", "PostgreSQL Storage", "AWS Lambda", "OpenAI / ChromaDB RAG"],
    technologies: ["FastAPI", "React", "PostgreSQL", "AWS S3", "AWS Lambda", "LangChain", "ChromaDB"],
    role: "Full-Stack Programmer",
    challenge: "Engineered automated parsers for multi-format invoice files and built a RAG-based intelligent document chatbot allowing administrators to resolve invoice billing discrepancies in real time.",
    liveUrl: "https://mobility.onesmarter.dev",
    status: "DEPLOYED"
  },
  {
    name: "Medlife.ai Clinical Assistant",
    problem: "An OpenAI-powered clinical assistant that parses patient prescription data to identify potential drug-to-drug interactions and generate patient precaution logs.",
    architecture: ["React Frontend", "FastAPI Gateway", "PostgreSQL", "OpenAI Assistant API"],
    technologies: ["FastAPI", "React.js", "PostgreSQL", "OpenAI API", "Docker", "AWS"],
    role: "Full-Stack Programmer",
    challenge: "Successfully integrated structured output parsing from LLM models, guaranteeing interaction checklists match verified clinical datasets for pharmacist reviews.",
    liveUrl: "https://medlife.ai",
    status: "ACTIVE"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-background border-t border-border-custom">
      <div className="mx-auto max-w-5xl px-4 md:px-8 flex flex-col gap-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold uppercase tracking-wider text-foreground">Projects</h2>
          <div className="h-[1px] flex-1 bg-border-custom" />
        </div>

        {/* Project Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <div 
              key={project.name}
              className="bg-card-bg border border-card-border rounded-lg p-5 flex flex-col justify-between hover:border-accent transition-colors shadow-lg"
            >
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="text-sm font-bold text-foreground tracking-tight leading-snug">
                    {project.name}
                  </h3>
                  <span className="text-[9px] px-1.5 py-0.5 rounded font-mono font-bold uppercase bg-background text-text-muted border border-card-border flex-shrink-0">
                    {project.status}
                  </span>
                </div>
                
                <p className="text-[11px] font-sans text-text-muted leading-relaxed">
                  {project.problem}
                </p>

                {/* Challenge description */}
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-mono font-bold text-accent uppercase">Challenge:</span>
                  <p className="text-[11px] font-sans text-foreground/90 leading-relaxed border-l border-border-custom pl-2">
                    {project.challenge}
                  </p>
                </div>

                {/* Architecture Pipeline */}
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-mono font-bold text-text-muted uppercase">Architecture:</span>
                  <div className="flex flex-wrap items-center gap-1 text-[9px] text-text-muted font-mono bg-background/50 p-2 rounded border border-card-border">
                    {project.architecture.map((node, index) => (
                      <span key={node} className="flex items-center gap-1">
                        <span>{node}</span>
                        {index < project.architecture.length - 1 && <span className="text-accent">➔</span>}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="text-[9px] font-sans px-2 py-0.5 rounded-full border border-card-border bg-background text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex items-center gap-4 mt-6 pt-4 border-t border-border-custom text-xs font-semibold">
                {project.liveUrl && (
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-accent hover:underline"
                  >
                    <span>Launch</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-text-muted hover:text-foreground"
                  >
                    <span>Source</span>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
