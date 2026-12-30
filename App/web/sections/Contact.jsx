'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, AlertCircle, Copy, Check, MapPin } from 'lucide-react';
import MotionWrapper from '../components/MotionWrapper';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { PROFILE } from '../data/portfolio';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '', company: '' });
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const [copied, setCopied] = useState(false);

    const handleChange = (e) => {
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    };

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${PROFILE.email}`;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Honeypot anti-spam check
        if (form.company) return;
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

        setStatus('sending');

        try {
            const res = await fetch(PROFILE.formspreeEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name: form.name.trim(),
                    email: form.email.trim(),
                    message: form.message.trim(),
                }),
            });

            if (res.ok) {
                setStatus('sent');
                setForm({ name: '', email: '', message: '', company: '' });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    const inputClasses =
        'w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-neon-cyan/50 focus:bg-white/[0.05] transition-colors';

    const channels = [
        {
            icon: <Mail size={19} />,
            label: 'Email',
            value: PROFILE.email,
            href: `mailto:${PROFILE.email}`,
        },
        {
            icon: <GitHubIcon size={19} />,
            label: 'GitHub',
            value: `@${PROFILE.githubUsername}`,
            href: PROFILE.githubUrl,
        },
        {
            icon: <LinkedInIcon size={18} />,
            label: 'LinkedIn',
            value: 'ayushman-dixit-a486512b6',
            href: PROFILE.linkedinUrl,
        },
    ];

    return (
        <section id="contact" className="section-padding relative overflow-hidden">
            <div className="absolute top-20 right-10 w-[440px] h-[440px] bg-neon-cyan/[0.04] rounded-full blur-[130px] pointer-events-none" />
            <div className="absolute bottom-12 left-10 w-[460px] h-[460px] bg-neon-purple/[0.05] rounded-full blur-[130px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <MotionWrapper className="mb-12">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-neon-cyan mb-2">
                        07 · Contact
                    </p>
                    <h2
                        className="font-display font-bold text-white tracking-tight"
                        style={{ fontSize: 'var(--text-step-4)' }}
                    >
                        Let&apos;s Talk &amp; Build
                    </h2>
                    <p className="text-slate-400 mt-3 max-w-2xl">
                        Looking for internships, hackathons, or thoughtful technical collaborations. Drop a note — I actually read every message.
                    </p>
                </MotionWrapper>

                <div className="golden-grid-reverse items-start space-y-8 lg:space-y-0">
                    {/* Channels */}
                    <MotionWrapper direction="left">
                        <div className="space-y-4">
                            {channels.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target={item.href.startsWith('http') ? '_blank' : undefined}
                                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    className="flex items-center gap-4 p-4 glass gradient-border rounded-2xl hover-glow group"
                                >
                                    <div className="p-2.5 rounded-xl bg-neon-cyan/10 text-neon-cyan shrink-0">
                                        {item.icon}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-slate-500 text-[11px] font-mono uppercase tracking-wider">
                                            {item.label}
                                        </p>
                                        <p className="text-white font-medium text-sm truncate group-hover:text-neon-cyan transition-colors">
                                            {item.value}
                                        </p>
                                    </div>
                                </a>
                            ))}

                            <div className="flex flex-wrap gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={copyEmail}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-white/10 text-xs font-medium text-slate-300 hover:text-neon-cyan hover:border-neon-cyan/35 transition-colors cursor-pointer"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={14} className="text-emerald-400" />
                                            Copied email
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={14} />
                                            Copy email
                                        </>
                                    )}
                                </button>
                                <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass border border-white/[0.07] text-xs text-slate-400">
                                    <MapPin size={14} className="text-neon-cyan" />
                                    {PROFILE.location}
                                </span>
                            </div>
                        </div>
                    </MotionWrapper>

                    {/* Form */}
                    <MotionWrapper direction="right">
                        <form
                            onSubmit={handleSubmit}
                            className="glass gradient-border rounded-2xl p-6 sm:p-8 space-y-5"
                        >
                            {/* Honeypot field hidden from real users */}
                            <div className="hidden" aria-hidden="true">
                                <label htmlFor="company">Company</label>
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={form.company}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-slate-200 text-xs font-mono uppercase tracking-wider mb-2"
                                    >
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        className={inputClasses}
                                        placeholder="Your name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-slate-200 text-xs font-mono uppercase tracking-wider mb-2"
                                    >
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        className={inputClasses}
                                        placeholder="you@example.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="block text-slate-200 text-xs font-mono uppercase tracking-wider mb-2"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    rows={5}
                                    className={`${inputClasses} resize-none`}
                                    placeholder="Tell me what you're building, or ask anything."
                                    required
                                />
                            </div>

                            {status === 'sent' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-sm"
                                >
                                    <CheckCircle2 size={16} />
                                    Sent — thank you for reaching out. I&apos;ll reply soon.
                                </motion.div>
                            )}

                            {status === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, y: -6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-sm"
                                >
                                    <AlertCircle size={16} />
                                    Delivery failed. Please email me directly at {PROFILE.email}.
                                </motion.div>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="hero-btn-primary w-full gap-2 text-sm cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {status === 'sending' ? (
                                    'Sending...'
                                ) : (
                                    <>
                                        <Send size={15} />
                                        {status === 'error' ? 'Try Sending Again' : 'Send Message'}
                                    </>
                                )}
                            </button>
                        </form>
                    </MotionWrapper>
                </div>
            </div>
        </section>
    );
}
