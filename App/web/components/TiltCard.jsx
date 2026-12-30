'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { computeTilt } from '../lib/math';

/**
 * Radial-clamped 3D perspective card with directional specular highlight.
 */
export default function TiltCard({
    children,
    className = '',
    glowColor = 'rgba(0, 240, 255, 0.14)',
    maxDeg = 6,
}) {
    const ref = useRef(null);
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
    const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

    const handleMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const nx = (x - 0.5) * 2;
        const ny = (y - 0.5) * 2;
        const { rotateX, rotateY } = computeTilt(nx, ny, maxDeg);

        setTilt({ rotateX, rotateY });
        setGlow({ x: x * 100, y: y * 100, active: true });
    };

    const handleLeave = () => {
        setTilt({ rotateX: 0, rotateY: 0 });
        setGlow((prev) => ({ ...prev, active: false }));
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
            style={{
                perspective: 900,
                transformStyle: 'preserve-3d',
            }}
            animate={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
            }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className={`relative rounded-2xl ${className}`}
        >
            <div
                className="absolute inset-0 rounded-2xl pointer-events-none z-10 transition-opacity duration-300"
                style={{
                    opacity: glow.active ? 1 : 0,
                    background: `radial-gradient(360px circle at ${glow.x}% ${glow.y}%, ${glowColor}, transparent 65%)`,
                }}
                aria-hidden="true"
            />
            {children}
        </motion.div>
    );
}
