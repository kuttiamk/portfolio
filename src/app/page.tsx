"use client";

import PageWrapper from "@/components/PageWrapper";
import { useState, useRef } from "react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [splitPercentage, setSplitPercentage] = useState(50);
  const [hoverState, setHoverState] = useState<"devops" | "observability" | "none">("none");

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSplitPercentage(percentage);

    if (percentage > 50) {
      setHoverState("observability");
    } else {
      setHoverState("devops");
    }
  };

  const handleMouseLeave = () => {
    setSplitPercentage(50);
    setHoverState("none");
  };

  return (
    <PageWrapper>
      {/* 1. The Adham Dannaway Dual-Persona Hero */}
      <section id="hero-persona" className="mb-24 w-full">
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="persona-container relative w-full h-[500px] rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl cursor-crosshair select-none"
        >
          {/* Layer 1: OBSERVABILITY (Right Side Concept - Base Layer) */}
          <div className="absolute inset-0 bg-navy-light flex items-center justify-end p-6 sm:p-12 overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 cursor-default pointer-events-none"></div>

            {/* Fake Grafana/Datadog Traces Background */}
            <div className="absolute left-0 top-0 w-full h-full opacity-10 pointer-events-none">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,300 C150,400 300,100 450,250 C600,400 750,150 900,300" stroke="#10b981" strokeWidth="4" fill="none" />
                <path d="M0,400 C200,300 400,500 600,200 C800,-100 1000,400 1200,300" stroke="#10b981" strokeWidth="2" fill="none" />
              </svg>
            </div>

            <div className="relative z-10 w-1/2 text-right pr-2 sm:pr-4 cursor-default pointer-events-none">
              <h3 className="text-2xl sm:text-4xl font-bold text-white mb-2 tracking-tight">Observability</h3>
              <p className="text-observability font-mono text-xs sm:text-sm mb-4">&lt; APM, Tracing, Logs /&gt;</p>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed hidden sm:block">
                I eliminate blind spots. By integrating tools like Atatus, Datadog, and New Relic, I transform chaotic microservices into crystal-clear, actionable telemetry.
              </p>
            </div>
          </div>

          {/* Layer 2: DEVOPS (Left Side Concept - Clipped dynamically by React State) */}
          <div
            className="absolute inset-0 bg-slate-900 flex items-center justify-start p-6 sm:p-12 overflow-hidden z-20 pointer-events-none"
            style={{
              clipPath: `polygon(0 0, ${splitPercentage}% 0, ${splitPercentage}% 100%, 0 100%)`,
              transition: hoverState === "none" ? "clip-path 0.5s ease-out" : "none"
            }}
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>

            {/* Fake K8s/Docker Nodes Background */}
            <div className="absolute right-0 top-0 w-full h-full opacity-10 flex items-center justify-end pr-10 sm:pr-20">
              <span className="text-devops text-9xl sm:text-[20rem] font-bold opacity-20">docker</span>
            </div>

            <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-devops shadow-[0_0_15px_rgba(59,130,246,0.8)]"></div>

            <div className="relative z-10 w-1/2 pl-2 sm:pl-4">
              <h3 className="text-2xl sm:text-4xl font-bold text-white mb-2 tracking-tight">DevOps<br className="sm:hidden" /> Engineering</h3>
              <p className="text-devops font-mono text-xs sm:text-sm mb-4"># CI/CD, K8s, Cloud</p>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed hidden sm:block">
                I build resilient infrastructure. Through automation, Docker, and Kubernetes orchestration, I ensure deployments are flawless and systems are highly available.
              </p>
            </div>
          </div>

          {/* Center Avatar / Photo Placeholder */}
          <div
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 w-32 h-32 sm:w-48 sm:h-48 rounded-full border-4 bg-navy-base flex items-center justify-center overflow-hidden shadow-2xl transition-all duration-300 pointer-events-none
              ${hoverState === 'devops' ? 'border-devops shadow-[0_0_30px_rgba(59,130,246,0.4)]' :
                hoverState === 'observability' ? 'border-observability shadow-[0_0_30px_rgba(16,185,129,0.4)]' :
                  'border-slate-700'}`}
          >
            <img
              src="/profile.jpg"
              alt="Muthukutti Arunachalam"
              className="object-cover w-full h-full transition-all duration-500"
            />
          </div>

          {/* Drag/Hover Indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 font-mono text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest bg-navy-base/80 px-3 py-1 rounded-full border border-slate-700 backdrop-blur pointer-events-none">
            Hover to split identity
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mb-16">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 mb-8 lg:sr-only">About</h2>
        <div className="space-y-4 text-slate-400">
          <p>
            As an engineer who thrives at the intersection of infrastructure operations and deep application telemetry, my goal is to bring <strong className="text-slate-200 font-medium tracking-wide">order to the chaos</strong> of modern software architecture.
          </p>
          <ul className="list-inside list-disc space-y-2 mt-4 ml-2">
            <li><strong className="text-slate-200 font-medium">Observability Engineering:</strong> ensuring end-to-end visibility across all services.</li>
            <li><strong className="text-slate-200 font-medium">DevOps & Cloud:</strong> architecting CI/CD pipelines, automation, and resilient infrastructure.</li>
            <li><strong className="text-slate-200 font-medium">Quality Assurance:</strong> passionate about advanced automation testing and frameworks.</li>
            <li><strong className="text-slate-200 font-medium">Core Mission:</strong> optimizing performance, test coverage, and incident response.</li>
          </ul>
        </div>
      </section>

    </PageWrapper>
  );
}
