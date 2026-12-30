'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
    BookOpen,
    Users,
    UserPlus,
    Star,
    GitFork,
    RefreshCw,
    ExternalLink,
} from 'lucide-react';
import MotionWrapper from '../components/MotionWrapper';
import AnimatedCounter from '../components/AnimatedCounter';
import { GitHubIcon } from '../components/SocialIcons';
import { LANGUAGE_COLORS, PROFILE } from '../data/portfolio';
import { formatRelativeDate } from '../lib/utils';

export default function GitHubStats() {
    const [payload, setPayload] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchGithubPayload = async () => {
        try {
            const res = await fetch('/api/github');
            if (!res.ok) throw new Error('Request failed');
            return await res.json();
        } catch {
            return {
                live: false,
                profile: {
                    name: PROFILE.name,
                    login: PROFILE.githubUsername,
                    avatarUrl: '',
                    bio: PROFILE.shortRole,
                    htmlUrl: PROFILE.githubUrl,
                    publicRepos: null,
                    followers: null,
                    following: null,
                    totalStars: null,
                    totalForks: null,
                },
                languages: [],
                repos: [],
                error: 'Could not reach the GitHub proxy right now.',
            };
        }
    };

    const loadStats = async () => {
        setLoading(true);
        const json = await fetchGithubPayload();
        setPayload(json);
        setLoading(false);
    };

    useEffect(() => {
        let active = true;
        fetchGithubPayload().then((json) => {
            if (!active) return;
            setPayload(json);
            setLoading(false);
        });
        return () => {
            active = false;
        };
    }, []);

    const profile = payload?.profile;
    const stats =
        profile && payload?.live
            ? [
                  { icon: <BookOpen size={18} />, label: 'Public Repos', value: profile.publicRepos },
                  { icon: <Users size={18} />, label: 'Followers', value: profile.followers },
                  { icon: <UserPlus size={18} />, label: 'Following', value: profile.following },
                  { icon: <Star size={18} />, label: 'Total Stars', value: profile.totalStars },
              ]
            : [];

    return (
        <section id="github" className="section-padding relative overflow-hidden">
            <div className="absolute top-16 right-8 w-[460px] h-[460px] bg-neon-purple/[0.05] rounded-full blur-[130px] pointer-events-none" />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                    <MotionWrapper>
                        <p className="font-mono text-xs uppercase tracking-[0.24em] text-neon-cyan mb-2">
                            06 · Open Source
                        </p>
                        <h2
                            className="font-display font-bold text-white tracking-tight"
                            style={{ fontSize: 'var(--text-step-4)' }}
                        >
                            GitHub Activity
                        </h2>
                        <p className="text-slate-400 mt-3 max-w-xl">
                            Server-cached snapshot of public repositories, stars, and language distribution.
                        </p>
                    </MotionWrapper>

                    <button
                        type="button"
                        onClick={loadStats}
                        disabled={loading}
                        className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-xs font-mono text-slate-300 hover:text-neon-cyan hover:border-neon-cyan/35 transition-colors disabled:opacity-50 cursor-pointer"
                    >
                        <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
                        Refresh
                    </button>
                </div>

                {loading && (
                    <div className="space-y-4">
                        <div className="shimmer glass rounded-2xl h-28" />
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((n) => (
                                <div key={n} className="shimmer glass rounded-2xl h-24" />
                            ))}
                        </div>
                    </div>
                )}

                {!loading && payload && !payload.live && (
                    <div className="glass rounded-2xl p-8 border border-white/10 text-center">
                        <p className="text-slate-300 text-sm mb-2">
                            {payload.error || 'GitHub live stats are temporarily unavailable.'}
                        </p>
                        <p className="text-slate-500 text-xs mb-6">
                            You can still browse all code directly on GitHub.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <button
                                type="button"
                                onClick={loadStats}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-neon-cyan/30 text-neon-cyan text-sm font-medium hover:bg-neon-cyan/10 transition-colors cursor-pointer"
                            >
                                <RefreshCw size={15} />
                                Retry
                            </button>
                            <a
                                href={PROFILE.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-linear-to-r from-neon-cyan to-sky-400 text-[#03101a] text-sm font-semibold"
                            >
                                <GitHubIcon size={15} />
                                Open @{PROFILE.githubUsername}
                            </a>
                        </div>
                    </div>
                )}

                {!loading && payload?.live && profile && (
                    <div className="space-y-6">
                        {/* Profile + Stats */}
                        <div className="golden-grid items-stretch space-y-5 lg:space-y-0">
                            <MotionWrapper>
                                <div className="glass gradient-border rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 h-full">
                                    <div className="flex items-center gap-5">
                                        {profile.avatarUrl && (
                                            <Image
                                                src={profile.avatarUrl}
                                                alt={profile.name}
                                                width={72}
                                                height={72}
                                                className="rounded-full border-2 border-neon-cyan/35 shrink-0"
                                                unoptimized
                                            />
                                        )}
                                        <div className="min-w-0">
                                            <h3 className="text-xl font-display font-bold text-white truncate">
                                                {profile.name}
                                            </h3>
                                            <a
                                                href={profile.htmlUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-mono text-sm text-neon-cyan hover:underline"
                                            >
                                                @{profile.login}
                                            </a>
                                            {profile.bio && (
                                                <p className="text-slate-400 text-sm mt-1 line-clamp-2">
                                                    {profile.bio}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <a
                                        href={profile.htmlUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-medium text-slate-200 hover:text-neon-cyan hover:border-neon-cyan/35 transition-colors shrink-0"
                                    >
                                        <GitHubIcon size={14} />
                                        View Profile
                                    </a>
                                </div>
                            </MotionWrapper>

                            {/* Largest Remainder Language Distribution */}
                            <MotionWrapper delay={0.08}>
                                <div className="glass rounded-2xl p-6 border border-white/[0.08] h-full flex flex-col justify-center">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="font-display font-semibold text-white text-sm">
                                            Language Mix
                                        </h4>
                                        <span className="font-mono text-[10px] text-slate-500">
                                            Σ = 100% (Hamilton)
                                        </span>
                                    </div>

                                    {payload.languages.length > 0 ? (
                                        <>
                                            <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-white/[0.05] mb-3.5">
                                                {payload.languages.map((lang) => (
                                                    <div
                                                        key={lang.name}
                                                        title={`${lang.name}: ${lang.percentage}%`}
                                                        style={{
                                                            width: `${lang.percentage}%`,
                                                            backgroundColor:
                                                                LANGUAGE_COLORS[lang.name] ||
                                                                LANGUAGE_COLORS.Other,
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                                                {payload.languages.map((lang) => (
                                                    <span
                                                        key={lang.name}
                                                        className="inline-flex items-center gap-1.5 text-slate-300 tabular"
                                                    >
                                                        <span
                                                            className="w-2 h-2 rounded-full"
                                                            style={{
                                                                backgroundColor:
                                                                    LANGUAGE_COLORS[lang.name] ||
                                                                    LANGUAGE_COLORS.Other,
                                                            }}
                                                        />
                                                        {lang.name}
                                                        <span className="font-mono text-slate-500">
                                                            {lang.percentage}%
                                                        </span>
                                                    </span>
                                                ))}
                                            </div>
                                        </>
                                    ) : (
                                        <p className="text-slate-500 text-xs">
                                            No public language breakdown available yet.
                                        </p>
                                    )}
                                </div>
                            </MotionWrapper>
                        </div>

                        {/* Metrics Row */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {stats.map((stat, i) => (
                                <MotionWrapper key={stat.label} delay={i * 0.06}>
                                    <div className="glass rounded-2xl p-5 border border-white/[0.08] hover-glow flex items-center gap-4">
                                        <div className="p-3 rounded-xl bg-neon-cyan/10 text-neon-cyan shrink-0">
                                            {stat.icon}
                                        </div>
                                        <div>
                                            <div className="text-2xl font-display font-bold text-white">
                                                <AnimatedCounter target={stat.value} />
                                            </div>
                                            <p className="text-slate-400 text-xs">{stat.label}</p>
                                        </div>
                                    </div>
                                </MotionWrapper>
                            ))}
                        </div>

                        {/* Top Public Repos */}
                        {payload.repos.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                                {payload.repos.map((repo, i) => (
                                    <MotionWrapper key={repo.id} delay={i * 0.05}>
                                        <a
                                            href={repo.htmlUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="glass rounded-2xl p-5 border border-white/[0.08] hover:border-neon-cyan/30 hover-glow flex flex-col h-full group"
                                        >
                                            <div className="flex items-start justify-between gap-2 mb-2">
                                                <h4 className="font-mono font-semibold text-sm text-white group-hover:text-neon-cyan transition-colors truncate">
                                                    {repo.name}
                                                </h4>
                                                <ExternalLink
                                                    size={13}
                                                    className="text-slate-500 group-hover:text-neon-cyan shrink-0 mt-0.5"
                                                />
                                            </div>
                                            <p className="text-slate-400 text-xs leading-relaxed mb-4 flex-grow line-clamp-2">
                                                {repo.description || 'Repository on GitHub'}
                                            </p>
                                            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-3 border-t border-white/[0.06]">
                                                <span className="inline-flex items-center gap-1.5">
                                                    {repo.language && (
                                                        <>
                                                            <span
                                                                className="w-2 h-2 rounded-full"
                                                                style={{
                                                                    backgroundColor:
                                                                        LANGUAGE_COLORS[repo.language] ||
                                                                        LANGUAGE_COLORS.Other,
                                                                }}
                                                            />
                                                            {repo.language}
                                                        </>
                                                    )}
                                                </span>
                                                <div className="flex items-center gap-3 tabular">
                                                    <span className="inline-flex items-center gap-1">
                                                        <Star size={12} /> {repo.stars}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1">
                                                        <GitFork size={12} /> {repo.forks}
                                                    </span>
                                                    <span className="text-slate-500">
                                                        {formatRelativeDate(repo.pushedAt)}
                                                    </span>
                                                </div>
                                            </div>
                                        </a>
                                    </MotionWrapper>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
