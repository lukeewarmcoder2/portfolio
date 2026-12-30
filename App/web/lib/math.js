/**
 * Core mathematical utilities powering layout proportions, physics,
 * 3D projection, harmonic geometry, and data apportionment across the portfolio.
 */

export const PHI = (1 + Math.sqrt(5)) / 2; // 1.6180339887...
export const INV_PHI = PHI - 1; // 0.6180339887...
export const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // ~137.507764° in radians
export const TAU = Math.PI * 2;
export const FIBONACCI = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];

/** Clamp x into [min, max]. */
export function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

/** Linear interpolation between a and b at parameter t. */
export function lerp(a, b, t) {
    return a + (b - a) * t;
}

/**
 * Frame-rate independent exponential damping toward target.
 * lambda controls responsiveness; dt is elapsed time in seconds.
 */
export function damp(current, target, lambda, dt) {
    const safeDt = clamp(dt, 0, 0.1);
    return lerp(current, target, 1 - Math.exp(-lambda * safeDt));
}

/** Quintic ease-out curve: f(t) = 1 - (1 - t)^5. */
export function easeOutQuint(t) {
    const u = 1 - clamp(t, 0, 1);
    return 1 - u * u * u * u * u;
}

/** Exponential ease-out curve approaching 1 asymptotically. */
export function easeOutExpo(t) {
    const c = clamp(t, 0, 1);
    return c === 1 ? 1 : 1 - Math.pow(2, -10 * c);
}

/** Modular scale value: base * ratio^step. */
export function modularScale(step, base = 16, ratio = PHI) {
    return base * Math.pow(ratio, step);
}

/**
 * Gaussian radial falloff: g(r) = exp(-r^2 / (2 * sigma^2)).
 * Used for smooth, continuous cursor repulsion without hard edge pops.
 */
export function gaussianFalloff(distance, sigma) {
    if (sigma <= 0) return 0;
    return Math.exp(-(distance * distance) / (2 * sigma * sigma));
}

/**
 * Uniform point distribution on a sphere of radius R using the golden-angle spiral.
 * Minimizes clustering compared to random lat/lon sampling.
 */
export function fibonacciSpherePoint(index, total, radius = 1) {
    const safeTotal = Math.max(total, 1);
    const y = 1 - (index / Math.max(safeTotal - 1, 1)) * 2; // [-1, 1]
    const radial = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = GOLDEN_ANGLE * index;

    return {
        x: Math.cos(theta) * radial * radius,
        y: y * radius,
        z: Math.sin(theta) * radial * radius,
    };
}

/** Rotate (y, z) around the X-axis by angle radians. */
export function rotateX(y, z, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
        y: y * cos - z * sin,
        z: y * sin + z * cos,
    };
}

/** Rotate (x, z) around the Y-axis by angle radians. */
export function rotateY(x, z, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
        x: x * cos + z * sin,
        z: -x * sin + z * cos,
    };
}

/**
 * Perspective projection with explicit near-plane culling.
 * Returns null when a vertex falls behind the near plane (prevents division by zero
 * and negative-scale inversions).
 */
export function project3D(x, y, z, fov, cx, cy, minDepth = 60) {
    const depth = fov + z;
    if (depth <= minDepth) return null;
    const scale = fov / depth;
    return {
        x: x * scale + cx,
        y: y * scale + cy,
        scale,
        depth,
    };
}

/**
 * Compute radial-clamped 3D tilt angles from normalized card pointer coords [-1, 1].
 * Clamping the vector to the unit disk keeps diagonal corner tilts bounded to maxDeg.
 */
export function computeTilt(nx, ny, maxDeg = 7) {
    const rawMag = Math.hypot(nx, ny);
    const mag = Math.min(rawMag, 1);
    const scale = rawMag > 1 ? 1 / rawMag : 1;
    const cx = nx * scale;
    const cy = ny * scale;

    return {
        rotateX: -cy * maxDeg,
        rotateY: cx * maxDeg,
        angleRad: Math.atan2(cy, cx),
        magnitude: mag,
    };
}

/**
 * Generate a smooth SVG path from a superposition of harmonic sine waves:
 * y(x) = baseY + sum(A_i * sin(freq_i * TAU * x / width + phase_i)).
 */
export function generateHarmonicWavePath({
    width = 1440,
    height = 100,
    baseY = 58,
    samples = 64,
    harmonics = [
        { amp: 18, freq: 1.5, phase: 0 },
        { amp: 7, freq: 3.0, phase: Math.PI / 3 },
    ],
    closeToBottom = true,
} = {}) {
    const points = [];
    for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const x = t * width;
        let y = baseY;
        for (const h of harmonics) {
            y += h.amp * Math.sin(h.freq * TAU * t + (h.phase || 0));
        }
        points.push({ x, y: clamp(y, 2, height - 2) });
    }

    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const midX = (prev.x + curr.x) / 2;
        const midY = (prev.y + curr.y) / 2;
        d += ` Q ${prev.x.toFixed(1)} ${prev.y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
    }
    const last = points[points.length - 1];
    d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;

    if (closeToBottom) {
        d += ` L ${width} ${height} L 0 ${height} Z`;
    }
    return d;
}

/**
 * Generate a closed Lissajous curve SVG path:
 * x(t) = cx + rx * sin(a * t + delta), y(t) = cy + ry * sin(b * t).
 */
export function generateLissajousPath({
    cx = 160,
    cy = 160,
    rx = 120,
    ry = 120 / PHI,
    a = 3,
    b = 2,
    delta = Math.PI / 2,
    samples = 180,
} = {}) {
    const parts = [];
    for (let i = 0; i <= samples; i++) {
        const t = (i / samples) * TAU;
        const x = cx + rx * Math.sin(a * t + delta);
        const y = cy + ry * Math.sin(b * t);
        parts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    parts.push('Z');
    return parts.join(' ');
}

/**
 * Hamilton (Largest Remainder) method for integer percentage apportionment.
 * Guarantees that non-empty positive counts sum cleanly to exactly 100%.
 */
export function largestRemainderPercentages(entries) {
    const positive = entries.filter((e) => e.count > 0);
    const total = positive.reduce((sum, e) => sum + e.count, 0);
    if (total === 0) return [];

    const exact = positive.map((e, idx) => {
        const raw = (e.count / total) * 100;
        const floored = Math.floor(raw);
        return {
            ...e,
            idx,
            percentage: floored,
            remainder: raw - floored,
        };
    });

    let deficit = 100 - exact.reduce((sum, e) => sum + e.percentage, 0);
    const byRemainder = [...exact].sort((a, b) => b.remainder - a.remainder);
    for (let i = 0; i < byRemainder.length && deficit > 0; i++) {
        byRemainder[i].percentage += 1;
        deficit -= 1;
    }

    return exact
        .sort((a, b) => b.count - a.count)
        .map(({ name, count, percentage }) => ({ name, count, percentage }));
}

/** Calculate exact golden-ratio split widths [major, minor] for a given total. */
export function goldenSplit(total) {
    const major = total * INV_PHI;
    return [major, total - major];
}
