'use client';

import MotionWrapper from '../components/MotionWrapper';
import { GraduationCap, Languages, MapPin } from 'lucide-react';
import { ABOUT, EDUCATION, JOURNEY_TIMELINE, PROFILE } from '../data/portfolio';

export default function About() {
    return (
        <section id="about" className="section-padding relative overflow-hidden">
            <div className="absolute top-12 right-0 w-[440px] h-[440px] bg-neon-blue/[0.05] rounded-full blur-[130px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[440px] h-[440px] bg-neon-purple/[0.05] rounded-full blur-[130px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <MotionWrapper className="mb-14">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-neon-cyan mb-2">
                        01 · Background
                    </p>
                    <h2
                        className="font-display font-bold text-white tracking-tight"
                        style={{ fontSize: 'var(--text-step-4)' }}
                    >
                        About &amp; How I Work
                    </h2>
                    <p className="text-slate-400 mt-3 max-w-2xl">
                        Less buzzwords, more fundamentals — building steadily from Delhi while studying computer science.
                    </p>
                </MotionWrapper>

                {/* Golden-ratio bio + Education column */}
                <div className="golden-grid items-start mb-14 space-y-6 lg:space-y-0">
                    <MotionWrapper>
                        <div className="glass gradient-border rounded-2xl p-6 sm:p-8 lg:p-10 space-y-5">
                            {ABOUT.paragraphs.map((text, idx) => (
                                <p
                                    key={idx}
                                    className="text-slate-300 text-base sm:text-[17px] leading-[1.72]"
                                >
                                    {text}
                                </p>
                            ))}

                            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-5 text-sm text-slate-400">
                                <span className="inline-flex items-center gap-2">
                                    <MapPin size={15} className="text-neon-cyan" />
                                    {PROFILE.location}
                                </span>
                                <span className="inline-flex items-center gap-2">
                                    <GraduationCap size={15} className="text-neon-cyan" />
                                    {PROFILE.cohort}
                                </span>
                                <span className="inline-flex items-center gap-2">
                                    <Languages size={15} className="text-neon-cyan" />
                                    {PROFILE.spokenLanguages.map((l) => `${l.name} (${l.level})`).join(' · ')}
                                </span>
                            </div>
                        </div>
                    </MotionWrapper>

                    <MotionWrapper delay={0.12}>
                        <div className="glass rounded-2xl p-6 sm:p-7 border border-white/[0.08] space-y-5">
                            <div className="flex items-center justify-between">
                                <h3 className="font-display font-semibold text-white text-lg">
                                    Education
                                </h3>
                                <span className="font-mono text-[11px] text-slate-500">
                                    φ⁻¹ column
                                </span>
                            </div>

                            <div className="space-y-5">
                                {EDUCATION.map((edu) => (
                                    <div
                                        key={edu.degree}
                                        className="relative pl-4 border-l border-white/10"
                                    >
                                        <span
                                            className={`absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full ${
                                                edu.current
                                                    ? 'bg-neon-cyan shadow-[0_0_10px_rgba(0,240,255,0.8)]'
                                                    : 'bg-slate-600'
                                            }`}
                                        />
                                        <p className="font-mono text-[11px] text-neon-cyan tracking-wide">
                                            {edu.period}
                                        </p>
                                        <p className="text-white font-semibold text-sm mt-0.5 leading-snug">
                                            {edu.degree}
                                        </p>
                                        <p className="text-slate-400 text-xs mt-0.5">
                                            {edu.institution}
                                        </p>
                                        <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
                                            {edu.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </MotionWrapper>
                </div>

                {/* Working Principles Grid (2x2) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
                    {ABOUT.principles.map((item, i) => (
                        <MotionWrapper key={item.number} delay={i * 0.06}>
                            <div className="glass rounded-2xl p-5 sm:p-6 h-full hover-glow border border-white/[0.08]">
                                <span className="font-mono text-xs text-neon-cyan/80 tracking-wider">
                                    {item.number}
                                </span>
                                <h3 className="text-white font-display font-semibold text-base mt-2 mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        </MotionWrapper>
                    ))}
                </div>

                {/* Build Journey Timeline */}
                <MotionWrapper delay={0.1}>
                    <div className="glass rounded-2xl p-6 sm:p-8 border border-white/[0.08]">
                        <h3 className="font-display font-semibold text-white text-lg mb-6">
                            Progress Log
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {JOURNEY_TIMELINE.map((step, i) => (
                                <div key={step.period} className="relative">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="h-2 w-2 rounded-full bg-linear-to-r from-neon-cyan to-neon-purple" />
                                        <span className="font-mono text-xs text-neon-cyan">
                                            {step.period}
                                        </span>
                                        {i < JOURNEY_TIMELINE.length - 1 && (
                                            <span className="hidden lg:block flex-1 h-px bg-white/10" />
                                        )}
                                    </div>
                                    <h4 className="text-white font-semibold text-sm mb-1.5">
                                        {step.title}
                                    </h4>
                                    <p className="text-slate-400 text-xs leading-relaxed">
                                        {step.detail}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </MotionWrapper>

                {/* Ethos line */}
                <MotionWrapper delay={0.15} className="mt-14 text-center">
                    <blockquote className="text-lg sm:text-xl text-slate-300 font-display italic max-w-2xl mx-auto">
                        &ldquo;{ABOUT.quote.text}&rdquo;
                    </blockquote>
                    <p className="font-mono text-xs text-neon-cyan mt-2.5">
                        — {ABOUT.quote.attribution}
                    </p>
                </MotionWrapper>
            </div>
        </section>
    );
}
