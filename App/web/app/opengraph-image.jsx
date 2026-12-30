import { ImageResponse } from 'next/og';

export const alt = 'Ayushman Dixit — Full-Stack & AI Builder';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '64px 72px',
                    background:
                        'radial-gradient(circle at 80% 20%, rgba(139,92,246,0.28), transparent 45%), radial-gradient(circle at 20% 80%, rgba(0,240,255,0.22), transparent 50%), #030712',
                    color: '#f8fafc',
                    fontFamily: 'system-ui, sans-serif',
                    border: '1px solid rgba(255,255,255,0.08)',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            color: '#00f0ff',
                            fontSize: 22,
                            letterSpacing: 2,
                        }}
                    >
                        <div
                            style={{
                                width: 12,
                                height: 12,
                                borderRadius: 999,
                                background: '#00f0ff',
                            }}
                        />
                        <span>lukeewarmcoder2</span>
                    </div>
                    <div
                        style={{
                            fontSize: 20,
                            color: '#94a3b8',
                        }}
                    >
                        IILM University · Delhi, India
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div
                        style={{
                            fontSize: 82,
                            fontWeight: 700,
                            lineHeight: 1.0,
                            letterSpacing: -2,
                            background: 'linear-gradient(120deg, #ffffff 0%, #38bdf8 55%, #8b5cf6 100%)',
                            backgroundClip: 'text',
                            color: 'transparent',
                        }}
                    >
                        Ayushman Dixit
                    </div>
                    <div
                        style={{
                            fontSize: 32,
                            color: '#cbd5e1',
                            maxWidth: 880,
                            lineHeight: 1.3,
                        }}
                    >
                        Full-Stack &amp; AI Builder — LLM Assistants, Computer Vision, and Math-Driven Web Systems
                    </div>
                </div>

                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        paddingTop: '24px',
                        fontSize: 20,
                        color: '#64748b',
                    }}
                >
                    <span>Python · PyTorch · OpenCV · Next.js · TypeScript · C++</span>
                    <span style={{ color: '#00f0ff' }}>φ = 1.618</span>
                </div>
            </div>
        ),
        size
    );
}
