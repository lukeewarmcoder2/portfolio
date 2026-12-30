import { useId } from 'react';
import { PHI, generateHarmonicWavePath } from '../lib/math';

/**
 * Deterministic harmonic wave divider generated via sine superposition:
 * y(x) = y0 + A1*sin(w1*x) + A2*sin(w2*x + phi).
 */
export default function SectionDivider({ flip = false, seed = 0 }) {
    const gradId = useId();
    const backWave = generateHarmonicWavePath({
        width: 1440,
        height: 96,
        baseY: 54,
        samples: 72,
        harmonics: [
            { amp: 16, freq: 1.0, phase: seed * PHI },
            { amp: 8, freq: 2.0, phase: seed + Math.PI / 4 },
        ],
    });

    const frontLine = generateHarmonicWavePath({
        width: 1440,
        height: 96,
        baseY: 54,
        samples: 72,
        harmonics: [
            { amp: 16, freq: 1.0, phase: seed * PHI },
            { amp: 8, freq: 2.0, phase: seed + Math.PI / 4 },
        ],
        closeToBottom: false,
    });

    return (
        <div
            className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
                flip ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
        >
            <svg
                viewBox="0 0 1440 96"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-10 sm:h-14 md:h-16"
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(0, 240, 255, 0.0)" />
                        <stop offset="28%" stopColor="rgba(0, 240, 255, 0.14)" />
                        <stop offset="55%" stopColor="rgba(139, 92, 246, 0.18)" />
                        <stop offset="82%" stopColor="rgba(236, 72, 153, 0.08)" />
                        <stop offset="100%" stopColor="rgba(0, 240, 255, 0.0)" />
                    </linearGradient>
                </defs>
                <path d={backWave} fill={`url(#${gradId})`} fillOpacity="0.45" />
                <path d={frontLine} stroke={`url(#${gradId})`} strokeWidth="1.25" />
            </svg>
        </div>
    );
}
