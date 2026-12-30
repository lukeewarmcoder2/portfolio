'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { easeOutQuint } from '../lib/math';

export default function AnimatedCounter({
    target,
    duration = 1400,
    suffix = '',
    prefix = '',
    className = '',
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.4 });
    const safeTarget = Number.isFinite(target) ? target : 0;
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView || safeTarget === 0) return undefined;

        const startTime = performance.now();
        let rafId = null;

        const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutQuint(progress);

            if (progress >= 1) {
                setCount(safeTarget);
                return;
            }
            setCount(Math.round(eased * safeTarget));
            rafId = requestAnimationFrame(step);
        };

        rafId = requestAnimationFrame(step);
        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, [isInView, safeTarget, duration]);

    const displayed = safeTarget === 0 ? 0 : count;

    return (
        <span ref={ref} className={`tabular ${className}`}>
            {prefix}
            {displayed}
            {suffix}
        </span>
    );
}
