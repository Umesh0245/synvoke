import React from 'react';
import { motion } from 'framer-motion';
import {
    ArrowUpRight,
    ShieldCheck,
    Users,
    ClipboardList,
    Radio,
    BarChart3,
    Layers,
    GraduationCap,
    Building2,
    Briefcase,
    Sparkles,
    PenLine,
    MonitorCheck,
    LineChart,
} from 'lucide-react';
import { projects } from '../data/projects';
import { TiltCard, Spotlight, BorderBeam } from './effects/CardEffects';

const acuitix = projects.find(p => p.id === 'acuitix')!;
const ACUITIX_URL = acuitix?.websiteLink ?? 'https://acuitix.com/';

const features = [
    { icon: ClipboardList, title: 'Exam creation & management', desc: 'Build, schedule and manage assessments from a dedicated admin console.' },
    { icon: Users, title: 'Separate student & admin portals', desc: 'Purpose-built interfaces for the people taking exams and the people running them.' },
    { icon: ShieldCheck, title: 'Secure, proctored sessions', desc: 'Integrity controls and proctoring keep every assessment fair.' },
    { icon: Radio, title: 'Real-time exam delivery', desc: 'Live exam execution with responses and results synced in real time.' },
    { icon: BarChart3, title: 'Results & performance analytics', desc: 'Scores, grade distribution and skill-level insights in one dashboard.' },
    { icon: Layers, title: 'Built to scale', desc: 'Engineered for large-scale assessment delivery without losing responses.' },
];

const steps = [
    { icon: PenLine, title: 'Create', desc: 'Set up the exam, questions, schedule and rules.' },
    { icon: MonitorCheck, title: 'Conduct', desc: 'Students take the exam securely in their portal.' },
    { icon: LineChart, title: 'Analyse', desc: 'Review results and performance analytics instantly.' },
];

const audiences = [
    { icon: GraduationCap, title: 'Schools & colleges' },
    { icon: Building2, title: 'Training institutes' },
    { icon: Briefcase, title: 'Corporate hiring & training' },
];

const fadeUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
};

export default function ProductShowcase() {
    return (
        <div className="relative overflow-hidden">
            {/* Background glows + grid */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[700px] bg-indigo-100/50 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-pink-100/40 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_60%,transparent_100%)] pointer-events-none" />

            {/* ---------------- Page header ---------------- */}
            <section className="relative pt-36 md:pt-44 pb-12 px-4">
                <div className="container mx-auto max-w-6xl text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-indigo-100 text-indigo-600 text-[11px] font-bold tracking-widest uppercase shadow-sm mb-6"
                    >
                        <Sparkles className="w-3.5 h-3.5" /> Our Products
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-5xl md:text-7xl font-display font-bold tracking-tight text-gray-900 leading-[1.05] mb-6"
                    >
                        Software we build{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-500">and run.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.25 }}
                        className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed"
                    >
                        Beyond client work, we design and operate our own products, starting with Acuitix.
                    </motion.p>
                </div>
            </section>

            {/* ---------------- Acuitix hero ---------------- */}
            <section className="relative px-4 pb-24">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <motion.div {...fadeUp} transition={{ duration: 0.7 }}>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-gray-900 text-white text-[10px] font-bold tracking-widest uppercase mb-6">
                                {acuitix?.category ?? 'EdTech Platform'}
                            </div>
                            <h2 className="text-4xl md:text-6xl font-display font-bold text-gray-900 tracking-tight mb-4">
                                Acuitix
                            </h2>
                            <p className="text-xl md:text-2xl font-display text-gray-700 mb-6">
                                A secure online exam portal.
                            </p>
                            <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-xl">
                                {acuitix?.desc}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href={ACUITIX_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary group gap-2"
                                >
                                    Visit acuitix.com
                                    <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                                </a>
                                <a href="#demo" className="btn btn-secondary">
                                    Request a demo
                                </a>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, rotateY: -20, x: 60 }}
                            whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            style={{ transformPerspective: 1200 }}
                        >
                            <TiltCard max={8} className="group relative rounded-[2rem]">
                                <div className="absolute -inset-3 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-[2.5rem] blur-2xl opacity-25 group-hover:opacity-45 transition-opacity duration-700" />
                                <div className="relative rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl bg-gray-900">
                                    <img
                                        src={acuitix?.image ?? '/images/exam_portal.png'}
                                        alt="Acuitix student assessment dashboard"
                                        className="w-full h-auto block"
                                    />
                                    <Spotlight color="rgba(255,255,255,0.15)" size={500} className="z-10" />
                                </div>
                                <BorderBeam />
                            </TiltCard>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ---------------- Features ---------------- */}
            <section className="relative px-4 py-24 bg-white border-y border-gray-100">
                <div className="container mx-auto max-w-6xl">
                    <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="max-w-2xl mb-14">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight mb-4">
                            Everything you need to run exams online.
                        </h2>
                        <p className="text-lg text-gray-500">From the first question to the final report, in one platform.</p>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {features.map((f, i) => (
                            <motion.div key={f.title} {...fadeUp} transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}>
                                <TiltCard
                                    max={8}
                                    whileHover={{ y: -4 }}
                                    className="group relative h-full p-7 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl transition-[background-color,box-shadow] duration-300 overflow-hidden"
                                >
                                    <BorderBeam />
                                    <Spotlight color="rgba(99,102,241,0.10)" size={300} />
                                    <div className="relative z-10">
                                        <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center mb-5 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white group-hover:rotate-[-8deg] transition-all duration-300 shadow-sm">
                                            <f.icon className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                                        <p className="text-gray-500 leading-relaxed text-[15px]">{f.desc}</p>
                                    </div>
                                </TiltCard>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------------- How it works ---------------- */}
            <section className="relative px-4 py-24 bg-gray-950 overflow-hidden">
                <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />
                <div className="container mx-auto max-w-6xl relative">
                    <motion.h2 {...fadeUp} transition={{ duration: 0.6 }} className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight mb-14 text-center">
                        How Acuitix works
                    </motion.h2>
                    <div className="grid md:grid-cols-3 gap-6 relative">
                        {/* connecting line */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.3 }}
                            className="hidden md:block absolute top-10 left-[16%] right-[16%] h-px bg-gradient-to-r from-indigo-500 via-pink-500 to-emerald-400 origin-left"
                        />
                        {steps.map((s, i) => (
                            <motion.div
                                key={s.title}
                                {...fadeUp}
                                transition={{ duration: 0.6, delay: 0.2 + i * 0.2 }}
                                className="relative text-center"
                            >
                                <div className="relative mx-auto w-20 h-20 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(99,102,241,0.25)]">
                                    <s.icon className="w-8 h-8 text-indigo-300" />
                                    <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 text-white text-xs font-bold flex items-center justify-center">
                                        {i + 1}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
                                <p className="text-gray-400 max-w-xs mx-auto">{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------------- Who it's for + tech ---------------- */}
            <section className="relative px-4 py-24">
                <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-12">
                    <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 tracking-tight mb-8">Built for</h2>
                        <div className="space-y-4">
                            {audiences.map(a => (
                                <div key={a.title} className="flex items-center gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
                                    <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                        <a.icon className="w-5 h-5" />
                                    </div>
                                    <span className="font-semibold text-gray-900">{a.title}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                    <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }}>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 tracking-tight mb-8">Under the hood</h2>
                        <div className="flex flex-wrap gap-3">
                            {(acuitix?.technologies ?? []).map(t => (
                                <span key={t} className="px-5 py-2.5 rounded-full bg-white border border-gray-200 text-sm font-semibold text-gray-700 shadow-sm">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ---------------- CTA ---------------- */}
            <section id="demo" className="relative px-4 pb-28 scroll-mt-24">
                <motion.div
                    {...fadeUp}
                    transition={{ duration: 0.7 }}
                    className="container mx-auto max-w-5xl relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-pink-500 p-10 md:p-16 text-center shadow-2xl shadow-indigo-500/30"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_50%)] pointer-events-none" />
                    <h2 className="relative text-3xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">
                        See Acuitix in action.
                    </h2>
                    <p className="relative text-indigo-100 text-lg max-w-xl mx-auto mb-10">
                        Book a walkthrough for your institution or team, or explore the platform yourself.
                    </p>
                    <div className="relative flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="#contact" className="btn bg-white text-gray-900 hover:bg-gray-100 hover:-translate-y-0.5 shadow-lg">
                            Request a demo
                        </a>
                        <a
                            href={ACUITIX_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn border border-white/40 text-white hover:bg-white/10 gap-2"
                        >
                            Visit acuitix.com <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
