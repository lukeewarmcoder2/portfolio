import { Inter, Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { PROFILE } from '../data/portfolio';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const outfit = Outfit({
    subsets: ['latin'],
    variable: '--font-outfit',
    display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin'],
    variable: '--font-jetbrains-mono',
    display: 'swap',
});

const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://portfolio-zeta-five-31.vercel.app';

export const viewport = {
    themeColor: '#030712',
    width: 'device-width',
    initialScale: 1,
};

export const metadata = {
    metadataBase: new URL(SITE_URL),
    title: `${PROFILE.name} — ${PROFILE.shortRole} | ${PROFILE.handle}`,
    description:
        'Portfolio of Ayushman Dixit (lukeewarmcoder2), B.Tech CS student at IILM University, Delhi. Building dual-LLM assistants, OpenCV/audio ML tools, a custom Linux distro, full-stack web apps, and Blood -> Wasm math kernels.',
    keywords: [
        'Ayushman Dixit',
        'lukeewarmcoder2',
        'IILM University',
        'Full-Stack Developer',
        'AI Builder',
        'Computer Vision',
        'Python',
        'PyTorch',
        'OpenCV',
        'Next.js',
        'WebAssembly',
        'Portfolio',
    ],
    authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
    openGraph: {
        title: `${PROFILE.name} — ${PROFILE.shortRole}`,
        description: PROFILE.heroTagline,
        url: SITE_URL,
        siteName: `${PROFILE.handle} Portfolio`,
        type: 'website',
        locale: 'en_US',
    },
    twitter: {
        card: 'summary_large_image',
        title: `${PROFILE.name} — ${PROFILE.shortRole}`,
        description: PROFILE.heroTagline,
    },
    robots: { index: true, follow: true },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.name,
    alternateName: PROFILE.handle,
    jobTitle: PROFILE.shortRole,
    url: SITE_URL,
    alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: PROFILE.university,
    },
    knowsAbout: [
        'Python',
        'C++',
        'JavaScript',
        'TypeScript',
        'React',
        'Next.js',
        'PyTorch',
        'OpenCV',
        'Large Language Models',
        'Full-Stack Web Development',
    ],
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
};

export default function RootLayout({ children }) {
    return (
        <html
            lang="en"
            className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
        >
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body className="font-sans antialiased animated-gradient-bg min-h-screen text-slate-200">
                {children}
            </body>
        </html>
    );
}
