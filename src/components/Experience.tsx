"use client";

type Job = {
  timestamp: string;
  role: string;
  org: string;
  location: string;
  details: string[];
};

const experienceData: Job[] = [
  {
    timestamp: "Nov 2024 - Jul 2026",
    role: "SDE-II",
    org: "vmedulife Software",
    location: "Pune, India (Remote)",
    details: [
      "Worked on 7 ERP modules including Inventory, Accounting, Certificates, Mentoring, Event, ID Card, and Inward-Outward management systems used across educational institutions.",
      "Designed and optimized REST APIs, bulk import workflows, purchase request routing, vendor communication flows, and business workflows to reduce manual operational effort.",
      "Worked extensively with backend services, relational databases, and complex business logic for inventory and accounting workflows, including data validation and access control.",
      "Diagnosed and resolved production issues involving API failures, deployment regressions, data inconsistencies, and application defects to maintain platform stability.",
      "Implemented role-based access control, security validations, and workflow restrictions across enterprise modules handling large operational datasets."
    ]
  },
  {
    timestamp: "Aug 2022 - Nov 2024",
    role: "Jr. Programmer",
    org: "Onesmarter Inc.",
    location: "OH, USA (Remote)",
    details: [
      "Built and deployed full-stack enterprise applications using React, FastAPI, PostgreSQL, and AWS across frontend, backend, database, and deployment layers.",
      "Supply Chain Simulation: Developed a workflow simulation platform covering procurement, manufacturing, and distribution operations with interactive dashboards for KPI monitoring.",
      "Mobility: Developed a Telecom Expense Management (TEM) platform automating ingestion and parsing of carrier invoices from Verizon, AT&T, and T-Mobile.",
      "Built a RAG-based intelligent document chatbot for invoice insights and query resolution using document retrieval and LLM-based response generation.",
      "Filenet (File Locator): Developed a PostgreSQL-backed file indexing and search system for millions of offline files.",
      "Medlife.ai: Built an OpenAI-powered clinical assistant that parsed prescription data, identified potential drug interactions, and generated patient precaution summaries."
    ]
  },
  {
    timestamp: "Apr 2022 - Aug 2022",
    role: "Web Development Intern",
    org: "Labdox",
    location: "Pune, India (Remote)",
    details: [
      "Built an estimate calculator tool to standardize project quotation workflows and reduce manual estimation effort.",
      "Developed responsive landing pages using Kajabi, Wix, and Swipepages with improved mobile responsiveness across devices."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-section-bg border-t border-border-custom">
      <div className="mx-auto max-w-5xl px-4 md:px-8 flex flex-col gap-10">
        
        {/* Experience Header */}
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold uppercase tracking-wider text-foreground">Experience</h2>
          <div className="h-[1px] flex-1 bg-border-custom" />
        </div>

        {/* Timeline Stack */}
        <div className="flex flex-col gap-10 pl-4 border-l border-card-border">
          {experienceData.map((job) => (
            <div key={job.org} className="relative flex flex-col gap-2">
              
              {/* Timeline Bullet */}
              <div className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-foreground tracking-tight">
                    {job.role}
                  </h3>
                  <p className="text-xs font-semibold text-text-muted font-sans">
                    {job.org} — <span className="opacity-80">{job.location}</span>
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-accent">
                  {job.timestamp}
                </span>
              </div>

              <ul className="flex flex-col gap-2 list-disc pl-4 mt-2 text-foreground/80 font-sans text-xs leading-relaxed">
                {job.details.map((detail, idx) => (
                  <li key={idx} className="hover:text-foreground transition-colors">
                    {detail}
                  </li>
                ))}
              </ul>

            </div>
          ))}
        </div>

        {/* Education & Certification Section */}
        <div className="flex items-center gap-4 mt-10">
          <h2 className="text-xl font-bold uppercase tracking-wider text-foreground">Education & Certifications</h2>
          <div className="h-[1px] flex-1 bg-border-custom" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans text-xs">
          {/* Education */}
          <div className="bg-card-bg border border-card-border rounded-lg p-5 flex flex-col gap-3 shadow-lg">
            <h3 className="text-text-muted font-bold uppercase tracking-wider text-[10px] border-b border-border-custom pb-2">Education</h3>
            <div className="flex flex-col gap-3">
              <div className="border-t border-border-custom pt-3">
                <div className="flex justify-between items-start">
                  <span className="text-foreground font-bold">Devsnest Bootcamp</span>
                  <span className="text-accent font-mono font-semibold">Sep 2022 - Jan 2023</span>
                </div>
                <p className="text-text-muted text-[11px] mt-0.5">MERN Stack Bootcamp | Bangalore, India (Remote)</p>
              </div>
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-foreground font-bold">Amravati University</span>
                  <span className="text-accent font-mono font-semibold">Aug 2020 - Jun 2022</span>
                </div>
                <p className="text-text-muted text-[11px] mt-0.5">MCA (Master of Computer Applications) | Maharashtra, India</p>
              </div>
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-foreground font-bold">Amravati University</span>
                  <span className="text-accent font-mono font-semibold">Aug 2017 - May 2020</span>
                </div>
                <p className="text-text-muted text-[11px] mt-0.5">BCA (Bachelor of Computer Applications) | Maharashtra, India</p>
              </div>

            </div>
          </div>

          {/* Certifications */}
          <div className="bg-card-bg border border-card-border rounded-lg p-5 flex flex-col gap-3 shadow-lg">
            <h3 className="text-text-muted font-bold uppercase tracking-wider text-[10px] border-b border-border-custom pb-2">Certifications</h3>
            <div className="flex flex-col gap-3">
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-foreground font-bold">IBM — Agentic AI Professional</span>
                  <span className="text-accent font-mono font-semibold">Expected Sep 2026</span>
                </div>
                <p className="text-text-muted text-[11px] mt-0.5">Advanced training in designing autonomous AI agents, tool bindings, and multi-agent workflows.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
