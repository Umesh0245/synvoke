import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin gradient bar fixed to the top of the page that fills as the user scrolls. */
export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 });

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-indigo-600 via-violet-500 to-pink-500 pointer-events-none"
        />
    );
}
