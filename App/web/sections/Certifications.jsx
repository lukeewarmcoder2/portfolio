'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Cloud, Trophy, Sparkles } from 'lucide-react';
import MotionWrapper from '../components/MotionWrapper';
import { CERTIFICATIONS, CERT_CATEGORIES } from '../data/portfolio';

function getCategoryIcon(category) {
    if (category === 'Google Cloud') return <Cloud size={17} />;
    if (category === 'Experience & Hackathons') return <Trophy size={17} />;
    return <Sparkles size={17} />;
}

export default function Certifications() {
    const [activeCategory, setActiveCategory] = useState('All');

    const visible =
        activeCategory === 'All'
            ? CERTIFICATIONS
            : CERTIFICATIONS.filter((c) => c.category === activeCategory);

    return (
        <section id="certifications" className="section-padding relative overflow-hidden">
            <div className="absolute top-12 right-12 w-[420px] h-[420px] bg-neon-cyan/[0.04] rounded-full blur-[130px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <MotionWrapper>
                        <p className="font-mono text-xs uppercase tracking-[0.24em] text-neon-cyan mb-2">
                            04 · Proof of Work
                        </p>
                        <h2
                            className="font-display font-bold text-white tracking-tight"
                            style={{ fontSize: 'var(--text-step-4)' }}
                        >
                            Certifications &amp; Hackathons
                        </h2>
                        <p className="text-slate-400 mt-3 max-w-xl">
                            Internships, training, hackathons, and cloud skill badges completed alongside coursework.
                        </p>
                    </MotionWrapper>

                    <MotionWrapper delay={0.08}>
                        <div
                            className="inline-flex flex-wrap gap-1.5 p-1.5 glass rounded-xl border border-white/[0.08]"
                            role="tablist"
                            aria-label="Filter certifications"
                        >
                            {CERT_CATEGORIES.map((category) => {
                                const active = activeCategory === category;
                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        onClick={() => setActiveCategory(category)}
                                        className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                                            active ? 'text-[#03101a]' : 'text-slate-400 hover:text-white'
                                        }`}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="cert-filter-pill"
                                                className="absolute inset-0 rounded-lg bg-linear-to-r from-neon-cyan to-sky-400"
                                                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                            />
                                        )}
                                        <span className="relative z-10">{category}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </MotionWrapper>
                </div>

                <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                    <AnimatePresence mode="popLayout">
                        {visible.map((cert, i) => (
                            <motion.div
                                layout
                                key={`${cert.title}-${cert.date}`}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.25, delay: i * 0.03 }}
                                className={`glass rounded-2xl p-5 hover-glow flex items-start gap-3.5 border ${
                                    cert.highlight
                                        ? 'border-neon-cyan/25 bg-neon-cyan/[0.03]'
                                        : 'border-white/[0.08]'
                                }`}
                            >
                                <div
                                    className={`p-2.5 rounded-xl shrink-0 ${
                                        cert.highlight
                                            ? 'bg-neon-cyan/15 text-neon-cyan'
                                            : 'bg-white/[0.05] text-slate-300'
                                    }`}
                                >
                                    {getCategoryIcon(cert.category)}
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-start justify-between gap-2">
                                        <h3 className="text-white font-semibold text-sm leading-snug">
                                            {cert.title}
                                        </h3>
                                        {cert.highlight && (
                                            <Award
                                                size={14}
                                                className="text-neon-cyan shrink-0 mt-0.5"
                                                aria-label="Highlight credential"
                                            />
                                        )}
                                    </div>
                                    <p className="text-slate-400 text-xs mt-1">{cert.issuer}</p>
                                    <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] font-mono">
                                        <span className="text-neon-cyan/85">{cert.date}</span>
                                        <span className="text-slate-500 truncate">{cert.category}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
