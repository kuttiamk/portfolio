"use client";

import PageWrapper from "@/components/PageWrapper";
import { ArrowUpRight, Activity, Network, Layers, Shield } from "lucide-react";

const OTHER_PROJECTS = [
    {
        title: "Python Microservices ecosystem",
        category: "Python",
        type: "Microservice",
        description: "Comprehensive Python microservices built with Flask, Django, and FastAPI. Integrates databases and messaging services, fully equipped with observability test cases and load testing procedures.",
        tech: ["Flask", "Django", "FastAPI", "Observability"]
    },
    {
        title: "Node.js Backend Architecture",
        category: "Node.js",
        type: "Microservice",
        description: "High-performance Node.js microservices with database integrations, asynchronous messaging, and rigorous observability and load testing coverage.",
        tech: ["Node.js", "Express", "Databases", "Load Testing"]
    },
    {
        title: "Java Spring Boot Services",
        category: "Java",
        type: "Microservice",
        description: "Enterprise-grade Java Spring Boot microservices featuring robust database management, message broker integration, and complete APM observability test suites.",
        tech: ["Spring Boot", "Databases", "Messaging", "APM"]
    },
    {
        title: "Golang High-Concurrency Services",
        category: "Go",
        type: "Microservice",
        description: "Ultra-fast Go microservices engineered for high concurrency, integrated with databases and messaging queues, validated via extensive load tests and tracing.",
        tech: ["Go", "Gin", "Messaging", "Tracing"]
    },
    {
        title: "Ruby on Rails API Platform",
        category: "Ruby",
        type: "Microservice",
        description: "Robust Ruby on Rails API services architected with database optimization, background job processing, and comprehensive observability metrics.",
        tech: ["Ruby on Rails", "ActiveRecord", "Sidekiq", "Metrics"]
    },
    {
        title: "PHP Laravel Micro-Architecture",
        category: "PHP",
        type: "Microservice",
        description: "Streamlined PHP Laravel microservices incorporating database migrations, queue workers, and deep APM instrumentation for performance testing.",
        tech: ["PHP", "Laravel", "Eloquent", "Observability"]
    }
];

export default function Projects() {
    return (
        <PageWrapper>
            <section className="mb-16">
                <h2 className="text-xl font-bold tracking-tight text-white mb-8 border-b border-slate-700/50 pb-4">
                    Featured Architecture
                </h2>

                {/* The "Bento Box" Grid for Polyglot Mart */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">

                    {/* Header Bento Title (Spans full width) */}
                    <div className="md:col-span-3 glass-panel p-8 rounded-2xl border border-slate-700/50 flex flex-col sm:flex-row items-start sm:items-center justify-between group hover:border-devops/50 transition-colors">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-3xl font-bold text-white tracking-tight">Polyglot Mart</h3>
                                <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-observability bg-observability/10 border border-observability/20 rounded-full">Private</span>
                            </div>
                            <p className="text-slate-400 font-medium text-sm sm:text-base">A World-Class Microservices E-Commerce Platform</p>
                        </div>
                        <a href="https://github.com/kuttiamk" target="_blank" rel="noreferrer" className="mt-4 sm:mt-0 flex items-center justify-center px-6 py-3 rounded-full bg-slate-100 text-slate-900 font-bold text-sm hover:bg-white hover:scale-105 transition-all shadow-lg hover:shadow-devops/20 group/btn">
                            Request Access
                            <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1" />
                        </a>
                    </div>

                    {/* Architecture Diagram Bento (Spans 2 columns) */}
                    <div className="md:col-span-2 glass-panel p-6 rounded-2xl border border-slate-700/50 overflow-hidden relative group hover:border-slate-600 transition-colors bg-[#0f172a]/80">
                        <h4 className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">
                            <Network size={14} className="mr-2 text-devops" /> Topology Map
                        </h4>

                        {/* Native React Visualization (Abstracted) */}
                        <div className="relative h-64 w-full flex items-center justify-center">
                            {/* Central Database Bus */}
                            <div className="absolute z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-16 border-2 border-dashed border-blue-500/50 rounded-xl flex items-center justify-center bg-blue-500/10 backdrop-blur shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                                <span className="font-mono text-xs font-bold text-blue-400">PostgreSQL & MongoDB</span>
                            </div>

                            {/* Service Nodes */}
                            <div className="absolute top-4 left-1/4 w-12 h-12 bg-blue-500/20 rounded border border-blue-500 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.2)] animate-pulse"><span className="text-[10px] font-mono text-blue-400">Go</span></div>
                            <div className="absolute top-4 right-1/4 w-12 h-12 bg-green-500/20 rounded border border-green-500 flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.2)]" style={{ animationDelay: '0.5s' }}><span className="text-[10px] font-mono text-green-400">Node</span></div>
                            <div className="absolute bottom-4 left-1/3 w-12 h-12 bg-yellow-500/20 rounded border border-yellow-500 flex items-center justify-center shadow-[0_0_15px_rgba(234,179,8,0.2)]" style={{ animationDelay: '1s' }}><span className="text-[10px] font-mono text-yellow-400">Python</span></div>
                            <div className="absolute bottom-4 right-1/3 w-12 h-12 bg-red-500/20 rounded border border-red-500 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.2)] sm:hidden md:flex"><span className="text-[10px] font-mono text-red-400">Java</span></div>

                            {/* Traces/Connections */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                                <line x1="25%" y1="16" x2="50%" y2="50%" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" />
                                <line x1="75%" y1="16" x2="50%" y2="50%" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" className="animate-[pulse_1s_ease-in-out_infinite]" />
                                <line x1="33%" y1="calc(100% - 16px)" x2="50%" y2="50%" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" />
                                <line x1="66%" y1="calc(100% - 16px)" x2="50%" y2="50%" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" />
                            </svg>

                            {/* Overlay Text */}
                            <div className="absolute top-0 right-0 p-2 opacity-50 font-mono text-[10px] text-observability text-right leading-tight">
                                APM_TRACE_ID: <br />a2f9b8c3<br />
                                STATUS: 200 OK
                            </div>
                        </div>
                    </div>

                    {/* Metrics Bento (1 column) */}
                    <div className="md:col-span-1 flex flex-col gap-6">
                        <div className="glass-panel flex-1 p-6 rounded-2xl border border-slate-700/50 flex flex-col justify-center bg-slate-900/50 hover:border-observability/50 transition-colors">
                            <h4 className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                                <Layers size={14} className="mr-2 text-observability" /> Scale
                            </h4>
                            <div className="flex items-baseline gap-2">
                                <span className="text-5xl font-bold text-white tracking-tighter">9</span>
                                <span className="text-sm font-medium text-slate-400">Microservices</span>
                            </div>
                            <div className="flex items-baseline gap-2 mt-4">
                                <span className="text-4xl font-bold text-devops tracking-tighter">7</span>
                                <span className="text-sm font-medium text-slate-400">Languages</span>
                            </div>
                        </div>

                        <div className="glass-panel flex-1 p-6 rounded-2xl border border-slate-700/50 flex flex-col justify-center bg-slate-900/50 hover:border-purple-400/50 transition-colors">
                            <h4 className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                                <Shield size={14} className="mr-2 text-purple-400" /> Validation
                            </h4>
                            <p className="text-sm text-slate-300 font-medium">Built-in observability, synthetic checks, & load testing.</p>
                        </div>
                    </div>

                    {/* Description Bento (Spans full width) */}
                    <div className="md:col-span-3 glass-panel p-6 sm:p-8 rounded-2xl border border-slate-700/50 hover:border-slate-600 transition-colors bg-slate-800/20">
                        <h4 className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
                            <Activity size={14} className="mr-2 text-observability" /> Engineering Deep Dive
                        </h4>
                        <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                            A complete e-commerce platform demonstrating modern application patterns across multiple services, databases, and programming languages, with integrated APM tools (Atatus, Datadog, Dynatrace, New Relic, etc.). Because it contains proprietary logic, the source code is kept private to protect the intellectual property, but the architecture serves as a proving ground for highly scalable distributed systems.
                        </p>
                    </div>

                </div>

                <h2 className="text-xl font-bold tracking-tight text-white mb-8 border-b border-slate-700/50 pb-4">
                    Other Projects
                </h2>

                {/* Mapped Polyglot Projects */}
                <div className="flex flex-col gap-6 mb-12">
                    {OTHER_PROJECTS.map((project, idx) => (
                        <div key={idx} className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100">
                            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/40 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg backdrop-blur-sm"></div>

                            <div className="z-10 sm:col-span-2 sm:order-2 mt-2">
                                <div className="rounded-xl bg-slate-900 border border-slate-700 p-3 flex flex-col items-center justify-center text-slate-400 group-hover:border-devops/50 transition-colors h-full min-h-[100px] shadow-inner">
                                    <span className="font-mono text-xs font-bold text-devops mb-1">{project.category}</span>
                                    <span className="text-[10px] uppercase tracking-widest text-slate-500">{project.type}</span>
                                </div>
                            </div>

                            <div className="z-10 sm:col-span-6 sm:order-1">
                                <h3>
                                    <div className="inline-flex items-center font-bold text-lg leading-tight text-slate-200 group-hover:text-devops transition-colors">
                                        <span>{project.title}</span>
                                    </div>
                                </h3>
                                <p className="mt-2 text-sm leading-normal text-slate-400">
                                    {project.description}
                                </p>

                                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                                    {project.tech.map((tech) => (
                                        <li key={tech}>
                                            <div className="flex items-center rounded-full bg-[#0f172a] border border-slate-700 px-3 py-1 text-xs font-medium leading-5 text-slate-300 shadow-inner">
                                                {tech}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

            </section>
        </PageWrapper>
    );
}
