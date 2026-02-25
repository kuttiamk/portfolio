"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import Typewriter from "./Typewriter";

const NAV_ITEMS = [
    { name: "Persona", path: "/" },
    { name: "Arsenal", path: "/experience" },
    { name: "Projects", path: "/projects" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/3 lg:flex-col lg:justify-between lg:py-24 z-40">
            <div>
                <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl flex items-center gap-3">
                    <Link href="/">Hi, I&apos;m Muthukutti</Link>
                </h1>
                <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl leading-snug">
                    Observability, Testing, QA & DevOps
                </h2>
                <p className="mt-4 max-w-xs leading-normal text-slate-400 mb-6">
                    Focused on quality, visibility, and efficiency.
                </p>

                {/* Native Framer Motion Typing Effect */}
                <Typewriter />

                {/* Navigation */}
                <nav className="nav hidden lg:block mt-16" aria-label="In-page jump links">
                    <ul className="w-max">
                        {NAV_ITEMS.map((item) => {
                            const isActive = pathname === item.path;
                            return (
                                <li key={item.path}>
                                    <Link href={item.path} className="group flex items-center py-3">
                                        <span
                                            className={`mr-4 h-px transition-all duration-300 ${isActive
                                                ? "w-16 bg-slate-200"
                                                : "w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200"
                                                }`}
                                        ></span>
                                        <span
                                            className={`text-xs font-bold uppercase tracking-widest transition-colors ${isActive
                                                ? "text-slate-200"
                                                : "text-slate-500 group-hover:text-slate-200"
                                                }`}
                                        >
                                            {item.name}
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </div>

            {/* Social Links */}
            <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Social media">
                <li>
                    <a
                        className="block text-slate-500 hover:text-slate-200 transition-colors"
                        href="https://github.com/kuttiamk"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                    >
                        <Github size={24} />
                    </a>
                </li>
                <li>
                    <a
                        className="block text-slate-500 hover:text-slate-200 transition-colors"
                        href="https://www.linkedin.com/in/a-m-kutti/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                    >
                        <Linkedin size={24} />
                    </a>
                </li>
                <li>
                    <a
                        className="block text-slate-500 hover:text-slate-200 transition-colors"
                        href="https://www.instagram.com/kutti_amk/"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Instagram"
                    >
                        {/* Using an SVG for Instagram since Lucide Instagram icon is named 'Instagram' */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                    </a>
                </li>
                <li>
                    <a
                        className="block text-slate-500 hover:text-slate-200 transition-colors"
                        href="mailto:muthukuttiamk@gmail.com"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Email"
                    >
                        <Mail size={24} />
                    </a>
                </li>
            </ul>
        </header>
    );
}
