# Muthukutti Arunachalam | Observability & DevOps Portfolio

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-18-blue?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-f012be?logo=framer&logoColor=white)

A state-of-the-art, interactive developer portfolio demonstrating advanced React engineering, fluid Framer Motion animations, and a world-class minimalist aesthetic.

## Architecture & Features

This project contains the Next.js 14 application powering the primary portfolio web presence. It was engineered to physically represent the intersection between **Observability Engineering** and **DevOps Infrastructure**, moving far beyond a standard static website.

### 1. Dual-Persona "Continuous Identity" Hero
The landing page features a complex, interactive hero section. 
Using heavily optimized React state and dynamic CSS `clipPath` tracking, the design physically splits the screen into two underlying philosophical engineering domains:
*   **Observability (Visiblity & APM):** Represented by tracing lines, telemetry data, and deep application monitoring.
*   **DevOps (Infrastructure & Scale):** Represented by Kubernetes nodes, Docker containers, and resilient automation.
As the user drags their mouse across the container, the boundary dynamically reveals the two different worlds.

### 2. The Career Arch Timeline
An automated vertical timeline component utilizing Framer Motion's `whileInView` API to trigger custom CSS glowing animations as users scroll through the professional journey from graduation to current engineering roles.

### 3. Native Technical Radar
A fully interactive tabbed navigation system utilizing Framer Motion `AnimatePresence`. Rather than relying on static SVGs or raw markdown, the technical arsenal (AWS, OpenTelemetry, Docker, K8s, Go) is dynamically rendered and animated through React state.

### 4. Code-Native Topology Matrix
Located on the Projects page, the architecture of the primary "Polyglot Mart" microservices platform is visualized not as an image, but as a live, SVG-native Topology Map built entirely within React. Services pulse asynchronously, and data traces dynamically flow between Go, Node, Python, and Java containers over the Kafka/RabbitMQ event bus.

## Project Structure

*   `src/app`: The Next.js App Router topology.
    *   `/page.tsx`: The primary entry point featuring the interactive Hero and Introduction.
    *   `/experience/page.tsx`: The Career Arch timeline and Interactive Tech Radar.
    *   `/projects/page.tsx`: The Bento Box project grid and Native Topology visualizations.
*   `src/components`: Reusable layout structures, including the `Sidebar`, persistent `Spotlight` global tracker, and the `Typewriter` effect component.

## Local Deployment Strategy

To run this platform locally in a development environment:

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Execute the Next.js development server:
    ```bash
    npm run dev
    ```
3.  Navigate to `http://localhost:3000` to view the application.

To execute a full production build (automatically optimizing assets and server-side routes):
```bash
npm run build
npm start
```
