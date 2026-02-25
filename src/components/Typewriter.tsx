"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const PHRASES = [
    "Making Systems Visible & Reliable",
    "Loving Testing & Tooling Everyday",
    "Zero Blind Spots."
];

export default function Typewriter() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % PHRASES.length);
        }, 4000); // 4 seconds per phrase
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="h-6 flex items-center mb-6">
            <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="font-mono text-xs sm:text-sm text-devops tracking-wide font-medium"
            >
                {PHRASES[index]}
                <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block ml-1 w-2 h-4 bg-devops translate-y-1"
                />
            </motion.p>
        </div>
    );
}
