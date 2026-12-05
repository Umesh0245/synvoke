import React, { useEffect, useRef, useState } from 'react';
import {
    motion,
    useInView,
    useScroll,
    useSpring,
    useTransform,
    useMotionValueEvent,
    useReducedMotion,
    type MotionValue,
} from 'framer-motion';
import { ArrowUpRight, Sparkles, ExternalLink, LayoutGrid, Layers } from 'lucide-react';
import { projects, type Project } from '../data/projects';
import { TiltCard, Spotlight, BorderBeam } from './effects/CardEffects';

/* ------------------------------------------------------------------ */
/* Shared image: fits any aspect ratio without cropping (blurred fill) */
/* ------------------------------------------------------------------ */
// The blurred fill is only rendered for images that aren't already 16:9 (blur is expensive to repaint)
const ProjectImage = ({ project }: { project: Project }) => {
    const [needsFill, setNeedsFill] = useState(false);
    return (
        <>
            {needsFill && (
                <img
                    src={project.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-70"
                />
            )}
            <img
                src={project.image}
                alt={project.title}
                onLoad={e => {
                    const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
                    if (h && Math.abs(w / h - 16 / 9) > 0.05) setNeedsFill(true);
                }}
                className="relative w-full h-full object-contain object-center"
            />
        </>
    );
};

/* ------------------------------------------------------------------ */
/* Grid view card (original layout)                                    */
/* ------------------------------------------------------------------ */
const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.4), ease: "easeOut" }}
            className="group block"
        >
            {/* The Visual Frame */}
            <TiltCard max={7} className="mb-6 rounded-2xl">
            <a href={`/work/${project.id}`} className="block relative w-full aspect-video rounded-2xl overflow-hidden bg-gray-900 isolate border border-gray-200 shadow-sm transition-[box-shadow,translate] duration-500 group-hover:shadow-2xl group-hover:-translate-y-1">
                <div className="absolute inset-0 transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    <ProjectImage project={project} />
                </div>
                <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/10 transition-colors duration-500 z-10" />

                {/* Ultra Minimal Float Button for Overview */}
                <div className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 z-20 shadow-md">
                    <ArrowUpRight className="w-5 h-5 text-gray-900" />
                </div>
                <Spotlight color="rgba(255, 255, 255, 0.18)" size={400} className="z-10" />
                <BorderBeam />
            </a>
            </TiltCard>

            {/* Content & Metadata */}
            <div className="flex flex-col gap-4">
                <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 max-w-[85%]">
                        <h3 className="text-2xl font-display font-medium text-gray-900 mb-2 transition-colors">
                            {project.title}
                        </h3>
                        <p className="text-gray-500 leading-relaxed text-sm lg:text-[15px] line-clamp-2">
                            {project.desc}
                        </p>
                    </div>
                    <div className="shrink-0 px-3 py-1 bg-gray-50 text-gray-600 rounded-lg text-[10px] font-bold tracking-wider uppercase border border-gray-200">
                        {project.category}
                    </div>
                </div>

                {/* Interactive Action Buttons */}
                <div className="flex items-center gap-3 mt-2">
                    <a
                        href={`/work/${project.id}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow active:scale-95"
                    >
                        Overview
                    </a>
                    {project.websiteLink !== "#" ? (
                        <a
                            href={project.websiteLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 hover:border-gray-900 text-gray-700 hover:text-gray-900 rounded-full text-sm font-semibold transition-all active:scale-95"
                        >
                            Visit <ExternalLink className="w-4 h-4" />
                        </a>
                    ) : (
                        <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-50 border border-gray-100 text-gray-400 rounded-full text-sm font-medium cursor-not-allowed">
                            Coming Soon
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

/* ------------------------------------------------------------------ */
/* 3D stack view: cards sit on a rotating drum driven by scroll        */
/* ------------------------------------------------------------------ */
const StackCard = ({ project, index, progress }: { project: Project; index: number; progress: MotionValue<number> }) => {
    // d = distance from the active card:
    //   d = 0  -> active card, flat and centred
    //   d > 0  -> upcoming cards, stacked behind like a deck (only bottom edges peek out)
    //   d < 0  -> past cards, flipped up and away over the top (tilted, faded, blurred)
    const offset = useTransform(progress, p => index - p);

    const y = useTransform(offset, d =>
        d >= 0 ? `${Math.min(d, 3.5) * 8}%` : `${d * 70}%`
    );
    const rotateX = useTransform(offset, d =>
        d >= 0 ? 0 : Math.min(60, -d * 38)
    );
    const scale = useTransform(offset, d =>
        d >= 0 ? 1 - Math.min(d, 3.5) * 0.06 : 1 + d * 0.08
    );
    const opacity = useTransform(offset, d => {
        if (d >= 0) return d <= 3 ? 1 : Math.max(0, 1 - (d - 3) * 2);
        return Math.max(0, 1 + d * 0.7);
    });
    const filter = useTransform(offset, d =>
        d >= 0 ? 'blur(0px)' : `blur(${Math.min(-d, 1.5) * 6}px)`
    );
    const zIndex = useTransform(offset, d =>
        d < 0 ? 101 : 100 - Math.round(d * 10)
    );
    const shade = useTransform(offset, d =>
        d >= 0 ? Math.min(d, 3) * 0.12 : 0
    );
    const captionOpacity = useTransform(offset, d => Math.max(0, 1 - Math.abs(d) * 1.5));
    const pointerEvents = useTransform(offset, d => (Math.abs(d) < 0.5 ? 'auto' : 'none'));
    // Fully faded cards are skipped by the browser entirely
    const visibility = useTransform(opacity, o => (o <= 0.01 ? 'hidden' : 'visible'));

    return (
        <motion.div
            style={{ y, rotateX, scale, opacity, zIndex, pointerEvents, filter, visibility }}
            className="absolute w-[min(880px,88vw)] aspect-video will-change-transform"
        >
            <TiltCard max={4} className="group relative w-full h-full rounded-[1.25rem] md:rounded-[1.75rem] overflow-hidden bg-gray-900 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.45)] ring-1 ring-black/5">
                <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
                    <ProjectImage project={project} />
                </div>
                {/* Darken cards that are away from the centre */}
                <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-gray-950 pointer-events-none" />
                {/* Whole card links to the case study */}
                <a
                    href={`/work/${project.id}`}
                    className="absolute inset-0 z-10"
                    aria-label={`${project.title} – view case study`}
                />
                <Spotlight color="rgba(255, 255, 255, 0.14)" size={600} className="z-[5]" />
            </TiltCard>

            {/* Caption pill */}
            <motion.div
                style={{ opacity: captionOpacity }}
                className="absolute left-3 bottom-3 md:left-6 md:bottom-6 z-20 pointer-events-none flex items-baseline gap-3 bg-white rounded-full px-4 py-2 md:px-6 md:py-3 shadow-lg max-w-[calc(100%-7.5rem)] md:max-w-[calc(100%-10rem)]"
            >
                <span className="font-display font-semibold text-gray-900 text-sm md:text-lg truncate">
                    {project.title}
                </span>
                <span className="hidden sm:inline text-gray-500 text-xs md:text-sm truncate">
                    {project.category}
                </span>
            </motion.div>

            {/* Visit pill */}
            <motion.div
                style={{ opacity: captionOpacity }}
                className="absolute right-3 bottom-3 md:right-6 md:bottom-6 z-20"
            >
                {project.websiteLink !== "#" ? (
                    <a
                        href={project.websiteLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-gray-900/90 hover:bg-indigo-600 text-white rounded-full px-4 py-2 md:px-5 md:py-3 text-xs md:text-sm font-semibold shadow-lg transition-colors"
                    >
                        Visit <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    </a>
                ) : (
                    <span className="inline-flex items-center bg-white/90 text-gray-500 rounded-full px-4 py-2 md:px-5 md:py-3 text-xs md:text-sm font-medium shadow-lg">
                        Coming Soon
                    </span>
                )}
            </motion.div>
        </motion.div>
    );
};

// Stack scroll tuning
const HOLD = 0.45;            // fraction of each card's scroll where it stays still (0 = no pause)
const SCROLL_PER_CARD = 85;   // vh of scrolling per card

const ProjectStack = ({ onShowGrid }: { onShowGrid: () => void }) => {
    const stackRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] });
    // Each card "holds" in place for HOLD of its scroll segment, then eases to the next card.
    const last = projects.length - 1;
    const raw = useTransform(scrollYProgress, v => {
        const t = v * (last + HOLD);           // extra HOLD so the last card also pauses
        const i = Math.floor(t);
        if (i >= last) return last;
        const f = t - i;
        if (f < HOLD) return i;                // pause on current card
        const x = (f - HOLD) / (1 - HOLD);     // 0 → 1 during the transition
        return i + x * x * (3 - 2 * x);        // smoothstep easing
    });
    // Light spring only — Lenis already smooths the scroll, a heavy spring on top would feel laggy
    const progress = useSpring(raw, { stiffness: 320, damping: 40, mass: 0.3 });

    const [active, setActive] = useState(0);
    useMotionValueEvent(progress, 'change', v => {
        const next = Math.min(projects.length - 1, Math.max(0, Math.round(v)));
        setActive(prev => (prev === next ? prev : next));
    });

    // SCROLL_PER_CARD vh of scrolling per card (pause + transition)
    const height = `${(last + HOLD) * SCROLL_PER_CARD + 100}vh`;

    return (
        <div ref={stackRef} className="relative" style={{ height }}>
            <div className="sticky top-0 h-screen flex items-center justify-center pb-[10vh] [perspective:1800px] overflow-hidden">
                {projects.map((project, index) => (
                    <StackCard key={project.id} project={project} index={index} progress={progress} />
                ))}

                {/* Position counter */}
                <div className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 z-[150] flex-col items-center gap-2">
                    {projects.map((p, i) => (
                        <span
                            key={p.id}
                            className={`w-1.5 rounded-full transition-all duration-300 ${i === active ? 'h-6 bg-gray-900' : 'h-1.5 bg-gray-300'}`}
                        />
                    ))}
                    <span className="mt-3 text-[11px] font-mono font-bold text-gray-500 tabular-nums">
                        {String(active + 1).padStart(2, '0')}/{String(projects.length).padStart(2, '0')}
                    </span>
                </div>

                {/* Switch to grid */}
                <button
                    type="button"
                    onClick={onShowGrid}
                    aria-label="Show all projects in a grid"
                    className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-[150] w-14 h-14 rounded-full bg-white shadow-xl ring-1 ring-black/5 flex items-center justify-center text-gray-800 hover:scale-110 hover:text-indigo-600 transition-all duration-300"
                >
                    <LayoutGrid className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export default function Portfolio() {
    const [view, setView] = useState<'stack' | 'grid'>('stack');
    const prefersReducedMotion = useReducedMotion();
    const listRef = useRef<HTMLDivElement>(null);
    const userToggled = useRef(false);

    // Respect reduced-motion users: show the static grid instead of the 3D stack
    useEffect(() => {
        if (prefersReducedMotion) setView('grid');
    }, [prefersReducedMotion]);

    // After switching view, bring the list back into view (the stack is much taller than the grid)
    useEffect(() => {
        if (!userToggled.current) return;
        listRef.current?.scrollIntoView({ block: 'start' });
    }, [view]);

    const switchView = (next: 'stack' | 'grid') => {
        if (next === view) return;
        userToggled.current = true;
        setView(next);
    };

    return (
        <section id="work" className="py-32 bg-white relative border-t border-gray-100 z-20 overflow-clip">
            {/* Extremely subtle aesthetic grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3f4f6_1px,transparent_1px),linear-gradient(to_bottom,#f3f4f6_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

            <div className="container px-4 md:px-6 mx-auto relative z-10">
                {/* Header logic perfectly minimal & aligned */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-8">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
                            <Sparkles className="w-3.5 h-3.5" /> Verified Output
                        </div>
                        <h2 className="text-4xl md:text-6xl font-display font-medium text-gray-900 tracking-tight leading-none mb-4">
                            Premium <span className="text-gray-400 italic">Work.</span>
                        </h2>
                        <p className="text-lg text-gray-500 max-w-lg leading-relaxed">
                            A curated selection of our finest enterprise-scale projects designed for ultimate scalability and visual perfection.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        {view === 'stack' && (
                            <span className="hidden md:inline text-sm font-medium text-gray-400">Scroll to explore</span>
                        )}
                        {/* View toggle */}
                        <div className="inline-flex p-1 rounded-full bg-gray-100 border border-gray-200" role="group" aria-label="Project view">
                            <button
                                type="button"
                                onClick={() => switchView('stack')}
                                aria-pressed={view === 'stack'}
                                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${view === 'stack' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            >
                                <Layers className="w-4 h-4" /> Stack
                            </button>
                            <button
                                type="button"
                                onClick={() => switchView('grid')}
                                aria-pressed={view === 'grid'}
                                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${view === 'grid' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            >
                                <LayoutGrid className="w-4 h-4" /> Grid
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div ref={listRef} className="scroll-mt-24">
                {view === 'stack' ? (
                    <ProjectStack onShowGrid={() => switchView('grid')} />
                ) : (
                    <div className="container px-4 md:px-6 mx-auto relative z-10">
                        {/* Elegant 2 Column Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-16 gap-y-16">
                            {projects.map((project, index) => (
                                <ProjectCard key={project.id} project={project} index={index} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
