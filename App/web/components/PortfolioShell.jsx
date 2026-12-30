'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Navbar from './Navbar';
import CommandPalette from './CommandPalette';

const ParticleBackground = dynamic(() => import('./ParticleBackground'), {
    ssr: false,
});
const CustomCursor = dynamic(() => import('./CustomCursor'), {
    ssr: false,
});

export default function PortfolioShell({ children }) {
    const [paletteOpen, setPaletteOpen] = useState(false);

    useEffect(() => {
        const onKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setPaletteOpen((prev) => !prev);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    return (
        <>
            <ParticleBackground />
            <CustomCursor />
            <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

            <div className="relative z-10">
                <Navbar onOpenPalette={() => setPaletteOpen(true)} />
                {children}
            </div>
        </>
    );
}
