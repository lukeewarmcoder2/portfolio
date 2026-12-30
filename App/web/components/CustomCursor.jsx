'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { damp } from '../lib/math';

const QUERY = '(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)';

function subscribeFinePointer(callback) {
    const mq = window.matchMedia(QUERY);
    mq.addEventListener('change', callback);
    return () => mq.removeEventListener('change', callback);
}

function getFinePointerSnapshot() {
    return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
    return false;
}

/**
 * Subtle precision cursor for fine-pointer desktop devices.
 * Uses useSyncExternalStore for hydration safety and frame-rate independent
 * exponential damping with zero React re-renders per frame.
 */
export default function CustomCursor() {
    const enabled = useSyncExternalStore(
        subscribeFinePointer,
        getFinePointerSnapshot,
        getServerSnapshot
    );
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        if (!enabled) return undefined;

        let mx = -100;
        let my = -100;
        let rx = -100;
        let ry = -100;
        let isHoveringInteractive = false;
        let isVisible = false;
        let lastTime = performance.now();
        let rafId = null;

        const syncOpacity = () => {
            const o = isVisible ? '1' : '0';
            if (dotRef.current) dotRef.current.style.opacity = o;
            if (ringRef.current) ringRef.current.style.opacity = o;
        };

        const onMove = (e) => {
            mx = e.clientX;
            my = e.clientY;
            if (!isVisible) {
                isVisible = true;
                rx = mx;
                ry = my;
                syncOpacity();
            }
            const target = e.target;
            isHoveringInteractive = Boolean(
                target && target.closest && target.closest('a, button, input, textarea, [role="button"]')
            );
        };

        const onLeave = () => {
            isVisible = false;
            syncOpacity();
        };

        const tick = (now) => {
            const dt = (now - lastTime) / 1000;
            lastTime = now;

            rx = damp(rx, mx, 11, dt);
            ry = damp(ry, my, 11, dt);

            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
            }
            if (ringRef.current) {
                const scale = isHoveringInteractive ? 1.45 : 1;
                ringRef.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${scale})`;
            }

            rafId = requestAnimationFrame(tick);
        };

        window.addEventListener('mousemove', onMove, { passive: true });
        document.addEventListener('mouseleave', onLeave);
        rafId = requestAnimationFrame(tick);

        return () => {
            window.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseleave', onLeave);
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <>
            <div
                ref={dotRef}
                className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full"
                style={{
                    width: 6,
                    height: 6,
                    background: '#00f0ff',
                    opacity: 0,
                    transition: 'opacity 0.25s ease',
                    mixBlendMode: 'screen',
                }}
                aria-hidden="true"
            />
            <div
                ref={ringRef}
                className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full"
                style={{
                    width: 36,
                    height: 36,
                    border: '1px solid rgba(0, 240, 255, 0.35)',
                    background: 'radial-gradient(circle, rgba(0,240,255,0.12) 0%, transparent 72%)',
                    opacity: 0,
                    transition: 'opacity 0.25s ease',
                    mixBlendMode: 'screen',
                }}
                aria-hidden="true"
            />
        </>
    );
}
