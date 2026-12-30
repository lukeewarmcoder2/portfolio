'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    CornerDownLeft,
    ArrowUpRight,
    Download,
    Copy,
    Check,
    Compass,
    FolderGit2,
    Mail,
} from 'lucide-react';
import { NAV_LINKS, PROFILE, PROJECTS } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function CommandPalette({ open, onClose }) {
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const [copied, setCopied] = useState(false);
    const inputRef = useRef(null);

    const handleClose = () => {
        setQuery('');
        setActiveIndex(0);
        onClose();
    };

    const actions = useMemo(() => {
        const navItems = NAV_LINKS.map((link) => ({
            id: `nav-${link.section}`,
            group: 'Navigate',
            label: link.name,
            hint: link.href,
            icon: <Compass size={15} />,
            run: () => {
                document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                setQuery('');
                setActiveIndex(0);
                onClose();
            },
        }));

        const projectItems = PROJECTS.map((p) => ({
            id: `proj-${p.id}`,
            group: 'Projects',
            label: p.title,
            hint: p.category,
            icon: <FolderGit2 size={15} />,
            run: () => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                setQuery('');
                setActiveIndex(0);
                onClose();
            },
        }));

        const quickItems = [
            {
                id: 'act-resume',
                group: 'Actions',
                label: 'Download Resume (PDF)',
                hint: PROFILE.resumeDownloadName,
                icon: <Download size={15} />,
                run: () => {
                    const a = document.createElement('a');
                    a.href = PROFILE.resumePath;
                    a.download = PROFILE.resumeDownloadName;
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    setQuery('');
                    setActiveIndex(0);
                    onClose();
                },
            },
            {
                id: 'act-email',
                group: 'Actions',
                label: copied ? 'Email copied!' : 'Copy Email Address',
                hint: PROFILE.email,
                icon: copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />,
                run: async () => {
                    try {
                        await navigator.clipboard.writeText(PROFILE.email);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 1800);
                    } catch {
                        window.location.href = `mailto:${PROFILE.email}`;
                        setQuery('');
                        setActiveIndex(0);
                        onClose();
                    }
                },
            },
            {
                id: 'act-mailto',
                group: 'Actions',
                label: 'Send Email',
                hint: 'Opens mail client',
                icon: <Mail size={15} />,
                run: () => {
                    window.location.href = `mailto:${PROFILE.email}`;
                    setQuery('');
                    setActiveIndex(0);
                    onClose();
                },
            },
            {
                id: 'ext-github',
                group: 'Links',
                label: 'GitHub Profile',
                hint: `@${PROFILE.githubUsername}`,
                icon: <GitHubIcon size={15} />,
                external: true,
                run: () => {
                    window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
                    setQuery('');
                    setActiveIndex(0);
                    onClose();
                },
            },
            {
                id: 'ext-linkedin',
                group: 'Links',
                label: 'LinkedIn Profile',
                hint: 'Connect',
                icon: <LinkedInIcon size={15} />,
                external: true,
                run: () => {
                    window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
                    setQuery('');
                    setActiveIndex(0);
                    onClose();
                },
            },
        ];

        return [...navItems, ...quickItems, ...projectItems];
    }, [copied, onClose]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return actions;
        return actions.filter(
            (a) =>
                a.label.toLowerCase().includes(q) ||
                a.group.toLowerCase().includes(q) ||
                a.hint.toLowerCase().includes(q)
        );
    }, [actions, query]);

    useEffect(() => {
        if (!open) return undefined;
        document.body.style.overflow = 'hidden';
        const id = requestAnimationFrame(() => inputRef.current?.focus());
        return () => {
            cancelAnimationFrame(id);
            document.body.style.overflow = '';
        };
    }, [open]);

    useEffect(() => {
        if (!open) return undefined;
        const onKey = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                setQuery('');
                setActiveIndex(0);
                onClose();
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((i) =>
                    filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
                );
            } else if (e.key === 'Enter' && filtered[activeIndex]) {
                e.preventDefault();
                filtered[activeIndex].run();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, filtered, activeIndex, onClose]);

    // Group items while retaining global keyboard index
    const grouped = useMemo(() => {
        const map = new Map();
        filtered.forEach((item, globalIndex) => {
            if (!map.has(item.group)) map.set(item.group, []);
            map.get(item.group).push({ ...item, globalIndex });
        });
        return Array.from(map.entries());
    }, [filtered]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-[120] flex items-start justify-center pt-[12vh] px-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Command palette"
                >
                    <motion.div
                        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                        onClick={handleClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: -12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -12 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full max-w-xl glass-strong rounded-2xl border border-white/15 shadow-2xl overflow-hidden"
                    >
                        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
                            <Search size={17} className="text-neon-cyan shrink-0" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setActiveIndex(0);
                                }}
                                placeholder="Jump to a section, project, or action..."
                                className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
                            />
                            <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-slate-400 rounded border border-white/10 bg-white/5">
                                ESC
                            </kbd>
                        </div>

                        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-3">
                            {grouped.length === 0 ? (
                                <p className="py-10 text-center text-sm text-slate-500">
                                    No matching commands for &ldquo;{query}&rdquo;
                                </p>
                            ) : (
                                grouped.map(([group, items]) => (
                                    <div key={group}>
                                        <p className="px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-slate-500">
                                            {group}
                                        </p>
                                        <div className="space-y-0.5">
                                            {items.map((item) => {
                                                const active = item.globalIndex === activeIndex;
                                                return (
                                                    <button
                                                        key={item.id}
                                                        type="button"
                                                        onMouseEnter={() =>
                                                            setActiveIndex(item.globalIndex)
                                                        }
                                                        onClick={item.run}
                                                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                                                            active
                                                                ? 'bg-neon-cyan/12 text-white border border-neon-cyan/25'
                                                                : 'text-slate-300 border border-transparent hover:bg-white/5'
                                                        }`}
                                                    >
                                                        <span
                                                            className={
                                                                active
                                                                    ? 'text-neon-cyan'
                                                                    : 'text-slate-500'
                                                            }
                                                        >
                                                            {item.icon}
                                                        </span>
                                                        <span className="flex-1 truncate font-medium">
                                                            {item.label}
                                                        </span>
                                                        <span className="hidden sm:inline text-xs font-mono text-slate-500 truncate max-w-[160px]">
                                                            {item.hint}
                                                        </span>
                                                        {item.external ? (
                                                            <ArrowUpRight
                                                                size={14}
                                                                className="text-slate-500 shrink-0"
                                                            />
                                                        ) : (
                                                            active && (
                                                                <CornerDownLeft
                                                                    size={14}
                                                                    className="text-neon-cyan shrink-0"
                                                                />
                                                            )
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="px-4 py-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-500">
                            <span>↑↓ navigate · ↵ select</span>
                            <span>{filtered.length} commands</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
