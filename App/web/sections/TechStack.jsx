'use client';

import MotionWrapper from '../components/MotionWrapper';
import { TECH_ITEMS } from '../data/portfolio';

export default function TechStack() {
    return (
        <section id="techstack" className="section-padding relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <MotionWrapper className="text-center mb-12">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-neon-cyan mb-2">
                        05 · Stack
                    </p>
                    <h2
                        className="font-display font-bold text-white tracking-tight"
                        style={{ fontSize: 'var(--text-step-4)' }}
                    >
                        Tools of the Trade
                    </h2>
                </MotionWrapper>

                {/* Badge Grid */}
                <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
                    {TECH_ITEMS.map((tech, i) => (
                        <MotionWrapper key={tech.name} delay={Math.min(i * 0.02, 0.3)} direction="scale">
                            <div className="glass rounded-xl px-4 py-2.5 flex items-center gap-2.5 border border-white/[0.08] hover:border-neon-cyan/30 transition-colors cursor-default group">
                                <span
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: tech.color }}
                                />
                                <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors whitespace-nowrap">
                                    {tech.name}
                                </span>
                            </div>
                        </MotionWrapper>
                    ))}
                </div>

                {/* Infinite pause-on-hover marquee */}
                <div className="mt-12 overflow-hidden relative marquee-wrap" aria-hidden="true">
                    <div className="absolute inset-y-0 left-0 w-24 bg-linear-to-r from-[#030712] to-transparent z-10 pointer-events-none" />
                    <div className="absolute inset-y-0 right-0 w-24 bg-linear-to-l from-[#030712] to-transparent z-10 pointer-events-none" />
                    <div className="animate-marquee flex gap-8 whitespace-nowrap w-max">
                        {[...TECH_ITEMS, ...TECH_ITEMS].map((tech, i) => (
                            <span
                                key={`${tech.name}-${i}`}
                                className="text-slate-600 font-mono text-xs uppercase tracking-[0.18em]"
                            >
                                {tech.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
