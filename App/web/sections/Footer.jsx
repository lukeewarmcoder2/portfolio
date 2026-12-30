'use client';

import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export default function Footer() {
    const scrollTo = (e, href) => {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    const year = new Date().getFullYear();

    return (
        <footer className="relative border-t border-white/[0.07] bg-[#020510]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
                    <div>
                        <span className="inline-flex items-center gap-2 text-xl font-display font-bold text-white">
                            <span className="text-neon-cyan font-mono text-base">φ</span>
                            {PROFILE.handle}
                        </span>
                        <p className="text-slate-400 mt-2.5 text-sm leading-relaxed max-w-xs">
                            {PROFILE.footerNote}
                        </p>
                    </div>

                    <div>
                        <p className="text-slate-200 font-mono text-xs uppercase tracking-wider mb-4">
                            Quick Links
                        </p>
                        <div className="grid grid-cols-2 gap-y-2 gap-x-4 max-w-xs">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => scrollTo(e, link.href)}
                                    className="text-slate-400 hover:text-neon-cyan transition-colors text-sm"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-slate-200 font-mono text-xs uppercase tracking-wider mb-4">
                            Connect
                        </p>
                        <div className="flex gap-2.5">
                            <a
                                href={PROFILE.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="p-2.5 glass rounded-xl text-slate-400 hover:text-neon-cyan border border-white/[0.07] hover:border-neon-cyan/30 transition-colors"
                            >
                                <GitHubIcon size={17} />
                            </a>
                            <a
                                href={PROFILE.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="p-2.5 glass rounded-xl text-slate-400 hover:text-neon-cyan border border-white/[0.07] hover:border-neon-cyan/30 transition-colors"
                            >
                                <LinkedInIcon size={16} />
                            </a>
                            <a
                                href={`mailto:${PROFILE.email}`}
                                aria-label="Email"
                                className="p-2.5 glass rounded-xl text-slate-400 hover:text-neon-cyan border border-white/[0.07] hover:border-neon-cyan/30 transition-colors"
                            >
                                <Mail size={17} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-7 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-slate-500 text-xs font-mono">
                        © {year} {PROFILE.name} ·{' '}
                        <a
                            href={PROFILE.portfolioRepoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-neon-cyan transition-colors"
                        >
                            Source on GitHub
                        </a>{' '}
                        · Built with Next.js, Blood→Wasm &amp; φ-proportions
                    </p>
                    <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        aria-label="Scroll back to top"
                        className="inline-flex items-center gap-1.5 px-3 py-2 glass rounded-xl text-xs font-mono text-slate-400 hover:text-neon-cyan border border-white/[0.07] hover:border-neon-cyan/30 transition-colors cursor-pointer"
                    >
                        Top
                        <ArrowUp size={14} />
                    </button>
                </div>
            </div>
        </footer>
    );
}
