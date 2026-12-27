'use client';

import { preloaderConfig } from '@/config/Preloader';
import {
  createZigzagDissolveRenderer,
  hexToRgbNorm,
  renderDissolveFallback,
} from '@/lib/zigzagDissolve';
import React, { useEffect, useRef, useState } from 'react';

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

    const {
      showOncePerSession,
      showOnReload,
      storageKey,
      respectReducedMotion,
      timing,
      shader,
      colors,
    } = preloaderConfig;

    if (document.documentElement.dataset.preloaderDone === '1') {
      setDone(true);
      return;
    }

    const navEntry = window.performance?.getEntriesByType?.(
      'navigation',
    )?.[0] as PerformanceNavigationTiming | undefined;
    const isReload = navEntry?.type === 'reload';

    if (showOncePerSession && !(showOnReload && isReload)) {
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

    const isSiteDark = document.documentElement.classList.contains('dark');
    const isFixed = preloaderConfig.colorMode === 'fixed';

    // 'invert' => light site gets dark preloader, dark site gets light preloader
    const bgHex = isFixed
      ? preloaderConfig.fixed.background
      : isSiteDark
        ? colors.lightBackground
        : colors.darkBackground;

    const activeRgb = hexToRgbNorm(bgHex);
    const dir = isSiteDark ? 1.0 : -1.0;
    const draw = createZigzagDissolveRenderer(canvas, shader);
    const seed = Math.random() * 50;

    // Release solid CSS background now that the WebGL canvas covers frame 1
    overlay.style.backgroundColor = 'transparent';

    const renderFrame = (progress: number) => {
      if (draw) {
        draw(progress, seed, activeRgb, shader.skew, dir);
      } else {
        renderDissolveFallback(canvas, progress, activeRgb);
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
          overlay.style.pointerEvents = 'none';
          document.body.style.overflow = prevOverflow;
          welcomeWrap.style.transition = `opacity ${timing.welcomeFadeOutMs}ms ease, transform ${timing.welcomeFadeOutMs + 100}ms cubic-bezier(0.4, 0, 0.2, 1)`;
          welcomeWrap.style.opacity = '0';
          welcomeWrap.style.transform = 'translate3d(0, -8px, 0) scale(1.015)';
        }
        const dt = (elapsed - tCounter - tWelcome) / tDissolve;
        renderFrame(-0.04 + dt * 1.12);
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

  const isFixed = preloaderConfig.colorMode === 'fixed';
  const fixedRgb = hexToRgbNorm(preloaderConfig.fixed.background);
  const fixedLuminance =
    0.299 * fixedRgb[0] + 0.587 * fixedRgb[1] + 0.114 * fixedRgb[2];
  const fixedIsLight = fixedLuminance > 0.55;

  return (
    <div
      id="site-preloader"
      ref={overlayRef}
      aria-hidden="true"
      data-color-mode={preloaderConfig.colorMode}
      data-fixed-tone={isFixed ? (fixedIsLight ? 'light' : 'dark') : undefined}
      className={
        isFixed
          ? 'fixed inset-0 z-[140] select-none bg-[var(--pl-fixed-bg)] text-[var(--pl-fixed-fg)]'
          : 'fixed inset-0 z-[140] select-none bg-[var(--pl-bg-dark)] text-[var(--pl-fg-dark)] dark:bg-[var(--pl-bg-light)] dark:text-[var(--pl-fg-light)]'
      }
      style={
        {
          '--pl-fixed-bg': preloaderConfig.fixed.background,
          '--pl-fixed-fg': preloaderConfig.fixed.text,
          '--pl-fixed-cap': preloaderConfig.fixed.caption,
          '--pl-bg-light': preloaderConfig.colors.lightBackground,
          '--pl-fg-light': preloaderConfig.colors.lightText,
          '--pl-cap-light': preloaderConfig.colors.lightCaption,
          '--pl-bg-dark': preloaderConfig.colors.darkBackground,
          '--pl-fg-dark': preloaderConfig.colors.darkText,
          '--pl-cap-dark': preloaderConfig.colors.darkCaption,
        } as React.CSSProperties
      }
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
        >
          0%
        </span>
        {preloaderConfig.caption && (
          <span
            className={
              isFixed
                ? 'mt-2.5 font-mono text-[10px] tracking-[0.18em] text-[var(--pl-fixed-cap)] uppercase'
                : 'mt-2.5 font-mono text-[10px] tracking-[0.18em] text-[var(--pl-cap-dark)] uppercase dark:text-[var(--pl-cap-light)]'
            }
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
            className="preloader-eyes h-10 w-[58px]"
            aria-hidden="true"
          >
            <g className="preloader-eye">
              <ellipse className="preloader-sclera" cx="18" cy="22" rx="13" ry="18" />
              <circle className="preloader-pupil" cx="20" cy="24" r="6.2" fill="#09090b" />
            </g>
            <g className="preloader-eye">
              <ellipse className="preloader-sclera" cx="46" cy="22" rx="13" ry="18" />
              <circle className="preloader-pupil" cx="44" cy="24" r="6.2" fill="#09090b" />
            </g>
          </svg>
        )}
        <p className="m-0 text-center text-[clamp(1.35rem,3.2vw,2.05rem)] font-bold tracking-[-0.025em]">
          {preloaderConfig.welcomeText}
        </p>
      </div>
    </div>
  );
}
