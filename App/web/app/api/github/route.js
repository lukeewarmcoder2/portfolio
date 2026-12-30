import { NextResponse } from 'next/server';
import { PROFILE } from '../../../data/portfolio';
import { largestRemainderPercentages } from '../../../lib/math';

export const revalidate = 3600;

const GITHUB_API = 'https://api.github.com';

function buildHeaders() {
    const headers = {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
    };
    if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    return headers;
}

export async function GET() {
    const username = PROFILE.githubUsername;
    const headers = buildHeaders();

    try {
        const [profileRes, reposRes] = await Promise.all([
            fetch(`${GITHUB_API}/users/${username}`, {
                headers,
                next: { revalidate: 3600 },
            }),
            fetch(`${GITHUB_API}/users/${username}/repos?sort=updated&per_page=100&type=owner`, {
                headers,
                next: { revalidate: 3600 },
            }),
        ]);

        if (!profileRes.ok) {
            throw new Error(`GitHub profile request failed: ${profileRes.status}`);
        }

        const profileJson = await profileRes.json();
        const reposJson = reposRes.ok ? await reposRes.json() : [];
        const ownRepos = Array.isArray(reposJson) ? reposJson.filter((r) => !r.fork) : [];

        const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        const totalForks = ownRepos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

        const langCounts = {};
        for (const repo of ownRepos) {
            if (!repo.language) continue;
            langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
        }

        const sortedLangs = Object.entries(langCounts)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count);

        const topLangs = sortedLangs.slice(0, 5);
        const remainderCount = sortedLangs.slice(5).reduce((sum, item) => sum + item.count, 0);
        if (remainderCount > 0) {
            topLangs.push({ name: 'Other', count: remainderCount });
        }

        const languages = largestRemainderPercentages(topLangs);

        const topRepos = [...ownRepos]
            .sort((a, b) => {
                const starDiff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
                if (starDiff !== 0) return starDiff;
                return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
            })
            .slice(0, 6)
            .map((r) => ({
                id: r.id,
                name: r.name,
                description: r.description || '',
                htmlUrl: r.html_url,
                homepage: r.homepage || null,
                language: r.language || null,
                stars: r.stargazers_count || 0,
                forks: r.forks_count || 0,
                pushedAt: r.pushed_at,
                topics: Array.isArray(r.topics) ? r.topics.slice(0, 3) : [],
            }));

        return NextResponse.json(
            {
                live: true,
                fetchedAt: new Date().toISOString(),
                profile: {
                    name: profileJson.name || PROFILE.name,
                    login: profileJson.login || username,
                    avatarUrl: profileJson.avatar_url || '',
                    bio: profileJson.bio || '',
                    htmlUrl: profileJson.html_url || PROFILE.githubUrl,
                    publicRepos: profileJson.public_repos ?? ownRepos.length,
                    followers: profileJson.followers ?? 0,
                    following: profileJson.following ?? 0,
                    totalStars,
                    totalForks,
                },
                languages,
                repos: topRepos,
            },
            {
                headers: {
                    'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
                },
            }
        );
    } catch {
        return NextResponse.json(
            {
                live: false,
                fetchedAt: new Date().toISOString(),
                profile: {
                    name: PROFILE.name,
                    login: username,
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
                error: 'GitHub API is temporarily unavailable or rate-limited.',
            },
            { status: 200 }
        );
    }
}
