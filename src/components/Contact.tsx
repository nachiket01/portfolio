"use client";

import React, { useState } from "react";
import { Mail } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"IDLE" | "SENDING" | "SUCCESS">("IDLE");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus("SENDING");
    setTimeout(() => {
      setStatus("SUCCESS");
      setName("");
      setEmail("");
      setMessage("");
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 bg-section-bg border-t border-border-custom">
      <div className="mx-auto max-w-5xl px-4 md:px-8 flex flex-col gap-8">
        
        {/* Section Title */}
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-bold uppercase tracking-wider text-foreground">Contact</h2>
          <div className="h-[1px] flex-1 bg-border-custom" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Info Column */}
          <div className="md:col-span-5 flex flex-col gap-6 text-foreground font-sans">
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-bold text-foreground tracking-tight">Let&apos;s build together</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Whether you need a scalable backend microservice, an AI agent system, or an elegant web interface, feel free to drop a message or reach out on social channels.
              </p>
            </div>

            {/* Social Icons Links */}
            <div className="flex items-center gap-4 mt-2">
              <a 
                href="https://github.com/nachiket01" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 border border-card-border rounded bg-card-bg text-text-muted hover:text-foreground hover:border-accent transition-colors"
                title="GitHub"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a 
                href="https://www.linkedin.com/in/nachiket01" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 border border-card-border rounded bg-card-bg text-text-muted hover:text-foreground hover:border-accent transition-colors"
                title="LinkedIn"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a 
                href="mailto:nachikettekade01@gmail.com" 
                className="p-3 border border-card-border rounded bg-card-bg text-text-muted hover:text-foreground hover:border-accent transition-colors"
                title="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Form Column */}
          <div className="md:col-span-7 bg-card-bg border border-card-border rounded-lg p-6 shadow-lg">
            {status === "SUCCESS" ? (
              <div className="py-8 text-center flex flex-col items-center gap-3 font-sans">
                <span className="h-8 w-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-sm font-bold">✓</span>
                <h4 className="text-base font-bold text-foreground">Message Sent!</h4>
                <p className="text-xs text-text-muted">Thank you. Your submission was received successfully.</p>
                <button 
                  onClick={() => setStatus("IDLE")}
                  className="mt-2 text-xs font-semibold text-accent hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-sans text-xs">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-text-muted font-semibold uppercase tracking-wider text-[10px]">Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="p-3 bg-background border border-card-border rounded-lg text-foreground placeholder-text-muted/40 focus:border-accent outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-text-muted font-semibold uppercase tracking-wider text-[10px]">Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="p-3 bg-background border border-card-border rounded-lg text-foreground placeholder-text-muted/40 focus:border-accent outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-text-muted font-semibold uppercase tracking-wider text-[10px]">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter your message details"
                    className="p-3 bg-background border border-card-border rounded-lg text-foreground placeholder-text-muted/40 focus:border-accent outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "SENDING"}
                  className="w-full mt-2 py-3 rounded-lg bg-accent text-white font-bold hover:bg-accent-hover transition-colors text-sm disabled:opacity-50 cursor-pointer shadow-lg shadow-accent/15"
                >
                  {status === "SENDING" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
