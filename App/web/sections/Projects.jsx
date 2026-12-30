'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import MotionWrapper from '../components/MotionWrapper';
import TiltCard from '../components/TiltCard';
import { GitHubIcon } from '../components/SocialIcons';
import { PROJECTS, PROJECT_CATEGORIES, PROFILE } from '../data/portfolio';

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [selected, setSelected] = useState(null);

    const visibleProjects =
        activeCategory === 'All'
            ? PROJECTS
            : PROJECTS.filter((p) => p.category === activeCategory);

    // Escape key & scroll lock for modal accessibility
    useEffect(() => {
        if (!selected) return undefined;
        document.body.style.overflow = 'hidden';
        const onKey = (e) => {
            if (e.key === 'Escape') setSelected(null);
        };
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [selected]);

    return (
        <section id="projects" className="section-padding relative overflow-hidden">
            <div className="absolute top-0 left-0 w-[460px] h-[460px] bg-neon-blue/[0.04] rounded-full blur-[130px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[460px] h-[460px] bg-neon-purple/[0.05] rounded-full blur-[130px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <MotionWrapper>
                        <p className="font-mono text-xs uppercase tracking-[0.24em] text-neon-cyan mb-2">
                            03 · Selected Work
                        </p>
                        <h2
                            className="font-display font-bold text-white tracking-tight"
                            style={{ fontSize: 'var(--text-step-4)' }}
                        >
                            Projects Built From Scratch
                        </h2>
                        <p className="text-slate-400 mt-3 max-w-xl">
                            Click any card for the engineering story, key features, and links.
                        </p>
                    </MotionWrapper>

                    {/* Filter Tabs */}
                    <MotionWrapper delay={0.1}>
                        <div
                            className="inline-flex flex-wrap gap-1.5 p-1.5 glass rounded-xl border border-white/[0.08]"
                            role="tablist"
                            aria-label="Filter projects by category"
                        >
                            {PROJECT_CATEGORIES.map((category) => {
                                const active = activeCategory === category;
                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        onClick={() => setActiveCategory(category)}
                                        className={`relative px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                                            active ? 'text-[#03101a]' : 'text-slate-400 hover:text-white'
                                        }`}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="project-filter-pill"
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

                {/* Responsive Grid (3 cols on lg for balanced 6-card layout) */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                    <AnimatePresence mode="popLayout">
                        {visibleProjects.map((project, idx) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.32, delay: idx * 0.04 }}
                                className="h-full"
                            >
                                <TiltCard glowColor={project.glow} maxDeg={5.5} className="h-full">
                                    <button
                                        type="button"
                                        onClick={() => setSelected(project)}
                                        className="w-full text-left glass gradient-border rounded-2xl p-6 h-full flex flex-col cursor-pointer group hover:border-neon-cyan/25 transition-colors"
                                    >
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                                                {project.category}
                                            </span>
                                            <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-full border border-neon-cyan/20 bg-neon-cyan/[0.06] text-neon-cyan">
                                                {project.status}
                                            </span>
                                        </div>

                                        <h3
                                            className={`text-lg sm:text-xl font-display font-bold mb-2.5 bg-linear-to-r ${project.accent} bg-clip-text text-transparent`}
                                        >
                                            {project.title}
                                        </h3>

                                        <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-grow">
                                            {project.summary}
                                        </p>

                                        <div className="flex flex-wrap gap-1.5 mb-5">
                                            {project.techStack.slice(0, 4).map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-2.5 py-1 text-[11px] rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                            {project.techStack.length > 4 && (
                                                <span className="px-2 py-1 text-[11px] font-mono text-slate-500">
                                                    +{project.techStack.length - 4}
                                                </span>
                                            )}
                                        </div>

                                        <div className="pt-3.5 border-t border-white/[0.07] w-full flex items-center justify-between text-xs">
                                            <span className="font-mono text-slate-500">
                                                {project.period}
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-slate-300 group-hover:text-neon-cyan transition-colors font-medium">
                                                Details
                                                <ArrowUpRight
                                                    size={14}
                                                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                                                />
                                            </span>
                                        </div>
                                    </button>
                                </TiltCard>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* GitHub CTA */}
                <MotionWrapper delay={0.18} className="mt-14 text-center">
                    <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl glass border border-white/10 hover:border-neon-cyan/40 text-sm font-semibold text-white hover:text-neon-cyan transition-colors"
                    >
                        <GitHubIcon size={17} />
                        Browse all repositories on GitHub
                        <ExternalLink size={14} />
                    </a>
                </MotionWrapper>
            </div>

            {/* Accessible Detail Modal */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        className="fixed inset-0 z-[110] flex items-center justify-center p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-modal-title"
                    >
                        <motion.div
                            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
                            onClick={() => setSelected(null)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />

                        <motion.div
                            className="relative glass-strong rounded-2xl p-6 sm:p-8 max-w-xl w-full max-h-[86vh] overflow-y-auto border border-white/15 shadow-2xl"
                            initial={{ scale: 0.94, opacity: 0, y: 18 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.94, opacity: 0, y: 18 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        >
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <div>
                                    <p className="font-mono text-xs text-neon-cyan mb-1">
                                        {selected.category} · {selected.period} · {selected.status}
                                    </p>
                                    <h3
                                        id="project-modal-title"
                                        className={`text-2xl font-display font-bold bg-linear-to-r ${selected.accent} bg-clip-text text-transparent`}
                                    >
                                        {selected.title}
                                    </h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelected(null)}
                                    aria-label="Close project details"
                                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                                >
                                    <X size={19} />
                                </button>
                            </div>

                            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                                {selected.summary}
                            </p>

                            <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-4 mb-6">
                                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-1.5">
                                    Why I Built It
                                </p>
                                <p className="text-slate-300 text-sm leading-relaxed">
                                    {selected.story}
                                </p>
                            </div>

                            <h4 className="text-white font-semibold text-sm mb-3">
                                Key Engineering Details
                            </h4>
                            <ul className="space-y-2.5 mb-6">
                                {selected.features.map((feature, i) => (
                                    <motion.li
                                        key={feature}
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.04 }}
                                        className="flex items-start gap-2.5 text-slate-300 text-sm"
                                    >
                                        <CheckCircle2
                                            size={16}
                                            className="text-neon-cyan shrink-0 mt-0.5"
                                        />
                                        <span>{feature}</span>
                                    </motion.li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {selected.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1 text-xs rounded-full bg-white/[0.05] border border-white/10 text-slate-200"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                                {selected.githubUrl && (
                                    <a
                                        href={selected.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass border border-white/15 text-sm font-medium text-white hover:text-neon-cyan hover:border-neon-cyan/40 transition-colors"
                                    >
                                        <GitHubIcon size={15} />
                                        Source / Profile
                                    </a>
                                )}
                                {selected.liveUrl && (
                                    <a
                                        href={selected.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-neon-cyan to-sky-400 text-sm font-semibold text-[#03101a] hover:brightness-105 transition-all"
                                    >
                                        <ExternalLink size={15} />
                                        Live Site
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
