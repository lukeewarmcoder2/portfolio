'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import { PROFILE, CERTIFICATIONS, PROJECTS } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import GeometricMotif from '../components/GeometricMotif';

const stagger = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.11, delayChildren: 0.25 },
    },
};

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function Hero() {
    const sectionRef = useRef(null);
    const videoRef = useRef(null);
    const [videoLoaded, setVideoLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    });

    const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

    const handleVideoReady = useCallback(() => {
        setVideoLoaded(true);
    }, []);

    useEffect(() => {
        const v = videoRef.current;
        if (!v) return undefined;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) {
            v.pause();
            return undefined;
        }
        const tryPlay = () => {
            v.play().catch(() => {});
        };
        tryPlay();
        document.addEventListener('touchstart', tryPlay, { once: true });
        return () => document.removeEventListener('touchstart', tryPlay);
    }, []);

    const scrollTo = (e, href) => {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    const stats = [
        { label: 'Shipped & Active Builds', value: `${PROJECTS.length}` },
        { label: 'Certs & Badges', value: `${CERTIFICATIONS.length}` },
        { label: 'Cohort', value: 'B.Tech 2025' },
    ];

    return (
        <section
            ref={sectionRef}
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
        >
            {/* Video Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-linear-to-br from-[#020612] via-[#060d20] to-[#020612]" />
                <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    onLoadedData={handleVideoReady}
                    onCanPlay={handleVideoReady}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                        videoLoaded ? 'opacity-45' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                >
                    <source src="/video.mp4" type="video/mp4" />
                </video>
            </div>

            {/* Layered Depth Overlays */}
            <div className="absolute inset-0 z-[1] bg-linear-to-b from-[#030712]/80 via-[#030712]/65 to-[#030712]" />
            <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_25%,#030712_95%)]" />

            {/* Subtle Coordinate Grid (55px Fibonacci cell size) */}
            <div
                className="absolute inset-0 z-[2] opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,240,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.5) 1px, transparent 1px)',
                    backgroundSize: '55px 55px',
                }}
                aria-hidden="true"
            />

            {/* Ambient Orbs */}
            <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none" aria-hidden="true">
                <div className="absolute top-[12%] left-[6%] w-[460px] h-[460px] rounded-full bg-neon-cyan/[0.06] blur-[130px] animate-glow-pulse" />
                <div
                    className="absolute bottom-[16%] right-[4%] w-[540px] h-[540px] rounded-full bg-neon-purple/[0.06] blur-[140px] animate-glow-pulse"
                    style={{ animationDelay: '1.8s' }}
                />
            </div>

            {/* Golden-ratio split hero layout */}
            <motion.div
                className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
                style={{ y: contentY, opacity: contentOpacity }}
            >
                <div className="golden-grid items-center">
                    <motion.div variants={stagger} initial="hidden" animate="visible">
                        {/* Availability pill */}
                        <motion.div variants={fadeUp} className="mb-6">
                            <span className="inline-flex items-center gap-2.5 px-4 py-2 glass rounded-full text-xs sm:text-sm font-medium text-neon-cyan border border-neon-cyan/25">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan" />
                                </span>
                                {PROFILE.availability}
                            </span>
                        </motion.div>

                        {/* Eyebrow */}
                        <motion.p
                            variants={fadeUp}
                            className="font-mono text-xs sm:text-sm text-slate-400 mb-3 tracking-wide"
                        >
                            {PROFILE.university} · {PROFILE.location}
                        </motion.p>

                        {/* Display Name */}
                        <motion.h1
                            variants={fadeUp}
                            className="font-display font-bold tracking-tight leading-[0.95] mb-6"
                            style={{ fontSize: 'var(--text-hero)' }}
                        >
                            <span className="text-white block">{PROFILE.firstName}</span>
                            <span className="hero-gradient-text block">{PROFILE.lastName}</span>
                        </motion.h1>

                        {/* Grounded Human Tagline */}
                        <motion.p
                            variants={fadeUp}
                            className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-xl leading-relaxed mb-8"
                        >
                            {PROFILE.heroTagline}
                        </motion.p>

                        {/* CTAs */}
                        <motion.div variants={fadeUp} className="flex flex-wrap gap-3.5 items-center mb-10">
                            <motion.a
                                href="#projects"
                                onClick={(e) => scrollTo(e, '#projects')}
                                className="hero-btn-primary group"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <span className="relative z-10 inline-flex items-center gap-2">
                                    Explore Builds
                                    <ArrowRight
                                        size={17}
                                        className="group-hover:translate-x-1 transition-transform"
                                    />
                                </span>
                            </motion.a>

                            <motion.a
                                href={PROFILE.resumePath}
                                download={PROFILE.resumeDownloadName}
                                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[13px] font-semibold text-sm text-white border border-neon-cyan/35 bg-neon-cyan/10 hover:bg-neon-cyan/18 hover:border-neon-cyan/60 transition-colors"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Download size={16} />
                                Resume
                            </motion.a>

                            <motion.a
                                href="#contact"
                                onClick={(e) => scrollTo(e, '#contact')}
                                className="hero-btn-secondary text-sm"
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                Get in Touch
                            </motion.a>
                        </motion.div>

                        {/* Social links + subtle keyhint */}
                        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-5 text-sm">
                            <a
                                href={PROFILE.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-slate-400 hover:text-neon-cyan transition-colors"
                            >
                                <GitHubIcon size={17} />
                                <span className="font-mono">@{PROFILE.githubUsername}</span>
                            </a>
                            <a
                                href={PROFILE.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-slate-400 hover:text-neon-cyan transition-colors"
                            >
                                <LinkedInIcon size={16} />
                                <span>LinkedIn</span>
                            </a>
                            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-500 font-mono text-xs">
                                <Terminal size={13} />
                                Press <kbd className="px-1.5 py-0.5 rounded border border-white/10 bg-white/5 text-slate-300">Ctrl+K</kbd> to navigate
                            </span>
                        </motion.div>
                    </motion.div>

                    {/* Right Column: Harmonic Orbital Diagram + Real Snapshot Stats */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-12 lg:mt-0 flex flex-col items-center"
                    >
                        <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[340px] lg:h-[340px] flex items-center justify-center">
                            <GeometricMotif className="w-full h-full" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="glass gradient-border rounded-2xl px-5 py-4 text-center max-w-[210px]">
                                    <p className="font-mono text-[11px] uppercase tracking-widest text-neon-cyan mb-1">
                                        x(t)=sin(3t+π/2)
                                    </p>
                                    <p className="font-mono text-[11px] text-slate-400 mb-2">
                                        y(t)=φ⁻¹·sin(2t)
                                    </p>
                                    <p className="text-xs text-slate-300">
                                        Lissajous ratio · 3:2
                                    </p>
                                    <p className="font-mono text-[10px] text-rose-300/90 mt-2 pt-2 border-t border-white/10">
                                        3D kernel: Blood → Wasm
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 w-full grid grid-cols-3 gap-2.5">
                            {stats.map((item) => (
                                <div
                                    key={item.label}
                                    className="glass rounded-xl px-3 py-3 text-center border border-white/[0.07]"
                                >
                                    <p className="font-display font-bold text-white text-base sm:text-lg tabular">
                                        {item.value}
                                    </p>
                                    <p className="text-[11px] text-slate-400 leading-tight mt-0.5">
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Minimal Scroll Cue */}
            <motion.a
                href="#about"
                onClick={(e) => scrollTo(e, '#about')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                aria-label="Scroll to About section"
                className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 group"
            >
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.28em] group-hover:text-slate-300 transition-colors">
                    Scroll
                </span>
                <div className="w-5 h-8 rounded-full border border-slate-700/80 flex justify-center pt-1.5 group-hover:border-neon-cyan/40 transition-colors">
                    <motion.div
                        animate={{ y: [0, 10, 0], opacity: [1, 0.25, 1] }}
                        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-1 h-1 rounded-full bg-neon-cyan"
                    />
                </div>
            </motion.a>
        </section>
    );
}
