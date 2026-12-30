'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, Search } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export default function Navbar({ onOpenPalette }) {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 34);

            // Handle bottom-of-page case where Contact may not reach top <= 150px
            const nearBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 89;
            if (nearBottom) {
                setActiveSection(NAV_LINKS[NAV_LINKS.length - 1].section);
                return;
            }

            for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
                const sectionId = NAV_LINKS[i].section;
                const el = document.getElementById(sectionId);
                if (el && el.getBoundingClientRect().top <= 160) {
                    setActiveSection(sectionId);
                    break;
                }
            }
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleClick = (e, href) => {
        e.preventDefault();
        setIsOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'glass-strong shadow-[0_8px_32px_-12px_rgba(0,0,0,0.65)]'
                    : 'bg-transparent border-b border-transparent'
            }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
                <div className="flex items-center justify-between h-16 sm:h-[72px]">
                    {/* Wordmark */}
                    <a
                        href="#home"
                        onClick={(e) => handleClick(e, '#home')}
                        className="flex items-center gap-2.5 group"
                    >
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan font-mono text-xs font-semibold group-hover:border-neon-cyan/60 transition-colors">
                            φ
                        </span>
                        <span className="text-lg sm:text-xl font-display font-bold tracking-tight text-white group-hover:text-gradient transition-all">
                            {PROFILE.handle}
                        </span>
                    </a>

                    {/* Desktop Links */}
                    <div className="hidden lg:flex items-center gap-1">
                        {NAV_LINKS.map((link) => {
                            const active = activeSection === link.section;
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleClick(e, link.href)}
                                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-lg ${
                                        active ? 'text-neon-cyan' : 'text-slate-400 hover:text-white'
                                    }`}
                                >
                                    {link.name}
                                    {active && (
                                        <motion.span
                                            layoutId="nav-active-pill"
                                            className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-linear-to-r from-neon-cyan to-neon-purple"
                                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                        />
                                    )}
                                </a>
                            );
                        })}

                        {/* Command Palette Trigger */}
                        <button
                            type="button"
                            onClick={onOpenPalette}
                            aria-label="Open command palette"
                            className="ml-2 flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-xs text-slate-400 hover:text-white hover:border-neon-cyan/30 transition-colors cursor-pointer"
                        >
                            <Search size={13} />
                            <span className="font-mono text-[11px] text-slate-500">⌘K</span>
                        </button>

                        {/* Resume */}
                        <a
                            href={PROFILE.resumePath}
                            download={PROFILE.resumeDownloadName}
                            className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-linear-to-r from-neon-cyan to-sky-400 text-[#03101a] text-sm font-semibold hover:brightness-105 transition-all"
                        >
                            <Download size={14} />
                            Resume
                        </a>
                    </div>

                    {/* Mobile Controls */}
                    <div className="lg:hidden flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onOpenPalette}
                            aria-label="Open quick jump menu"
                            className="p-2 rounded-lg glass text-slate-300 hover:text-neon-cyan transition-colors"
                        >
                            <Search size={18} />
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsOpen((v) => !v)}
                            className="p-2 rounded-lg text-slate-300 hover:text-neon-cyan transition-colors"
                            aria-label="Toggle navigation menu"
                            aria-expanded={isOpen}
                        >
                            {isOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:hidden glass-strong overflow-hidden border-t border-white/10"
                    >
                        <div className="px-4 py-4 space-y-1">
                            {NAV_LINKS.map((link) => {
                                const active = activeSection === link.section;
                                return (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        onClick={(e) => handleClick(e, link.href)}
                                        className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                            active
                                                ? 'text-neon-cyan bg-neon-cyan/10'
                                                : 'text-slate-300 hover:text-white hover:bg-white/5'
                                        }`}
                                    >
                                        {link.name}
                                    </a>
                                );
                            })}
                            <a
                                href={PROFILE.resumePath}
                                download={PROFILE.resumeDownloadName}
                                onClick={() => setIsOpen(false)}
                                className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-[#03101a] bg-linear-to-r from-neon-cyan to-sky-400"
                            >
                                <Download size={15} />
                                Download Resume
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
