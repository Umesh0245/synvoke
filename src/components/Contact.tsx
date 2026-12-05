import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Clock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

// Web3Forms delivers each submission to the email address the access key was created with.
// Get a free key at https://web3forms.com and put it in .env as PUBLIC_WEB3FORMS_KEY.
const WEB3FORMS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined;
const CONTACT_EMAIL = 'contact@synvoke.tech';

type Status = 'idle' | 'sending' | 'success' | 'error';

const SERVICES = ['Web App', 'Mobile App', 'UI/UX Design', 'AI Solutions', 'Cloud & DevOps', 'E-Commerce', 'Other'];
const MESSAGE_MAX = 2000;

/* Soft filled input style (shared by inputs and textarea) */
const inputCls =
    'w-full rounded-xl bg-gray-100/80 border border-transparent px-4 py-3.5 text-gray-900 placeholder:text-gray-400 ' +
    'hover:bg-gray-100 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 ' +
    'transition-[background-color,border-color,box-shadow] duration-200';

const Label = ({ htmlFor, children, optional }: { htmlFor?: string; children: React.ReactNode; optional?: boolean }) => (
    <label htmlFor={htmlFor} className="flex items-baseline justify-between text-sm font-medium text-gray-700 mb-2">
        <span>{children}</span>
        {optional && <span className="text-xs font-normal text-gray-400">Optional</span>}
    </label>
);

export default function Contact() {
    const [status, setStatus] = useState<Status>('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [services, setServices] = useState<string[]>([]);
    const [messageLength, setMessageLength] = useState(0);
    const [copied, setCopied] = useState(false);
    const reduceMotion = useReducedMotion();

    const toggleService = (s: string) =>
        setServices(prev => (prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]));

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT_EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${CONTACT_EMAIL}`;
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);

        if (data.get('botcheck')) return; // spam bot filled the hidden field

        if (!WEB3FORMS_KEY) {
            setErrorMsg(`The contact form is not configured yet. Please email us at ${CONTACT_EMAIL}.`);
            setStatus('error');
            return;
        }

        setStatus('sending');
        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: WEB3FORMS_KEY,
                    subject: `New project enquiry from ${data.get('name')}`,
                    from_name: 'SynVoke Website',
                    name: data.get('name'),
                    email: data.get('email'), // used as reply-to, so you can reply straight from Gmail
                    company: data.get('company') || '—',
                    interested_in: services.length ? services.join(', ') : '—',
                    message: data.get('message'),
                }),
            });
            const json = await res.json();
            if (!res.ok || !json.success) throw new Error(json.message || 'Request failed');
            form.reset();
            setServices([]);
            setMessageLength(0);
            setStatus('success');
        } catch {
            setErrorMsg(`Something went wrong sending your message. Please try again or email us at ${CONTACT_EMAIL}.`);
            setStatus('error');
        }
    };

    const fadeUp = (delay = 0) => ({
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
    });

    return (
        <section id="contact" className="relative z-20 bg-white border-t border-gray-100 overflow-clip">
            {/* Soft background glows */}
            <motion.div
                aria-hidden="true"
                animate={reduceMotion ? undefined : { x: [0, 40, 0], y: [0, -30, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-indigo-100/60 blur-[120px]"
            />
            <motion.div
                aria-hidden="true"
                animate={reduceMotion ? undefined : { x: [0, -40, 0], y: [0, 30, 0] }}
                transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-pink-100/40 blur-[130px]"
            />

            <div className="container px-4 md:px-6 mx-auto relative">
                <div className="py-24 lg:py-32 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-24">
                    {/* ================= Left: heading + details ================= */}
                    <div className="lg:sticky lg:top-32 self-start">
                        <motion.div {...fadeUp()} className="inline-flex items-center gap-2 mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                            <span className="text-[11px] font-bold tracking-widest uppercase text-gray-500">Accepting new projects</span>
                        </motion.div>

                        <motion.h2 {...fadeUp(0.05)} className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-gray-900 leading-[1.05] mb-6">
                            Let's build{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500">
                                something great.
                            </span>
                        </motion.h2>

                        <motion.p {...fadeUp(0.1)} className="text-lg text-gray-500 leading-relaxed max-w-md mb-12">
                            Share a quick idea of what you have in mind. Scope, timelines and pricing? We'll figure those out together on a free discovery call.
                        </motion.p>

                        <motion.ul {...fadeUp(0.15)} className="space-y-6">
                            <li className="flex items-start gap-4">
                                <span className="w-10 h-10 shrink-0 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                    <Mail className="w-4 h-4" />
                                </span>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-0.5">Email</p>
                                    <div className="flex items-center gap-2">
                                        <a href={`mailto:${CONTACT_EMAIL}`} className="text-gray-900 font-medium hover:text-indigo-600 transition-colors">
                                            {CONTACT_EMAIL}
                                        </a>
                                        <button
                                            type="button"
                                            onClick={copyEmail}
                                            aria-label="Copy email address"
                                            className="p-1 rounded-md text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                                        >
                                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                                        </button>
                                    </div>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <span className="w-10 h-10 shrink-0 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center">
                                    <Phone className="w-4 h-4" />
                                </span>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-0.5">Phone</p>
                                    <a href="tel:+919642469249" className="text-gray-900 font-medium hover:text-indigo-600 transition-colors">
                                        +91 9642469249
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <span className="w-10 h-10 shrink-0 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                    <MapPin className="w-4 h-4" />
                                </span>
                                <div>
                                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-0.5">Office</p>
                                    <p className="text-gray-900 font-medium">Madhapur, Hyderabad, Telangana - 500081</p>
                                </div>
                            </li>
                        </motion.ul>

                        <motion.div {...fadeUp(0.2)} className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap items-center gap-x-8 gap-y-4">
                            <p className="inline-flex items-center gap-2 text-sm text-gray-500">
                                <Clock className="w-4 h-4 text-indigo-500" /> Typical reply within 24 hours
                            </p>
                            <div className="flex gap-5">
                                {['Twitter', 'LinkedIn', 'Instagram', 'Dribbble'].map(label => (
                                    <a
                                        key={label}
                                        href="/coming-soon"
                                        className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors"
                                    >
                                        {label}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* ================= Right: form ================= */}
                    <motion.div {...fadeUp(0.1)}>
                        <AnimatePresence mode="wait">
                            {status === 'success' ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="min-h-[520px] flex flex-col justify-center"
                                    role="status"
                                >
                                    <div className="relative w-16 h-16 mb-8">
                                        <span className="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping" />
                                        <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                                            <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                <motion.path d="M20 6 9 17l-5-5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.2 }} />
                                            </svg>
                                        </div>
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">Message sent!</h3>
                                    <p className="text-lg text-gray-500 max-w-md mb-8">
                                        Thanks for reaching out. We'll get in touch within 24 hours to set up a call and discuss your project in detail.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setStatus('idle')}
                                        className="self-start text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                                    >
                                        Send another message →
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-6"
                                >
                                    {/* Honeypot field: hidden from people, catches spam bots */}
                                    <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <Label htmlFor="name">Name</Label>
                                            <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your full name" className={inputCls} />
                                        </div>
                                        <div>
                                            <Label htmlFor="email">Email</Label>
                                            <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={inputCls} />
                                        </div>
                                    </div>

                                    <div>
                                        <Label htmlFor="company" optional>Company</Label>
                                        <input id="company" name="company" type="text" autoComplete="organization" placeholder="Company or organisation" className={inputCls} />
                                    </div>

                                    <fieldset>
                                        <legend className="w-full flex items-baseline justify-between text-sm font-medium text-gray-700 mb-3">
                                            <span>Interested in</span>
                                            <span className="text-xs font-normal text-gray-400">Optional</span>
                                        </legend>
                                        <div className="flex flex-wrap gap-2">
                                            {SERVICES.map(s => {
                                                const selected = services.includes(s);
                                                return (
                                                    <motion.button
                                                        key={s}
                                                        type="button"
                                                        onClick={() => toggleService(s)}
                                                        aria-pressed={selected}
                                                        whileTap={{ scale: 0.95 }}
                                                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                                                            selected
                                                                ? 'bg-gray-900 text-white'
                                                                : 'bg-gray-100/80 text-gray-600 hover:bg-gray-200/70 hover:text-gray-900'
                                                        }`}
                                                    >
                                                        <AnimatePresence initial={false}>
                                                            {selected && (
                                                                <motion.span
                                                                    initial={{ width: 0, opacity: 0 }}
                                                                    animate={{ width: 'auto', opacity: 1 }}
                                                                    exit={{ width: 0, opacity: 0 }}
                                                                    className="overflow-hidden inline-flex"
                                                                >
                                                                    <Check className="w-3.5 h-3.5" />
                                                                </motion.span>
                                                            )}
                                                        </AnimatePresence>
                                                        {s}
                                                    </motion.button>
                                                );
                                            })}
                                        </div>
                                    </fieldset>

                                    <div>
                                        <Label htmlFor="message">Your idea</Label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            required
                                            rows={5}
                                            maxLength={MESSAGE_MAX}
                                            placeholder="A few lines about what you'd like to build. We'll discuss the details with you."
                                            onChange={e => setMessageLength(e.target.value.length)}
                                            className={`${inputCls} resize-none`}
                                        />
                                        <p className="mt-1.5 text-right text-xs text-gray-400 tabular-nums">{messageLength}/{MESSAGE_MAX}</p>
                                    </div>

                                    <AnimatePresence>
                                        {status === 'error' && (
                                            <motion.p
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                className="flex items-start gap-2 text-sm text-red-600 overflow-hidden"
                                                role="alert"
                                            >
                                                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" /> {errorMsg}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>

                                    <div className="flex flex-col sm:flex-row sm:items-center gap-5 pt-2">
                                        <button
                                            type="submit"
                                            disabled={status === 'sending'}
                                            className="group/btn relative self-start overflow-hidden inline-flex items-center gap-3 rounded-full bg-gray-900 pl-7 pr-2 py-2 text-base font-semibold text-white hover:bg-indigo-600 shadow-lg shadow-gray-900/10 hover:shadow-indigo-600/30 transition-[background-color,box-shadow] duration-300 disabled:opacity-80 disabled:cursor-wait"
                                        >
                                            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                                            <span className="relative">{status === 'sending' ? 'Sending' : "Let's talk"}</span>
                                            <span className="relative w-10 h-10 rounded-full bg-white text-gray-900 flex items-center justify-center">
                                                {status === 'sending' ? (
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                ) : (
                                                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                                                )}
                                            </span>
                                        </button>
                                        <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
                                            Your details stay private. See our{' '}
                                            <a href="/privacy-policy" className="underline underline-offset-2 hover:text-gray-700">Privacy Policy</a>.
                                        </p>
                                    </div>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

<<<<<<< Updated upstream
                <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-gray-500">
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                        <p>&copy; {new Date().getFullYear()} SynVoke. All rights reserved.</p>
                        <span className="hidden sm:inline text-gray-200">·</span>
                        <a href="https://acuitix.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 transition-colors font-semibold text-gray-700">
                            Acuitix – Secure Online Exams
                        </a>
                    </div>
=======
                {/* ================= Footer ================= */}
                <div className="py-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-gray-500">
                    <p>&copy; {new Date().getFullYear()} SynVoke. All rights reserved.</p>
>>>>>>> Stashed changes
                    <div className="flex gap-6">
                        <a href="/acuitix" className="hover:text-indigo-600 transition-colors">Our Products</a>
                        <a href="/privacy-policy" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
                        <a href="/terms-of-service" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
                        <a href="/admin" className="hover:text-indigo-600 transition-colors text-gray-300">Portals</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
