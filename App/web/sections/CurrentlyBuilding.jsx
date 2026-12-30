'use client';

import MotionWrapper from '../components/MotionWrapper';
import { Wrench } from 'lucide-react';
import { CURRENTLY_BUILDING } from '../data/portfolio';

export default function CurrentlyBuilding() {
    return (
        <section className="section-padding relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <MotionWrapper>
                    <div className="relative rounded-2xl p-[1px] bg-linear-to-r from-neon-cyan/45 via-neon-purple/45 to-neon-pink/35">
                        <div className="glass-strong rounded-2xl p-7 sm:p-10">
                            <div className="golden-grid items-center space-y-8 lg:space-y-0">
                                <div>
                                    <div className="inline-flex items-center gap-2.5 mb-5">
                                        <span className="relative flex h-2.5 w-2.5">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" />
                                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon-cyan" />
                                        </span>
                                        <span className="font-mono text-xs uppercase tracking-[0.22em] text-neon-cyan">
                                            {CURRENTLY_BUILDING.eyebrow}
                                        </span>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-xl bg-neon-cyan/10 border border-neon-cyan/25 shrink-0 hidden sm:flex">
                                            <Wrench size={24} className="text-neon-cyan" />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3">
                                                {CURRENTLY_BUILDING.title}
                                            </h3>
                                            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                                                {CURRENTLY_BUILDING.description}
                                            </p>
                                            <div className="flex flex-wrap gap-2">
                                                {CURRENTLY_BUILDING.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="px-3 py-1 text-xs font-mono rounded-full bg-neon-cyan/[0.08] border border-neon-cyan/25 text-neon-cyan"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Current Focus Tracks */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                                    {CURRENTLY_BUILDING.tracks.map((track) => (
                                        <div
                                            key={track.label}
                                            className="rounded-xl bg-white/[0.03] border border-white/[0.07] px-4 py-3"
                                        >
                                            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                                                {track.label}
                                            </p>
                                            <p className="text-slate-200 text-sm font-medium mt-0.5">
                                                {track.value}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </MotionWrapper>
            </div>
        </section>
    );
}
