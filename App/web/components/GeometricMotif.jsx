'use client';

import { useId } from 'react';
import { motion } from 'framer-motion';
import { PHI, generateLissajousPath } from '../lib/math';

/**
 * Subtle geometric Lissajous orbital diagram constructed from golden-ratio axes.
 * Anchors the math-driven visual identity tastefully without visual noise.
 */
export default function GeometricMotif({ className = '' }) {
    const gradId = useId();

    const outerCurve = generateLissajousPath({
        cx: 180,
        cy: 180,
        rx: 136,
        ry: 136 / PHI,
        a: 3,
        b: 2,
        delta: Math.PI / 2,
        samples: 200,
    });

    const innerCurve = generateLissajousPath({
        cx: 180,
        cy: 180,
        rx: 92,
        ry: 92,
        a: 5,
        b: 4,
        delta: Math.PI / 4,
        samples: 220,
    });

    return (
        <div className={`relative pointer-events-none select-none ${className}`} aria-hidden="true">
            <svg viewBox="0 0 360 360" fill="none" className="w-full h-full">
                <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(0, 240, 255, 0.55)" />
                        <stop offset="55%" stopColor="rgba(56, 189, 248, 0.35)" />
                        <stop offset="100%" stopColor="rgba(139, 92, 246, 0.55)" />
                    </linearGradient>
                </defs>

                {/* Coordinate crosshairs & golden ratio reference circles */}
                <line x1="20" y1="180" x2="340" y2="180" stroke="rgba(148,163,184,0.12)" strokeDasharray="4 6" />
                <line x1="180" y1="20" x2="180" y2="340" stroke="rgba(148,163,184,0.12)" strokeDasharray="4 6" />
                <circle cx="180" cy="180" r="142" stroke="rgba(0,240,255,0.12)" strokeWidth="1" />
                <circle cx="180" cy="180" r={142 / PHI} stroke="rgba(139,92,246,0.16)" strokeWidth="1" strokeDasharray="3 5" />

                {/* Rotating Lissajous curves */}
                <motion.path
                    d={outerCurve}
                    stroke={`url(#${gradId})`}
                    strokeWidth="1.25"
                    strokeOpacity="0.6"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
                    style={{ originX: '180px', originY: '180px' }}
                />
                <motion.path
                    d={innerCurve}
                    stroke="rgba(0,240,255,0.28)"
                    strokeWidth="1"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 88, repeat: Infinity, ease: 'linear' }}
                    style={{ originX: '180px', originY: '180px' }}
                />

                {/* Origin marker */}
                <circle cx="180" cy="180" r="3" fill="#00f0ff" fillOpacity="0.85" />
            </svg>
        </div>
    );
}
