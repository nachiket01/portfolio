"use client";

import React from "react";
import { 
  SiPython, 
  SiJavascript, 
  SiPhp, 
  SiReact, 
  SiHtml5, 
  SiCss, 
  SiFastapi, 
  SiDjango, 
  SiPostgresql, 
  SiMysql, 
  SiRedis, 
  SiDocker, 
  SiNginx, 
  SiGithubactions, 
  SiLinux, 
  SiGit,
  SiLangchain
} from "react-icons/si";

import { FaAws } from "react-icons/fa";

import {
  Brain,
  Cpu,
  Wand2,
  Database,
  GitBranch,
  Search,
  Plug
} from "lucide-react";

type SkillCategory = {
  category: string;
  items: string[];
};

const skillsData: SkillCategory[] = [
  {
    category: "Programming & Languages",
    items: ["Python", "JavaScript", "PHP"]
  },
  {
    category: "GenAI & LLM Stacks",
    items: ["LLMs", "RAG Pipeline", "Prompt Engineering", "LangChain", "LlamaIndex", "LangGraph", "ChromaDB", "MCP"]
  },
  {
    category: "Backend Frameworks",
    items: ["FastAPI", "Django REST Framework"]
  },
  {
    category: "Frontend & Clients",
    items: ["React.js", "HTML", "CSS"]
  },
  {
    category: "Databases & Buffers",
    items: ["PostgreSQL", "MySQL", "Redis"]
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (EC2, S3, Lambda)", "Docker", "Nginx", "GitHub Actions", "Linux", "Git"]
  }
];

function SkillIcon({ name }: { name: string }) {
  const normName = name.toLowerCase();

  if (normName.includes("python")) {
    return <SiPython className="w-4 h-4 flex-shrink-0 text-[#3776AB]" />;
  }
  if (normName.includes("javascript")) {
    return <SiJavascript className="w-4 h-4 flex-shrink-0 text-[#F7DF1E] bg-black/10 rounded-sm" />;
  }
  if (normName.includes("php")) {
    return <SiPhp className="w-4 h-4 flex-shrink-0 text-[#777BB4]" />;
  }
  if (normName.includes("react")) {
    return <SiReact className="w-4 h-4 flex-shrink-0 text-[#61DAFB] animate-[spin_15s_linear_infinite]" />;
  }
  if (normName === "html") {
    return <SiHtml5 className="w-4 h-4 flex-shrink-0 text-[#E34F26]" />;
  }
  if (normName === "css") {
    return <SiCss className="w-4 h-4 flex-shrink-0 text-[#1572B6]" />;
  }
  if (normName.includes("fastapi")) {
    return <SiFastapi className="w-4 h-4 flex-shrink-0 text-[#009688]" />;
  }
  if (normName.includes("django")) {
    return <SiDjango className="w-4 h-4 flex-shrink-0 text-[#092E20]" />;
  }
  if (normName.includes("postgres")) {
    return <SiPostgresql className="w-4 h-4 flex-shrink-0 text-[#336791]" />;
  }
  if (normName.includes("mysql")) {
    return <SiMysql className="w-4 h-4 flex-shrink-0 text-[#00758F]" />;
  }
  if (normName.includes("redis")) {
    return <SiRedis className="w-4 h-4 flex-shrink-0 text-[#DC382D]" />;
  }
  if (normName.includes("aws")) {
    return <FaAws className="w-4 h-4 flex-shrink-0 text-[#FF9900]" />;
  }
  if (normName.includes("docker")) {
    return <SiDocker className="w-4 h-4 flex-shrink-0 text-[#2496ED]" />;
  }
  if (normName.includes("nginx")) {
    return <SiNginx className="w-4 h-4 flex-shrink-0 text-[#009639]" />;
  }
  if (normName.includes("github")) {
    return <SiGithubactions className="w-4 h-4 flex-shrink-0 text-[#2088FF]" />;
  }
  if (normName.includes("linux")) {
    return <SiLinux className="w-4 h-4 flex-shrink-0 text-[#FCC624]" />;
  }
  if (normName.includes("git")) {
    return <SiGit className="w-4 h-4 flex-shrink-0 text-[#F05032]" />;
  }
  if (normName.includes("langchain")) {
    return <SiLangchain className="w-4 h-4 flex-shrink-0 text-[#10B981]" />;
  }
  
  // Generic / Custom SVG Fallbacks
  if (normName.includes("llamaindex")) {
    return <Search className="w-4 h-4 flex-shrink-0 text-[#EF4444]" />;
  }
  if (normName.includes("langgraph")) {
    return <GitBranch className="w-4 h-4 flex-shrink-0 text-[#8B5CF6]" />;
  }
  if (normName.includes("chromadb")) {
    return <Database className="w-4 h-4 flex-shrink-0 text-[#3B82F6]" />;
  }
  if (normName.includes("mcp")) {
    return <Plug className="w-4 h-4 flex-shrink-0 text-[#D97706]" />;
  }
  if (normName.includes("llm")) {
    return <Brain className="w-4 h-4 flex-shrink-0 text-[#8B5CF6]" />;
  }
  if (normName.includes("rag")) {
    return <Cpu className="w-4 h-4 flex-shrink-0 text-[#3B82F6]" />;
  }
  if (normName.includes("prompt")) {
    return <Wand2 className="w-4 h-4 flex-shrink-0 text-[#EC4899]" />;
  }

  return <Brain className="w-4 h-4 flex-shrink-0 text-[#8B5CF6]" />;
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-background border-t border-border-custom">
      <div className="mx-auto max-w-5xl px-4 md:px-8 flex flex-col gap-8">
        
        {/* Section Title */}
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold uppercase tracking-wider text-foreground">Skills</h2>
          <div className="h-[1px] flex-1 bg-border-custom" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((group) => (
            <div 
              key={group.category}
              className="bg-card-bg border border-card-border rounded-lg p-5 flex flex-col gap-3 shadow-lg"
            >
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-accent border-b border-border-custom pb-2">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2 mt-1">
                {group.items.map((item) => (
                  <span 
                    key={item}
                    className="text-xs font-sans px-3 py-1.5 rounded border border-card-border bg-background text-foreground/85 font-semibold flex items-center gap-2"
                  >
                    <SkillIcon name={item} />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
