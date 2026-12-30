/**
 * Single source of truth for portfolio content.
 * Edit this file to update projects, skills, certifications, education, or links.
 * Synced with App/web/public/resume.pdf and https://github.com/lukeewarmcoder2.
 */

export const PROFILE = {
    name: 'Ayushman Dixit',
    firstName: 'Ayushman',
    lastName: 'Dixit',
    handle: 'lukeewarmcoder2',
    role: 'B.Tech CSE Student · AI, Computer Vision & Full-Stack Builder',
    shortRole: 'AI, CV & Full-Stack Builder',
    location: 'Delhi, India',
    university: 'IILM University, Delhi',
    degree: 'B.Tech in Computer Science & Engineering',
    cohort: '2025 – Present · 2nd Year',
    availability: 'Open to internships & collaborations',
    email: 'ayushmandixit585@gmail.com',
    githubUrl: 'https://github.com/lukeewarmcoder2',
    githubUsername: 'lukeewarmcoder2',
    portfolioRepoUrl: 'https://github.com/lukeewarmcoder2/portfolio',
    linkedinUrl: 'https://www.linkedin.com/in/ayushman-dixit-a486512b6',
    resumePath: '/resume.pdf',
    resumeDownloadName: 'Ayushman_Dixit_Resume.pdf',
    formspreeEndpoint: 'https://formspree.io/f/xqeyqvpo',
    // Public phone / neighborhood omitted intentionally from the web page for privacy;
    // they remain available inside the downloadable resume.pdf.
    heroTagline:
        'Second-year B.Tech CS student who learns by building — from dual-LLM assistants, OpenCV pipelines, and a custom Linux distro to tested full-stack web apps.',
    footerNote: 'Written, broken, debugged, and shipped by hand.',
    spokenLanguages: [
        { name: 'English', level: 'Professional' },
        { name: 'Hindi', level: 'Native' },
    ],
};

export const ABOUT = {
    paragraphs: [
        "I'm Ayushman Dixit — a B.Tech Computer Science student at IILM University, Delhi. Most of what I know didn't come from watching tutorials on repeat; it came from picking a hard problem, breaking it down into pieces I could reason about, debugging it until it worked, and committing the result to Git.",
        "Right now my work sits at the overlap of applied AI, computer vision, systems, and full-stack engineering. I like understanding what happens under the hood: the linear algebra and probabilities behind fine-tuning GPT-2 and vectorized NumPy scoring, the geometry inside blink-liveness anti-spoofing, and how a Linux desktop shell actually comes together.",
        "I'm still early in my degree, and I'm honest about how much there is left to learn. What I bring to every build is persistence, clean fundamentals, and a habit of finishing what I start.",
    ],
    principles: [
        {
            number: '01',
            title: 'First Principles & Math',
            desc: 'Prefer understanding the underlying model — complexity, probability, geometry, or vectorized scoring — before reaching for an abstraction.',
        },
        {
            number: '02',
            title: 'Ship Real Things',
            desc: 'Side projects count when they run cleanly end to end: structured Git history, automated tests, working GUIs, real APIs, and live deployments.',
        },
        {
            number: '03',
            title: 'Consistent Repetition',
            desc: 'Daily DSA practice, Linux internals, hackathons, and reading docs directly. Progress compounds quietly before it shows up.',
        },
        {
            number: '04',
            title: 'Build for People',
            desc: 'Whether it is an attendance tool with anti-spoofing, a rough-cut video engine, or a budget dashboard, the UI should feel obvious and respectful.',
        },
    ],
    quote: {
        text: 'Understand the mechanism, do the unglamorous work, and let the shipped code speak.',
        attribution: 'Working ethos',
    },
};

export const EDUCATION = [
    {
        period: '2025 – Present',
        degree: 'B.Tech in Computer Science & Engineering',
        institution: 'IILM University, Delhi',
        detail: 'Focus on DSA, computer vision, machine learning, Linux systems, and full-stack engineering.',
        current: true,
    },
    {
        period: 'Completed 2025',
        degree: 'Senior Secondary (Class XII) — CBSE',
        institution: 'Virendra Public School, Delhi',
        detail: 'Built strong foundations in mathematics, physics, and problem solving.',
        current: false,
    },
    {
        period: 'Completed 2023',
        degree: 'Secondary (Class X) — CBSE',
        institution: 'Virendra Public School, Delhi',
        detail: 'Early curiosity in computers, logic, and how software works behind the screen.',
        current: false,
    },
];

export const JOURNEY_TIMELINE = [
    {
        period: '2026',
        title: 'AI SaaS, Audio/Video ML & Custom Linux',
        detail: 'Shipped BeatCut (OpenCV + librosa + OpenCLIP), MatchLab (vectorized NumPy + Redis), AI Code Reviewer (141 automated tests), Custom Linux OS (PyQt6 desktop), and a Blood-to-Wasm 3D particle kernel.',
    },
    {
        period: 'Early 2026',
        title: 'Internship, Hackathons & AI Product',
        detail: "Completed Corizo Edutech internship (Jan 2026), participated in HackO'Clock 2.0, earned Pendo.io AI for Product Management, and hardened Jarvis with dual-LLM routing.",
    },
    {
        period: 'Late 2025',
        title: 'Cloud Fundamentals & B.Tech Start',
        detail: 'Started B.Tech CSE at IILM University, earned 4 Google Cloud skill badges (Compute, Storage, Pub/Sub, API Gateway), and completed Corizo Edutech training.',
    },
    {
        period: '2024',
        title: 'First Real Builds — Jarvis, CV & Web Apps',
        detail: 'Built early versions of Jarvis desktop AI, GPT-2 fine-tuning pipeline, Face Recognition Attendance, Multiplayer Slot Machine, and Monthly Budget Tracker.',
    },
];

export const SKILL_CATEGORIES = [
    {
        id: 'languages',
        category: 'Languages',
        summary: 'Daily drivers for systems, AI pipelines, WebAssembly, and web apps.',
        skills: ['Python', 'C++', 'C', 'JavaScript', 'TypeScript', 'Blood (Wasm)'],
        accent: 'from-neon-cyan to-sky-400',
        glow: 'rgba(0, 240, 255, 0.14)',
    },
    {
        id: 'ai-ml',
        category: 'AI / ML, Audio & Vision',
        summary: 'Fine-tuning, LLM orchestration, computer vision, and audio analysis.',
        skills: [
            'PyTorch',
            'TensorFlow',
            'HuggingFace Transformers',
            'OpenCV',
            'OpenCLIP',
            'NumPy',
            'librosa',
            'LLMs & Prompt Engineering',
        ],
        accent: 'from-neon-purple to-pink-400',
        glow: 'rgba(139, 92, 246, 0.16)',
    },
    {
        id: 'web',
        category: 'Web & Full-Stack',
        summary: 'Tested frontends, APIs, auth, billing, and real-time backends.',
        skills: [
            'React',
            'Next.js',
            'FastAPI',
            'Node.js',
            'Express',
            'Tailwind CSS',
            'WebSockets',
            'PostgreSQL',
            'Redis',
            'Supabase',
            'NextAuth v5',
            'Stripe',
        ],
        accent: 'from-sky-400 to-neon-purple',
        glow: 'rgba(56, 189, 248, 0.14)',
    },
    {
        id: 'tools',
        category: 'Systems, Desktop & Cloud',
        summary: 'Where code is built, tested, packaged, and shipped.',
        skills: ['Linux', 'PyQt6', 'Tkinter', 'WebAssembly', 'Git & GitHub', 'Google Cloud', 'VS Code', 'Vercel'],
        accent: 'from-emerald-400 to-neon-cyan',
        glow: 'rgba(52, 211, 153, 0.14)',
    },
    {
        id: 'fundamentals',
        category: 'Foundations & Actively Drilling',
        summary: 'The unglamorous work that compounds over time.',
        skills: [
            'DSA & Problem Solving',
            'Vectorized Scoring & Math',
            'Automated Testing',
            'Authentication & Rate Limiting',
            'Modular Architecture',
            'Production Deployments',
        ],
        accent: 'from-pink-400 to-amber-300',
        glow: 'rgba(236, 72, 153, 0.14)',
    },
];

// 3 categories x 3 projects = 9 balanced flagship builds (zero orphan slots)
export const PROJECT_CATEGORIES = ['All', 'AI & ML', 'CV & Systems', 'Full-Stack'];

export const PROJECTS = [
    {
        id: 'jarvis',
        title: 'Personal AI Assistant — Jarvis',
        period: '2024 – Present',
        category: 'AI & ML',
        summary:
            'Dual-LLM (Gemini + Claude) personal assistant backend with 15+ tools, voice I/O, per-user memory, auth, rate limiting, and FastAPI.',
        story:
            'Built to move beyond copy-pasting prompts in a browser tab. Structured with clean tool handlers, dual-provider routing, memory isolation, and a choice between web UI and Tkinter desktop GUI.',
        techStack: ['Python', 'FastAPI', 'Gemini & Claude', 'Voice I/O', 'Tkinter'],
        features: [
            'Dual-LLM routing across Gemini and Claude with 15+ integrated tools',
            'Voice I/O pipeline supporting both web UI and Tkinter desktop GUI',
            'Per-user memory isolation, authentication, and rate limiting',
            'Modular FastAPI backend with structured Git history',
        ],
        githubUrl: 'https://github.com/lukeewarmcoder2/personal-assistant',
        liveUrl: null,
        accent: 'from-neon-purple to-pink-400',
        glow: 'rgba(139, 92, 246, 0.16)',
        status: 'Active Build',
    },
    {
        id: 'ai-code-reviewer',
        title: 'AI Code Reviewer',
        period: '2026',
        category: 'AI & ML',
        summary:
            'Full-stack AI code review SaaS MVP using Next.js 14, Express, Anthropic Claude API, Stripe, NextAuth v5, and 141 automated tests.',
        story:
            'Built end-to-end like a real product — covering OAuth/auth boundaries, billing webhooks, Claude-powered code review workflows, and thorough test coverage rather than stopping at a demo prompt.',
        techStack: ['TypeScript', 'Next.js', 'Express', 'Claude API', 'Stripe', 'NextAuth v5'],
        features: [
            'Full-stack SaaS MVP combining Next.js 14 frontend with Express API',
            'Automated code reviews powered by the Anthropic Claude API',
            'Stripe billing integration and NextAuth v5 authentication',
            'Backed by 141 automated tests verifying core flows',
        ],
        githubUrl: 'https://github.com/lukeewarmcoder2/Ai-code-Reviewer',
        liveUrl: null,
        accent: 'from-sky-400 to-neon-cyan',
        glow: 'rgba(56, 189, 248, 0.16)',
        status: 'MVP Shipped',
    },
    {
        id: 'gpt2-finetuner',
        title: 'GPT-2 Fine-Tuner',
        period: '2024 – Present',
        category: 'AI & ML',
        summary:
            'Lightweight PyTorch and HuggingFace Transformers pipeline for fine-tuning GPT-2 on custom .txt files for style-matched text generation.',
        story:
            'Created to actually understand what fine-tuning does mathematically — tokenization, causal language modeling loss, gradient updates, and decoding parameters — instead of treating LLMs like black boxes.',
        techStack: ['Python', 'PyTorch', 'HuggingFace', 'Transformers'],
        features: [
            'Clean dataset loading and tokenization workflow for custom .txt corpora',
            'Lightweight fine-tuning loop built on PyTorch & HuggingFace Transformers',
            'Configurable training hyperparameters for iterative experiments',
            'Domain-specific text generation in custom styles',
        ],
        githubUrl: 'https://github.com/lukeewarmcoder2/gpt2-finetuner',
        liveUrl: null,
        accent: 'from-neon-cyan to-sky-400',
        glow: 'rgba(0, 240, 255, 0.15)',
        status: 'Active Lab',
    },
    {
        id: 'beatcut',
        title: 'BeatCut — Video Rough-Cut Engine',
        period: '2026',
        category: 'CV & Systems',
        summary:
            'Beat-synced automated video rough-cut engine combining OpenCV motion scoring, librosa onset analysis, and optional OpenCLIP semantic filtering.',
        story:
            'Built to turn raw clips and music into rough cuts programmatically — pairing audio signal math (onset detection) with frame-level motion heuristics and semantic vision embeddings.',
        techStack: ['Python', 'OpenCV', 'librosa', 'OpenCLIP'],
        features: [
            'Audio onset analysis via librosa to lock cut timing to musical beats',
            'Per-frame OpenCV motion scoring to surface energetic segments',
            'Optional OpenCLIP semantic filtering for content-aware clip selection',
            'Automated rough-cut timeline generation from raw footage',
        ],
        githubUrl: 'https://github.com/lukeewarmcoder2/beatcut',
        liveUrl: null,
        accent: 'from-pink-400 to-neon-purple',
        glow: 'rgba(236, 72, 153, 0.15)',
        status: 'Shipped',
    },
    {
        id: 'custom-os',
        title: 'Custom Linux OS & Desktop',
        period: '2026',
        category: 'CV & Systems',
        summary:
            'Lightweight custom Linux distro paired with a Windows-style desktop environment built in Python and PyQt6.',
        story:
            'An ongoing systems exploration into how Linux boots, manages packages, and exposes graphical environments — wrapping it in an approachable PyQt6 desktop shell.',
        techStack: ['C++', 'Python', 'PyQt6', 'Linux'],
        features: [
            'Lightweight custom Linux distribution focused on low overhead',
            'Windows-style desktop environment crafted in Python & PyQt6',
            'Hands-on exploration of OS assembly, windowing, and system tooling',
            'Active iteration directly on Linux',
        ],
        githubUrl: 'https://github.com/lukeewarmcoder2/coustom-os',
        liveUrl: null,
        accent: 'from-amber-300 to-pink-400',
        glow: 'rgba(251, 191, 36, 0.14)',
        status: 'Active Build',
    },
    {
        id: 'face-attendance',
        title: 'Face Recognition Attendance',
        period: '2024 – Present',
        category: 'CV & Systems',
        summary:
            'Real-time Python & OpenCV attendance system with blink-liveness anti-spoofing, timestamped logs, and a friendly GUI.',
        story:
            'Built so non-technical operators can enroll faces and log attendance without touching a terminal — upgraded with blink-liveness detection to resist simple photo spoofing.',
        techStack: ['Python', 'OpenCV', 'Tkinter', 'Computer Vision'],
        features: [
            'Full CV pipeline: face detection, training, and real-time recognition',
            'Blink-liveness anti-spoofing check to block static photo attacks',
            'Automatic timestamped attendance logs ready for review',
            'Accessible GUI built for everyday hardware and non-technical users',
        ],
        githubUrl: 'https://github.com/lukeewarmcoder2/projects',
        liveUrl: null,
        accent: 'from-emerald-400 to-neon-cyan',
        glow: 'rgba(52, 211, 153, 0.14)',
        status: 'Shipped',
    },
    {
        id: 'matchlab',
        title: 'MatchLab',
        period: '2026',
        category: 'Full-Stack',
        summary:
            'Full-stack compatibility-matching web app powered by FastAPI, a vectorized NumPy scoring engine, PostgreSQL, Redis rate limiting, and Next.js 14.',
        story:
            'Designed around fast numerical scoring — replacing slow nested loops with vectorized NumPy operations behind a rate-limited FastAPI + Postgres + Redis backend and a crisp Next.js UI.',
        techStack: ['Python', 'FastAPI', 'NumPy', 'PostgreSQL', 'Redis', 'Next.js'],
        features: [
            'Vectorized NumPy compatibility scoring engine for fast batch evaluation',
            'FastAPI backend backed by PostgreSQL persistence',
            'Redis-powered rate limiting guarding API endpoints',
            'Responsive Next.js 14 frontend wired directly to live scoring APIs',
        ],
        githubUrl: 'https://github.com/lukeewarmcoder2/matchlab',
        liveUrl: null,
        accent: 'from-neon-cyan to-emerald-400',
        glow: 'rgba(0, 240, 255, 0.14)',
        status: 'Shipped',
    },
    {
        id: 'budget-tracker',
        title: 'Monthly Budget Tracker',
        period: '2024 – 2026',
        category: 'Full-Stack',
        summary:
            'Daily and monthly budget tracking web app built with Next.js, TypeScript, Tailwind CSS, and Supabase.',
        story:
            'Started as a practical personal tool to track spending without spreadsheet friction. Focuses on clean arithmetic rollups, auth boundaries, and mobile-first ergonomics.',
        techStack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Supabase'],
        features: [
            'Daily and monthly income/expense tracking with categories',
            'Interactive analytics visualizing spending patterns and totals',
            'Supabase-backed persistence with responsive dashboard UI',
            'Deployed live on Vercel for everyday use',
        ],
        githubUrl: 'https://github.com/lukeewarmcoder2/monthly_budget_traker',
        liveUrl: 'https://monthly-budget-traker.vercel.app',
        accent: 'from-sky-400 to-neon-purple',
        glow: 'rgba(56, 189, 248, 0.15)',
        status: 'Live',
    },
    {
        id: 'slot-machine',
        title: 'Multiplayer Slot Machine',
        period: '2024 – 2026',
        category: 'Full-Stack',
        summary:
            'Real-time multiplayer slot machine with Node.js/Express backend, crypto RNG, WebSocket jackpot sync, and live leaderboard.',
        story:
            'A hands-on sandbox for cryptographically fair server-side randomness, event-driven WebSocket jackpot synchronization, and keeping shared leaderboard state consistent across clients.',
        techStack: ['JavaScript', 'Node.js', 'Express', 'WebSockets', 'Crypto RNG'],
        features: [
            'Node.js & Express backend using cryptographic RNG for fair outcomes',
            'Real-time jackpot synchronization over WebSockets',
            'Live multiplayer leaderboard across concurrent sessions',
            'Clean browser UI with zero heavy frontend frameworks required',
        ],
        githubUrl: 'https://github.com/lukeewarmcoder2/multiplayer-slot-machine',
        liveUrl: null,
        accent: 'from-pink-400 to-amber-300',
        glow: 'rgba(236, 72, 153, 0.14)',
        status: 'Shipped',
    },
];

export const CURRENTLY_BUILDING = {
    eyebrow: 'In the Workbench',
    title: 'Custom Linux OS, Jarvis & Blood → Wasm',
    description:
        'Splitting focused build hours between a lightweight custom Linux distro with a PyQt6 desktop (coustom-os), iterating on the dual-LLM Jarvis backend, and experimenting with Blood compiled to WebAssembly right inside this portfolio — alongside daily DSA practice.',
    tracks: [
        { label: 'Systems Build', value: 'coustom-os (Linux + PyQt6 desktop)' },
        { label: 'AI Backend', value: 'Jarvis (Gemini + Claude + FastAPI)' },
        { label: 'Browser Wasm', value: '22 KB Blood 0.0.28 particle kernel' },
        { label: 'Active Study', value: 'DSA, Problem Solving & Math' },
    ],
    tags: ['C++', 'Python', 'PyQt6', 'FastAPI', 'Blood (Wasm)', 'DSA'],
};

export const CERT_CATEGORIES = ['All', 'Experience & Hackathons', 'Google Cloud', 'AI & Dev'];

export const CERTIFICATIONS = [
    {
        title: 'AI for Product Management',
        issuer: 'Pendo.io',
        date: 'Mar 2026',
        category: 'AI & Dev',
        highlight: true,
    },
    {
        title: "Certificate of Participation — HackO'Clock 2.0",
        issuer: 'Unstop',
        date: 'Feb 2026',
        category: 'Experience & Hackathons',
        highlight: true,
    },
    {
        title: 'JavaScript Bootcamp',
        issuer: 'LetsUpgrade',
        date: 'Feb 2026',
        category: 'AI & Dev',
        highlight: false,
    },
    {
        title: 'Business Email',
        issuer: 'HP LIFE',
        date: 'Feb 2026',
        category: 'AI & Dev',
        highlight: false,
    },
    {
        title: 'Digital Marketing',
        issuer: 'United Latino Students Assoc.',
        date: 'Feb 2026',
        category: 'AI & Dev',
        highlight: false,
    },
    {
        title: 'Internship Certificate',
        issuer: 'Corizo Edutech Pvt. Ltd.',
        date: 'Jan 2026',
        category: 'Experience & Hackathons',
        highlight: true,
    },
    {
        title: 'Training Certificate',
        issuer: 'Corizo Edutech Pvt. Ltd.',
        date: 'Dec 2025',
        category: 'Experience & Hackathons',
        highlight: false,
    },
    {
        title: 'API Gateway Skill Badge',
        issuer: 'Google Cloud',
        date: 'Oct 2025',
        category: 'Google Cloud',
        highlight: false,
    },
    {
        title: 'Pub/Sub Skill Badge',
        issuer: 'Google Cloud',
        date: 'Oct 2025',
        category: 'Google Cloud',
        highlight: false,
    },
    {
        title: 'Cloud Storage Skill Badge',
        issuer: 'Google Cloud',
        date: 'Oct 2025',
        category: 'Google Cloud',
        highlight: false,
    },
    {
        title: 'Basics of Google Cloud Compute',
        issuer: 'Google Cloud',
        date: 'Oct 2025',
        category: 'Google Cloud',
        highlight: false,
    },
];

export const TECH_ITEMS = [
    { name: 'Python', color: '#3776AB' },
    { name: 'C++', color: '#00599C' },
    { name: 'JavaScript', color: '#F7DF1E' },
    { name: 'TypeScript', color: '#3178C6' },
    { name: 'React', color: '#61DAFB' },
    { name: 'Next.js', color: '#FFFFFF' },
    { name: 'FastAPI', color: '#009688' },
    { name: 'Node.js', color: '#339933' },
    { name: 'PyTorch', color: '#EE4C2C' },
    { name: 'OpenCV', color: '#5C3EE8' },
    { name: 'OpenCLIP', color: '#A855F7' },
    { name: 'NumPy', color: '#4DABCF' },
    { name: 'HuggingFace', color: '#FFD21E' },
    { name: 'librosa', color: '#F472B6' },
    { name: 'PostgreSQL', color: '#4169E1' },
    { name: 'Redis', color: '#DC382D' },
    { name: 'Supabase', color: '#3FCF8E' },
    { name: 'Tailwind CSS', color: '#06B6D4' },
    { name: 'PyQt6', color: '#41CD52' },
    { name: 'WebSockets', color: '#00F0FF' },
    { name: 'Linux', color: '#FCC624' },
    { name: 'Google Cloud', color: '#4285F4' },
    { name: 'Blood (Wasm)', color: '#DC2626' },
    { name: 'Vercel', color: '#FFFFFF' },
];

export const NAV_LINKS = [
    { name: 'Home', href: '#home', section: 'home' },
    { name: 'About', href: '#about', section: 'about' },
    { name: 'Skills', href: '#skills', section: 'skills' },
    { name: 'Projects', href: '#projects', section: 'projects' },
    { name: 'Credentials', href: '#certifications', section: 'certifications' },
    { name: 'GitHub', href: '#github', section: 'github' },
    { name: 'Contact', href: '#contact', section: 'contact' },
];

export const LANGUAGE_COLORS = {
    Python: '#3776AB',
    JavaScript: '#F7DF1E',
    TypeScript: '#3178C6',
    'C++': '#F34B7D',
    C: '#8892B0',
    HTML: '#E34F26',
    CSS: '#563D7C',
    'Jupyter Notebook': '#DA5B0B',
    Shell: '#89E051',
    Other: '#64748B',
};
