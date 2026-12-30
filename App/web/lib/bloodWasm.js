/**
 * Browser loader and zero-copy buffer wrapper for the Blood -> WebAssembly
 * math kernel compiled from /blood/math_kernel.blood to /wasm/math_kernel.wasm.
 */

const WASM_URL = '/wasm/math_kernel.wasm';
let kernelPromise = null;

async function instantiateBloodWasm() {
    if (typeof window === 'undefined' || typeof WebAssembly === 'undefined') {
        return null;
    }

    let instance;
    if (typeof WebAssembly.instantiateStreaming === 'function') {
        try {
            const response = await fetch(WASM_URL);
            if (!response.ok) return null;
            const ct = response.headers.get('content-type') || '';
            if (ct.includes('application/wasm')) {
                ({ instance } = await WebAssembly.instantiateStreaming(response, {}));
            } else {
                const bytes = await response.arrayBuffer();
                ({ instance } = await WebAssembly.instantiate(bytes, {}));
            }
        } catch {
            const response = await fetch(WASM_URL);
            if (!response.ok) return null;
            const bytes = await response.arrayBuffer();
            ({ instance } = await WebAssembly.instantiate(bytes, {}));
        }
    } else {
        const response = await fetch(WASM_URL);
        if (!response.ok) return null;
        const bytes = await response.arrayBuffer();
        ({ instance } = await WebAssembly.instantiate(bytes, {}));
    }

    const exports = instance.exports;
    if (typeof exports.__wasm_call_ctors === 'function') {
        exports.__wasm_call_ctors();
    }

    if (
        !exports.memory ||
        typeof exports.blood_alloc !== 'function' ||
        typeof exports.blood_free !== 'function' ||
        typeof exports.blood_step_particles !== 'function'
    ) {
        return null;
    }

    return {
        exports,
        gaussianFalloff: (distance, sigma) =>
            exports.blood_gaussian_falloff(distance, sigma),
        goldenDamp: (current, target, lambda, dt) =>
            exports.blood_golden_damp(current, target, lambda, dt),
        easeOutQuint: (t) => exports.blood_ease_out_quint(t),
        fibonacciPoint(index, total, radius) {
            const ptr = exports.blood_alloc(24, 16) >>> 0;
            if (!ptr) return null;
            try {
                exports.blood_fibonacci_point(index, total, radius, ptr, ptr + 8, ptr + 16);
                const view = new Float64Array(exports.memory.buffer, ptr, 3);
                return { x: view[0], y: view[1], z: view[2] };
            } finally {
                exports.blood_free(ptr, 24);
            }
        },
        createParticleSession(count) {
            const baseLen = count * 6;
            const stateLen = count * 4;
            const outLen = count * 7;

            const baseBytes = baseLen * 8;
            const stateBytes = stateLen * 8;
            const outBytes = outLen * 8;

            const basePtr = exports.blood_alloc(baseBytes, 16) >>> 0;
            const statePtr = exports.blood_alloc(stateBytes, 16) >>> 0;
            const outPtr = exports.blood_alloc(outBytes, 16) >>> 0;

            if (!basePtr || !statePtr || !outPtr) {
                if (basePtr) exports.blood_free(basePtr, baseBytes);
                if (statePtr) exports.blood_free(statePtr, stateBytes);
                if (outPtr) exports.blood_free(outPtr, outBytes);
                return null;
            }

            let disposed = false;

            const getBase = () => new Float64Array(exports.memory.buffer, basePtr, baseLen);
            const getState = () => new Float64Array(exports.memory.buffer, statePtr, stateLen);
            const getOut = () => new Float64Array(exports.memory.buffer, outPtr, outLen);

            return {
                count,
                writeInitial(particles) {
                    if (disposed) return;
                    const base = getBase();
                    const state = getState();
                    for (let i = 0; i < count; i++) {
                        const p = particles[i];
                        const bi = i * 6;
                        base[bi] = p.bx;
                        base[bi + 1] = p.by;
                        base[bi + 2] = p.bz;
                        base[bi + 3] = p.radius;
                        base[bi + 4] = p.opacity;
                        base[bi + 5] = p.hue;

                        const si = i * 4;
                        state[si] = p.ox;
                        state[si + 1] = p.oy;
                        state[si + 2] = p.phase;
                        state[si + 3] = p.freq;
                    }
                },
                step({
                    elapsed,
                    dt,
                    angleX,
                    angleY,
                    fov,
                    minDepth,
                    cx,
                    cy,
                    mouseX,
                    mouseY,
                    mouseActive,
                    sigma,
                }) {
                    if (disposed) return { visibleCount: 0, buffer: null };
                    const visibleCount =
                        exports.blood_step_particles(
                            count,
                            basePtr,
                            baseLen,
                            statePtr,
                            stateLen,
                            outPtr,
                            outLen,
                            elapsed,
                            dt,
                            angleX,
                            angleY,
                            fov,
                            minDepth,
                            cx,
                            cy,
                            mouseX,
                            mouseY,
                            mouseActive ? 1 : 0,
                            sigma
                        ) >>> 0;

                    return { visibleCount, buffer: getOut() };
                },
                dispose() {
                    if (disposed) return;
                    disposed = true;
                    exports.blood_free(basePtr, baseBytes);
                    exports.blood_free(statePtr, stateBytes);
                    exports.blood_free(outPtr, outBytes);
                },
            };
        },
    };
}

/**
 * Load the Blood Wasm math kernel once per page session.
 * Resolves to null cleanly on failure so callers can fall back to JS math.
 */
export function loadBloodMathKernel() {
    if (!kernelPromise) {
        kernelPromise = instantiateBloodWasm().catch(() => null);
    }
    return kernelPromise;
}
