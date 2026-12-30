'use client';

import { motion } from 'framer-motion';
import MotionWrapper from '../components/MotionWrapper';
import TiltCard from '../components/TiltCard';
import { SKILL_CATEGORIES } from '../data/portfolio';

export default function Skills() {
    return (
        <section id="skills" className="section-padding relative overflow-hidden">
            <div className="absolute top-16 left-8 w-[420px] h-[420px] bg-neon-cyan/[0.04] rounded-full blur-[130px] pointer-events-none" />
            <div className="absolute bottom-16 right-8 w-[460px] h-[460px] bg-neon-purple/[0.05] rounded-full blur-[130px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <MotionWrapper className="mb-14">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-neon-cyan mb-2">
                        02 · Toolkit
                    </p>
                    <h2
                        className="font-display font-bold text-white tracking-tight"
                        style={{ fontSize: 'var(--text-step-4)' }}
                    >
                        Skills &amp; Fundamentals
                    </h2>
                    <p className="text-slate-400 mt-3 max-w-2xl">
                        Technologies I&apos;ve actually used inside projects, coursework, and cloud labs — synced with my resume.
                    </p>
                </MotionWrapper>

                {/* Bento Grid (6-column balanced layout) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
                    {SKILL_CATEGORIES.map((cat, idx) => (
                        <MotionWrapper
                            key={cat.id}
                            delay={idx * 0.06}
                            className={
                                idx < 2
                                    ? 'lg:col-span-3'
                                    : idx < 4
                                      ? 'lg:col-span-3'
                                      : 'md:col-span-2 lg:col-span-6'
                            }
                        >
                            <TiltCard glowColor={cat.glow} maxDeg={4.5} className="h-full">
                                <div className="glass gradient-border rounded-2xl p-6 sm:p-7 h-full flex flex-col">
                                    <div className="flex items-start justify-between gap-4 mb-2">
                                        <h3
                                            className={`text-xl font-display font-bold bg-linear-to-r ${cat.accent} bg-clip-text text-transparent`}
                                        >
                                            {cat.category}
                                        </h3>
                                        <span className="font-mono text-[11px] text-slate-500 tabular shrink-0">
                                            {String(cat.skills.length).padStart(2, '0')}
                                        </span>
                                    </div>
                                    <p className="text-slate-400 text-sm mb-5">{cat.summary}</p>
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {cat.skills.map((skill) => (
                                            <motion.span
                                                key={skill}
                                                whileHover={{ y: -2 }}
                                                className="px-3 py-1.5 text-sm rounded-full bg-white/[0.04] border border-white/[0.09] text-slate-200 hover:border-neon-cyan/35 hover:text-white cursor-default transition-colors"
                                            >
                                                {skill}
                                            </motion.span>
                                        ))}
                                    </div>
                                </div>
                            </TiltCard>
                        </MotionWrapper>
                    ))}
                </div>
            </div>
        </section>
    );
}
