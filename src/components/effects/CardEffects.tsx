import React from 'react';
import {
    motion,
    useMotionValue,
    useSpring,
    useReducedMotion,
    type HTMLMotionProps,
    type MotionStyle,
} from 'framer-motion';

/**
 * 3D tilt that follows the cursor. Also writes the cursor position to the
 * CSS variables --spot-x / --spot-y so <Spotlight> can follow it.
 */
export function useTilt(max = 8) {
    const reduceMotion = useReducedMotion();
    const rx = useMotionValue(0);
    const ry = useMotionValue(0);
    const springCfg = { stiffness: 250, damping: 22, mass: 0.5 };
    const rotateX = useSpring(rx, springCfg);
    const rotateY = useSpring(ry, springCfg);

    const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        el.style.setProperty('--spot-x', `${x}px`);
        el.style.setProperty('--spot-y', `${y}px`);
        if (reduceMotion) return;
        ry.set((x / r.width - 0.5) * 2 * max);
        rx.set(-(y / r.height - 0.5) * 2 * max);
    };

    const onMouseLeave = () => {
        rx.set(0);
        ry.set(0);
    };

    const style: MotionStyle = { rotateX, rotateY, transformPerspective: 1000 };
    return { style, onMouseMove, onMouseLeave };
}

/** motion.div with the cursor tilt built in (use inside lists where hooks can't be called per item). */
export function TiltCard({
    max = 8,
    style,
    onMouseMove,
    onMouseLeave,
    ...rest
}: HTMLMotionProps<'div'> & { max?: number }) {
    const tilt = useTilt(max);
    return (
        <motion.div
            {...rest}
            style={{ ...tilt.style, ...(style as MotionStyle) }}
            onMouseMove={e => {
                tilt.onMouseMove(e);
                onMouseMove?.(e);
            }}
            onMouseLeave={e => {
                tilt.onMouseLeave();
                onMouseLeave?.(e);
            }}
        />
    );
}

/** Soft light that follows the cursor. Parent needs `group`, `relative` and a tilt/spot handler. */
export function Spotlight({
    color = 'rgba(255, 255, 255, 0.15)',
    size = 450,
    className = '',
}: { color?: string; size?: number; className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${className}`}
            style={{ background: `radial-gradient(${size}px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${color}, transparent 45%)` }}
        />
    );
}

/** A glowing light that travels around the card border on hover. Parent needs `group`, `relative` and a border radius. */
export function BorderBeam({
    from = '#6366f1',
    to = '#ec4899',
    width = 1.5,
    duration = 4,
}: { from?: string; to?: string; width?: number; duration?: number }) {
    const mask = 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)';
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
                padding: width,
                WebkitMask: mask,
                WebkitMaskComposite: 'xor',
                mask,
                maskComposite: 'exclude',
            }}
        >
            <style>{`@keyframes sv-beam-spin { to { transform: rotate(360deg); } }`}</style>
            <div
                className="absolute inset-[-100%] [animation-play-state:paused] group-hover:[animation-play-state:running]"
                style={{
                    // longhands (not the `animation` shorthand) so the play-state classes above still apply
                    animationName: 'sv-beam-spin',
                    animationDuration: `${duration}s`,
                    animationTimingFunction: 'linear',
                    animationIterationCount: 'infinite',
                    background: `conic-gradient(from 0deg, transparent 0%, transparent 62%, ${from} 82%, ${to} 96%, transparent 100%)`,
                }}
            />
        </div>
    );
}
