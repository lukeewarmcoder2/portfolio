'use client';

import { useEffect, useRef } from 'react';
import {
    TAU,
    damp,
    fibonacciSpherePoint,
    gaussianFalloff,
    project3D,
    rotateX,
    rotateY,
} from '../lib/math';
import { loadBloodMathKernel } from '../lib/bloodWasm';

/**
 * 3D Fibonacci-sphere particle webbing powered by Blood -> WebAssembly
 * (compiled from /blood/math_kernel.blood to /wasm/math_kernel.wasm),
 * with automatic fallback to equivalent JS math in lib/math.js.
 */
export default function ParticleBackground() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        if (!ctx) return undefined;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (reducedMotion.matches) return undefined;

        let width = 0;
        let height = 0;
        let cx = 0;
        let cy = 0;
        let dpr = 1;
        let particles = [];
        let projectedPool = [];
        let rafId = null;
        let lastTime = performance.now();
        let paused = false;
        let disposed = false;

        let wasmKernel = null;
        let wasmSession = null;

        const mouse = { x: -9999, y: -9999, active: false };
        const camera = { rotX: 0, rotY: 0, targetX: 0, targetY: 0, driftY: 0 };

        const fov = 560;
        const minDepth = 90;
        const connectionDist = 148;
        const sigma = 115;

        canvas.dataset.engine = 'js-fallback';

        const rebuildWasmSession = () => {
            if (wasmSession) {
                wasmSession.dispose();
                wasmSession = null;
            }
            if (!wasmKernel || particles.length === 0) return;

            const session = wasmKernel.createParticleSession(particles.length);
            if (!session) return;
            session.writeInitial(particles);
            wasmSession = session;
            canvas.dataset.engine = 'blood-wasm';
        };

        const initParticles = () => {
            const areaCount = Math.floor((width * height) / 14500);
            const count = Math.min(Math.max(areaCount, 54), 108);
            const baseRadius = Math.max(width, height) * 0.44;

            particles = Array.from({ length: count }, (_, i) => {
                const shellScale = 0.72 + ((i * 0.6180339887) % 1) * 0.68;
                const pt =
                    (wasmKernel && wasmKernel.fibonacciPoint(i, count, baseRadius * shellScale)) ||
                    fibonacciSpherePoint(i, count, baseRadius * shellScale);
                return {
                    bx: pt.x,
                    by: pt.y * 0.72,
                    bz: pt.z,
                    ox: 0,
                    oy: 0,
                    radius: 1.2 + ((i * 0.381966) % 1) * 1.4,
                    opacity: 0.28 + ((i * 0.6180339) % 1) * 0.45,
                    hue: 184 + ((i * 19) % 92),
                    phase: i * 0.73,
                    freq: 0.6 + ((i * 0.236) % 0.9),
                };
            });

            projectedPool = Array.from({ length: count }, () => ({
                sx: 0,
                sy: 0,
                scale: 1,
                z: 0,
                opacity: 0,
                radius: 1,
                hue: 200,
            }));

            rebuildWasmSession();
        };

        const resize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            cx = width / 2;
            cy = height / 2;

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            initParticles();
        };

        const onMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            mouse.active = true;
            camera.targetX = ((e.clientY - cy) / height) * 0.28;
            camera.targetY = ((e.clientX - cx) / width) * 0.34;
        };

        const onMouseLeave = () => {
            mouse.active = false;
            camera.targetX = 0;
            camera.targetY = 0;
        };

        const onVisibility = () => {
            paused = document.hidden;
            if (!paused && !disposed) {
                lastTime = performance.now();
                rafId = requestAnimationFrame(draw);
            } else if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        };

        const stepWithJs = (elapsed, dt, angleX, angleY) => {
            let visible = 0;
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                const breathe = 1 + Math.sin(elapsed * p.freq + p.phase) * 0.035;
                let x = p.bx * breathe + p.ox;
                let y = p.by * breathe + p.oy;
                let z = p.bz * breathe;

                const ry = rotateY(x, z, angleY);
                x = ry.x;
                z = ry.z;
                const rx = rotateX(y, z, angleX);
                y = rx.y;
                z = rx.z;

                const proj = project3D(x, y, z, fov, cx, cy, minDepth);
                if (!proj) {
                    p.ox = damp(p.ox, 0, 2.5, dt);
                    p.oy = damp(p.oy, 0, 2.5, dt);
                    continue;
                }

                if (mouse.active) {
                    const dx = proj.x - mouse.x;
                    const dy = proj.y - mouse.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist > 0.001 && dist < sigma * 2.4) {
                        const falloff = gaussianFalloff(dist, sigma);
                        const push = falloff * 58;
                        p.ox = damp(p.ox, (dx / dist) * push, 6, dt);
                        p.oy = damp(p.oy, (dy / dist) * push, 6, dt);
                    } else {
                        p.ox = damp(p.ox, 0, 2.2, dt);
                        p.oy = damp(p.oy, 0, 2.2, dt);
                    }
                } else {
                    p.ox = damp(p.ox, 0, 2.2, dt);
                    p.oy = damp(p.oy, 0, 2.2, dt);
                }

                const pulse = 0.8 + 0.2 * Math.sin(elapsed * (p.freq * 1.4) + p.phase);
                const depthFade = Math.min(1.15, Math.max(0.22, proj.scale));
                const slot = projectedPool[visible++];
                slot.sx = proj.x;
                slot.sy = proj.y;
                slot.scale = proj.scale;
                slot.z = z;
                slot.opacity = p.opacity * pulse * depthFade;
                slot.radius = Math.max(0.7, p.radius * proj.scale);
                slot.hue = p.hue;
            }
            return visible;
        };

        const stepWithBloodWasm = (elapsed, dt, angleX, angleY) => {
            try {
                const { visibleCount, buffer } = wasmSession.step({
                    elapsed,
                    dt,
                    angleX,
                    angleY,
                    fov,
                    minDepth,
                    cx,
                    cy,
                    mouseX: mouse.x,
                    mouseY: mouse.y,
                    mouseActive: mouse.active,
                    sigma,
                });
                if (!buffer) return -1;

                for (let i = 0; i < visibleCount; i++) {
                    const oi = i * 7;
                    const slot = projectedPool[i];
                    slot.sx = buffer[oi];
                    slot.sy = buffer[oi + 1];
                    slot.scale = buffer[oi + 2];
                    slot.z = buffer[oi + 3];
                    slot.opacity = buffer[oi + 4];
                    slot.radius = buffer[oi + 5];
                    slot.hue = buffer[oi + 6];
                }
                return visibleCount;
            } catch {
                // On any escaping Wasm trap, Blood instances retire; fall back safely to JS.
                if (wasmSession) {
                    wasmSession.dispose();
                    wasmSession = null;
                }
                wasmKernel = null;
                canvas.dataset.engine = 'js-fallback';
                return -1;
            }
        };

        const draw = (now) => {
            if (paused || disposed) return;

            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            const elapsed = now * 0.001;

            ctx.clearRect(0, 0, width, height);

            camera.driftY += dt * 0.055;
            const dampFn = wasmKernel ? wasmKernel.goldenDamp : damp;
            camera.rotX = dampFn(camera.rotX, camera.targetX, 3.2, dt);
            camera.rotY = dampFn(camera.rotY, camera.targetY, 3.2, dt);

            const angleY = camera.rotY + camera.driftY;
            const angleX = camera.rotX + Math.sin(elapsed * 0.2) * 0.06;

            let visibleCount = -1;
            if (wasmSession) {
                visibleCount = stepWithBloodWasm(elapsed, dt, angleX, angleY);
            }
            if (visibleCount < 0) {
                visibleCount = stepWithJs(elapsed, dt, angleX, angleY);
            }

            // Painter's depth order (far -> near) over active slice
            const projected = projectedPool.slice(0, visibleCount);
            projected.sort((a, b) => b.z - a.z);

            const maxDistSq = connectionDist * connectionDist;
            ctx.lineCap = 'round';
            for (let i = 0; i < projected.length; i++) {
                const a = projected[i];
                for (let j = i + 1; j < projected.length; j++) {
                    const b = projected[j];
                    const dx = a.sx - b.sx;
                    const dy = a.sy - b.sy;
                    const distSq = dx * dx + dy * dy;
                    if (distSq >= maxDistSq) continue;

                    const norm = 1 - distSq / maxDistSq;
                    const alpha = norm * norm * Math.min(a.opacity, b.opacity) * 0.52;
                    if (alpha < 0.015) continue;

                    const avgHue = (a.hue + b.hue) * 0.5;
                    ctx.beginPath();
                    ctx.moveTo(a.sx, a.sy);
                    ctx.lineTo(b.sx, b.sy);
                    ctx.strokeStyle = `hsla(${avgHue}, 86%, 68%, ${alpha})`;
                    ctx.lineWidth = Math.max(0.45, ((a.scale + b.scale) * 0.5) * 0.9);
                    ctx.stroke();
                }
            }

            for (let i = 0; i < projected.length; i++) {
                const p = projected[i];
                if (p.sx < -40 || p.sx > width + 40 || p.sy < -40 || p.sy > height + 40) continue;

                ctx.beginPath();
                ctx.arc(p.sx, p.sy, p.radius * 3.4, 0, TAU);
                ctx.fillStyle = `hsla(${p.hue}, 92%, 68%, ${p.opacity * 0.14})`;
                ctx.fill();

                ctx.beginPath();
                ctx.arc(p.sx, p.sy, p.radius, 0, TAU);
                ctx.fillStyle = `hsla(${p.hue}, 100%, 82%, ${Math.min(0.95, p.opacity * 1.1)})`;
                ctx.fill();
            }

            rafId = requestAnimationFrame(draw);
        };

        resize();
        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', onMouseMove, { passive: true });
        document.addEventListener('mouseleave', onMouseLeave);
        document.addEventListener('visibilitychange', onVisibility);
        rafId = requestAnimationFrame(draw);

        loadBloodMathKernel().then((kernel) => {
            if (disposed || !kernel) return;
            wasmKernel = kernel;
            rebuildWasmSession();
        });

        return () => {
            disposed = true;
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseleave', onMouseLeave);
            document.removeEventListener('visibilitychange', onVisibility);
            if (rafId !== null) cancelAnimationFrame(rafId);
            if (wasmSession) {
                wasmSession.dispose();
                wasmSession = null;
            }
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none"
            style={{ opacity: 0.72 }}
            aria-hidden="true"
        />
    );
}
