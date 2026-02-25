"use client";

import { useEffect, useState } from "react";

export default function Spotlight() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isPointerFine, setIsPointerFine] = useState(false);

    useEffect(() => {
        // Check if the device has a fine pointer (like a mouse)
        const matchMedia = window.matchMedia("(pointer: fine)");
        setIsPointerFine(matchMedia.matches);

        const updatePosition = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        if (matchMedia.matches) {
            window.addEventListener("mousemove", updatePosition);
        }

        return () => {
            window.removeEventListener("mousemove", updatePosition);
        };
    }, []);

    if (!isPointerFine) return null;

    return (
        <div
            className="pointer-events-none fixed inset-0 z-30 transition duration-300"
            style={{
                background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`,
            }}
        />
    );
}
