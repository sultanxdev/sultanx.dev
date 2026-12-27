'use client';

import { preloaderConfig } from '@/config/Preloader';
import React, { useEffect, useRef, useState } from 'react';

interface GLState {
  gl: WebGLRenderingContext;
  uProgress: WebGLUniformLocation | null;
  uRes: WebGLUniformLocation | null;
  uSeed: WebGLUniformLocation | null;
  uScale: WebGLUniformLocation | null;
  uEdgeBias: WebGLUniformLocation | null;
  uFeather: WebGLUniformLocation | null;
}

function hexToRgbNorm(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [0, 0, 0];
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

function initWebGL(
  canvas: HTMLCanvasElement,
  bgRgb: [number, number, number],
): GLState | null {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
  });
  if (!gl) return null;

  const vsSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fsSrc = `
    precision highp float;
    varying vec2 v_uv;
    uniform float u_progress;
    uniform vec2 u_res;
    uniform float u_seed;
    uniform float u_scale;
    uniform float u_edgeBias;
    uniform float u_feather;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7)) + u_seed) * 43758.5453123);
    }

    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float val = 0.0;
      float amp = 0.52;
      for (int i = 0; i < 4; i++) {
        val += amp * vnoise(p);
        p = p * 2.07 + vec2(1.7, 9.2);
        amp *= 0.5;
      }
      return val;
    }

    void main() {
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 p = vec2((v_uv.x - 0.5) * aspect, v_uv.y - 0.5);
      float n = fbm(p * u_scale);
      float nNorm = clamp((n - 0.24) / 0.56, 0.0, 1.0);
      float edge = smoothstep(0.05, 0.92, length(p * vec2(0.8, 1.05)));
      float field = clamp(nNorm * (1.0 - u_edgeBias) + (1.0 - edge) * u_edgeBias, 0.0, 1.0);
      float alpha = smoothstep(u_progress - u_feather, u_progress + u_feather, field);
      gl_FragColor = vec4(${bgRgb[0].toFixed(4)}, ${bgRgb[1].toFixed(4)}, ${bgRgb[2].toFixed(4)}, alpha);
    }
  `;

  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const aPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.useProgram(prog);

  return {
    gl,
    uProgress: gl.getUniformLocation(prog, 'u_progress'),
    uRes: gl.getUniformLocation(prog, 'u_res'),
    uSeed: gl.getUniformLocation(prog, 'u_seed'),
    uScale: gl.getUniformLocation(prog, 'u_scale'),
    uEdgeBias: gl.getUniformLocation(prog, 'u_edgeBias'),
    uFeather: gl.getUniformLocation(prog, 'u_feather'),
  };
}

export default function Preloader() {
  const [done, setDone] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const counterWrapRef = useRef<HTMLDivElement | null>(null);
  const counterNumRef = useRef<HTMLSpanElement | null>(null);
  const welcomeWrapRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!preloaderConfig.enabled) {
      document.documentElement.dataset.preloaderDone = '1';
      setDone(true);
      return;
    }

    const { showOncePerSession, storageKey, respectReducedMotion, timing, shader, colors } =
      preloaderConfig;

    // Skip immediately if already marked done (e.g. via early script or previous route)
    if (document.documentElement.dataset.preloaderDone === '1') {
      setDone(true);
      return;
    }

    if (showOncePerSession) {
      try {
        if (window.sessionStorage.getItem(storageKey) === '1') {
          document.documentElement.dataset.preloaderDone = '1';
          setDone(true);
          return;
        }
      } catch {
        // Ignore storage restrictions
      }
    }

    if (
      respectReducedMotion &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      try {
        if (showOncePerSession) window.sessionStorage.setItem(storageKey, '1');
      } catch {}
      document.documentElement.dataset.preloaderDone = '1';
      setDone(true);
      return;
    }

    const canvas = canvasRef.current;
    const counterWrap = counterWrapRef.current;
    const counterNum = counterNumRef.current;
    const welcomeWrap = welcomeWrapRef.current;
    const overlay = overlayRef.current;

    if (!canvas || !counterWrap || !counterNum || !welcomeWrap || !overlay) {
      document.documentElement.dataset.preloaderDone = '1';
      setDone(true);
      return;
    }

    const bgRgb = hexToRgbNorm(colors.background);
    const glState = initWebGL(canvas, bgRgb);
    const seed = Math.random() * 50;

    // Release solid CSS background now that the canvas covers frame 1
    overlay.style.backgroundColor = 'transparent';

    const renderFrame = (progress: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, shader.maxDpr);
      const w = Math.max(1, Math.floor(window.innerWidth * dpr));
      const h = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      if (glState) {
        const { gl, uProgress, uRes, uSeed, uScale, uEdgeBias, uFeather } = glState;
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uProgress, progress);
        gl.uniform2f(uRes, w, h);
        gl.uniform1f(uSeed, seed);
        gl.uniform1f(uScale, shader.noiseScale);
        gl.uniform1f(uEdgeBias, shader.edgeBias);
        gl.uniform1f(uFeather, shader.feather);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, w, h);
        const alpha = Math.max(0, 1 - progress);
        ctx.fillStyle = `rgba(${Math.round(bgRgb[0] * 255)}, ${Math.round(bgRgb[1] * 255)}, ${Math.round(bgRgb[2] * 255)}, ${alpha})`;
        ctx.fillRect(0, 0, w, h);
      }
    };

    const tCounter = timing.counterDurationMs;
    const tWelcome = timing.welcomeDurationMs;
    const tDissolve = timing.dissolveDurationMs;
    const tTotal = tCounter + tWelcome + tDissolve;
    const start = performance.now();
    let welcomeShown = false;
    let welcomeFaded = false;
    let rafId: number | null = null;

    // Prevent background scroll while intro is active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    renderFrame(-0.05);

    const finish = () => {
      document.body.style.overflow = prevOverflow;
      try {
        if (showOncePerSession) window.sessionStorage.setItem(storageKey, '1');
      } catch {}
      document.documentElement.dataset.preloaderDone = '1';
      setDone(true);
    };

    const tick = (now: number) => {
      const elapsed = now - start;

      if (elapsed < tCounter) {
        const t = elapsed / tCounter;
        const eased = t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
        counterNum.textContent = `${Math.round(eased * 100)}%`;
        renderFrame(-0.05);
      } else if (elapsed < tCounter + tWelcome) {
        if (!welcomeShown) {
          welcomeShown = true;
          counterNum.textContent = '100%';
          counterWrap.style.opacity = '0';
          counterWrap.style.transform = 'translate3d(0, -14px, 0)';
          welcomeWrap.style.opacity = '1';
          welcomeWrap.style.transform = 'translate3d(0, 0, 0) scale(1)';
        }
        renderFrame(-0.05);
      } else if (elapsed < tTotal) {
        if (!welcomeFaded) {
          welcomeFaded = true;
          // Allow underlying page interactions as the screen opens
          overlay.style.pointerEvents = 'none';
          document.body.style.overflow = prevOverflow;
          welcomeWrap.style.transition = `opacity ${timing.welcomeFadeOutMs}ms ease, transform ${timing.welcomeFadeOutMs + 100}ms cubic-bezier(0.4, 0, 0.2, 1)`;
          welcomeWrap.style.opacity = '0';
          welcomeWrap.style.transform = 'translate3d(0, -8px, 0) scale(1.015)';
        }
        const dt = (elapsed - tCounter - tWelcome) / tDissolve;
        renderFrame(dt * 1.05);
      } else {
        finish();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (!preloaderConfig.enabled || done) {
    return null;
  }

  return (
    <div
      id="site-preloader"
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[140] select-none"
      style={{ backgroundColor: preloaderConfig.colors.background }}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 block size-full"
      />

      {/* Stage 1: Expo-out Counter */}
      <div
        ref={counterWrapRef}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center transition-[opacity,transform] duration-[400ms] ease-out"
        style={{ opacity: 1, transform: 'translate3d(0, 0, 0)' }}
      >
        <span
          ref={counterNumRef}
          className="text-[clamp(2.2rem,5.8vw,3.8rem)] leading-none font-medium tracking-[-0.04em] tabular-nums"
          style={{ color: preloaderConfig.colors.counter }}
        >
          0%
        </span>
        {preloaderConfig.caption && (
          <span
            className="mt-2.5 font-mono text-[10px] tracking-[0.18em] uppercase"
            style={{ color: preloaderConfig.colors.caption }}
          >
            {preloaderConfig.caption}
          </span>
        )}
      </div>

      {/* Stage 2: Eyes + Welcome Message */}
      <div
        ref={welcomeWrapRef}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 transition-[opacity,transform] duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ opacity: 0, transform: 'translate3d(0, 14px, 0) scale(0.97)' }}
      >
        {preloaderConfig.showEyes && (
          <svg
            viewBox="0 0 64 44"
            fill="none"
            className="h-10 w-[58px] drop-shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
            aria-hidden="true"
          >
            <g className="preloader-eye">
              <ellipse cx="18" cy="22" rx="13" ry="18" fill="#ffffff" />
              <circle className="preloader-pupil" cx="20" cy="24" r="6.2" fill="#09090b" />
            </g>
            <g className="preloader-eye">
              <ellipse cx="46" cy="22" rx="13" ry="18" fill="#ffffff" />
              <circle className="preloader-pupil" cx="44" cy="24" r="6.2" fill="#09090b" />
            </g>
          </svg>
        )}
        <p
          className="m-0 text-center text-[clamp(1.35rem,3.2vw,2.05rem)] font-bold tracking-[-0.025em]"
          style={{ color: preloaderConfig.colors.welcome }}
        >
          {preloaderConfig.welcomeText}
        </p>
      </div>
    </div>
  );
}
