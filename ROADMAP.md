# Project Roadmap: Next-Generation Portfolio

This document outlines the strategic vision and upcoming enhancements for the Next.js hybrid portfolio platform.

## Currently Shipped (v1.0)
✅ Next.js 14 App Router integration
✅ Fully responsive minimalist split-pane layout
✅ Dual-Persona Hero (Observability/DevOps) utilizing React state dynamic `clipPath`
✅ Framer Motion Page Routing Transitions
✅ The "Career Arch" Timeline component
✅ Animated "Tech Radar" category filtering
✅ Code-native Topology Map SVG visualization
✅ Custom Typewriter component

---

## Phase 2: Live Telemetry Integration
*Estimated Complexity: Medium*

The goal is to prove true Observability Engineering expertise by hooking the live portfolio into real production APM platforms data.
*   [ ] **Datadog / New Relic API Hooks**: Replace static infrastructure metrics with live API calls showcasing response times, custom synthetic check statuses, and page loads from an actual Datadog integration hook.
*   [ ] **OpenTelemetry Exporting**: Instrument the Next.js edge functions with OpenTelemetry to track geographic visitor distribution and load times.
*   [ ] **Uptime Status Page Widget**: Integrate an Atatus or Datadog live uptime badge proving 99.99% reliability of the deployed Vercel functions.

## Phase 3: Headless Content Orchestration
*Estimated Complexity: High*

Move away from hardcoded React strings to allow for seamless CI/CD-style content updates without requiring a full redeployment of the web application.
*   [ ] **Sanity.io Integration**: Abstract the "Career Arch" data and "Technical Arsenal" data into a Sanity CMS backend workspace.
*   [ ] **Incremental Static Regeneration (ISR)**: Configure the Next.js 14 fetching logic to regenerate the `/experience` page atomically when content is approved in the CMS.
*   [ ] **Project Markdown Parser**: Build a unified markdown parser using `react-markdown` to allow for full technical blog posts under a new `/blog` App Router path.

## Phase 4: Automation & Quality Assurance (E2E)
*Estimated Complexity: High*

Mirroring the professional "Automated Synthetic Monitoring Suite" project, we will apply rigorous Quality Assurance practices directly to the portfolio source code.
*   [ ] **Playwright Integration**: Implement full browser end-to-end tests validating the Dual-Persona slider, the Sidebar tab navigation, and the Framer Motion route caching.
*   [ ] **Lighthouse CI pipeline**: Integrate automated Lighthouse performance and accessibility profiling into the GitHub Actions deployment workflow to guarantee a continuous 100/100 score.
*   [ ] **Visual Regression Testing**: Deploy Percy or Chromatic to automatically flag CSS regressions when adjusting the Tailwind configuration.
