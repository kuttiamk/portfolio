"use client";

import PageWrapper from "@/components/PageWrapper";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Shield, Database, Cloud } from "lucide-react";

// Timeline Data from Bold.pro
const TIMELINE = [
    {
        id: "obs",
        role: "Observability Engineer",
        company: "NamLabs Technologies Private Limited",
        period: "01.2021 - Current",
        description: "• Manually tested and validated Atatus agents (APM, RUM, Logs, Infra, Alerts, Synthetic) across multiple platforms including Node.js, Python, Java, PHP, Ruby, and Go.\n• Troubleshot bugs in synthetic workflows by analyzing HTTP requests, alert failures, and payload mismatches.\n• Instrumented applications with OpenTelemetry to ensure accurate trace and span reporting.\n• Verified accuracy and responsiveness of dashboards across APM, Logs, Infrastructure, and Kubernetes modules.\n• Collaborated with developers to resolve UI, API, and backend data mapping issues.\n• Created and tested synthetic monitors (ping, HTTP, browser) for uptime and performance tracking.\n• Validated custom alert rules and third-party integrations including Slack, email, and webhooks.\n• Ensured real-time detection, alert accuracy, and visibility into risky user behaviors.",
        color: "text-observability border-observability",
        bg: "bg-observability"
    },
    {
        id: "qa",
        role: "Quality Assurance Engineer",
        company: "NamLabs Technologies Private Limited",
        period: "01.2021 - 02.2023",
        description: "• Experienced in manual testing to ensure software quality.\n• Skilled in creating test plans, test cases, and executing tests for web and mobile applications.\n• Familiar with bug tracking and test management tools like JIRA.\n• Conduct cross-browser and cross-platform testing to ensure seamless user experience.\n• Excellent skills in identifying, tracking, and resolving defects to improve product quality.\n• Collaborated with development teams and stakeholders to align testing outcomes with business needs.",
        color: "text-purple-400 border-purple-400",
        bg: "bg-purple-400"
    },
    {
        id: "edu",
        role: "B.E. Computer Science",
        company: "Dr.Sivanthi Adithanar College of Engineering",
        period: "08/2015 - 04/2019",
        description: "Graduated with a Bachelor of Engineering in Computer Science, laying the theoretical foundation for advanced distributed systems and software architecture.",
        color: "text-slate-400 border-slate-500",
        bg: "bg-slate-500"
    }
];

// Arsenal / Tech Radar Data
const TECH_CATEGORIES = [
    {
        id: "telemetry",
        name: "Observability",
        icon: <Activity size={18} className="mr-2" />,
        color: "text-observability",
        skills: ["Atatus", "Datadog", "OpenTelemetry", "New Relic", "Prometheus", "Grafana", "ELK Stack", "Sentry", "Dynatrace", "AppDynamics"]
    },
    {
        id: "platform",
        name: "Cloud & IaC",
        icon: <Cloud size={18} className="mr-2" />,
        color: "text-devops",
        skills: ["AWS", "Azure", "DigitalOcean", "Terraform", "CloudFormation", "Docker", "Kubernetes", "Helm"]
    },
    {
        id: "automation",
        name: "CI/CD & Testing",
        icon: <Shield size={18} className="mr-2" />,
        color: "text-purple-400",
        skills: ["GitHub Actions", "GitLab CI", "Bitbucket Pipelines", "Selenium", "Cypress", "Postman", "JUnit", "K6"]
    },
    {
        id: "data",
        name: "Data & Runtime",
        icon: <Database size={18} className="mr-2" />,
        color: "text-yellow-400",
        skills: ["Node.js", "Python", "Go", "Bash", "PostgreSQL", "MySQL", "MongoDB", "ClickHouse", "Redis", "NSQ"]
    }
];

export default function Experience() {
    const [activeTab, setActiveTab] = useState(TECH_CATEGORIES[0].id);

    return (
        <PageWrapper>
            {/* The "Career Arch" Timeline */}
            <section className="mb-24">
                <h2 className="text-xl font-bold tracking-tight text-white mb-8 border-b border-slate-700/50 pb-4">
                    The Career Arch
                </h2>

                <div className="relative border-l border-slate-700/50 pl-6 sm:pl-8 ml-2 sm:ml-4 space-y-12 pb-4">
                    {/* Glowing Scroll Indicator Line */}
                    <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: "100%" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute top-0 bottom-0 left-[-1px] w-[2px] bg-gradient-to-b from-devops via-observability to-transparent z-0"
                        viewport={{ once: true }}
                    />

                    {TIMELINE.map((item) => (
                        <div key={item.id} className="relative z-10 group">
                            {/* Glowing Node */}
                            <div className="absolute -left-[33px] sm:-left-[41px] top-1 mt-1 flex h-4 w-4 items-center justify-center">
                                <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-20 ${item.bg}`}></span>
                                <span className={`relative inline-flex h-2 w-2 rounded-full ${item.bg}`}></span>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                                <h3 className={`text-lg font-semibold tracking-tight ${item.color} group-hover:brightness-125 transition-all`}>
                                    {item.role}
                                </h3>
                                <span className="text-sm font-mono text-slate-500 mt-1 sm:mt-0">
                                    {item.period}
                                </span>
                            </div>

                            <h4 className="text-md font-medium text-slate-300 mb-3">
                                {item.company}
                            </h4>

                            <p className="text-sm text-slate-400 leading-relaxed max-w-2xl bg-slate-800/30 p-4 rounded-xl border border-slate-700/50 backdrop-blur-sm shadow-inner group-hover:border-slate-600/80 transition-colors whitespace-pre-wrap">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* The "Tech Radar" Interactive Tabs */}
            <section className="mb-16">
                <h2 className="text-xl font-bold tracking-tight text-white mb-8 border-b border-slate-700/50 pb-4">
                    Technical Arsenal
                </h2>

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Navigation Tabs */}
                    <div className="md:w-1/3 flex flex-row md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
                        {TECH_CATEGORIES.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setActiveTab(category.id)}
                                className={`flex items-center text-left px-4 py-3 rounded-xl transition-all font-medium text-sm whitespace-nowrap md:whitespace-normal
                                    ${activeTab === category.id
                                        ? `bg-slate-800 border border-slate-600 shadow-md ${category.color}`
                                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                                    }`}
                            >
                                {category.icon}
                                <span>{category.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="md:w-2/3 min-h-[300px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                                className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-700/50 shadow-2xl h-full"
                            >
                                {TECH_CATEGORIES.map((category) => {
                                    if (category.id !== activeTab) return null;
                                    return (
                                        <div key={`content-${category.id}`}>
                                            <h3 className={`text-xl font-bold mb-6 ${category.color} flex items-center`}>
                                                {category.icon}
                                                {category.name} Engine
                                            </h3>
                                            <ul className="flex flex-wrap gap-3">
                                                {category.skills.map(skill => (
                                                    <li key={skill}>
                                                        <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-[#0f172a] border border-slate-700 text-slate-300 shadow-inner hover:border-slate-500 hover:text-white transition-colors cursor-default select-none">
                                                            {skill}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )
                                })}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}
