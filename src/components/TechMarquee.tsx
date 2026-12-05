import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { projects } from '../data/projects';

// Unique technologies used across all projects (updates automatically when projects change)
const techs = Array.from(new Set(projects.flatMap(p => p.technologies)));

/** Infinite horizontal strip of technologies, with faded edges. */
export default function TechMarquee() {
    const reduceMotion = useReducedMotion();
    // Render the list twice so the loop is seamless when it slides by -50%
    const items = [...techs, ...techs];

    return (
        <div className="relative py-10 border-b border-gray-100 bg-white/60">
            <p className="text-center text-[11px] font-bold tracking-[0.25em] uppercase text-gray-400 mb-6">
                Technologies we ship with
            </p>
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
                <motion.div
                    className="flex w-max gap-4"
                    animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
                    transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
                >
                    {items.map((tech, i) => (
                        <span
                            key={`${tech}-${i}`}
                            aria-hidden={i >= techs.length ? 'true' : undefined}
                            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-200 bg-white text-sm font-semibold text-gray-700 shadow-sm"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500" />
                            {tech}
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
