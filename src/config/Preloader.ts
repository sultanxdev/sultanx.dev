// ─── Preloader & Theme Dissolve Configuration ─────────────────────
// Single source of truth for both the first-load intro animation and the
// Light/Dark theme switch WebGL zigzag dissolve.
// Adjust timing, copy, colors, sharpness, or toggle features off here.

export const preloaderConfig = {
  /** Master toggle to enable or disable the first-load intro */
  enabled: true,

  /** Play only once per browser tab session (skips on internal navigation / back-forward) */
  showOncePerSession: true,

  /** Also replay when the visitor explicitly reloads the page (F5 / refresh) */
  showOnReload: true,

  /** sessionStorage key used when showOncePerSession is enabled */
  storageKey: 'sultanx_preloader_seen',

  /** Skip animation automatically for users with prefers-reduced-motion: reduce */
  respectReducedMotion: true,

  /** Copy shown across the two stages */
  caption: 'Sultan Alam',
  welcomeText: 'Welcome to my world!',
  showEyes: true,

  /**
   * Preloader color mode:
   * - 'invert': Light site -> Black preloader, Dark site -> White preloader
   * - 'fixed':  Always use the universal `fixed` color regardless of site theme
   */
  colorMode: 'invert' as 'invert' | 'fixed',

  /** Universal preloader colors used when colorMode is set to 'fixed' */
  fixed: {
    background: '#0a0a0a',
    text: '#fafafa',
    caption: '#a1a1aa',
  },

  /** Site theme backgrounds (used for 'invert' preloader & Light <-> Dark switch) */
  colors: {
    lightBackground: '#ffffff',
    lightText: '#09090b',
    lightCaption: '#71717a',
    darkBackground: '#0a0a0a',
    darkText: '#fafafa',
    darkCaption: '#a1a1aa',
  },

  /** Preloader timing controls (in milliseconds) */
  timing: {
    /** Expo-out 0% -> 100% counter duration */
    counterDurationMs: 1050,
    /** How long the eyes + "Welcome to my world!" stay visible before dissolving */
    welcomeDurationMs: 950,
    /** Smooth linear sharp zigzag dissolve duration */
    dissolveDurationMs: 1600,
    /** Fade-out speed for the greeting as the first cutouts open */
    welcomeFadeOutMs: 450,
  },

  /** Shared WebGL sharp unsymmetric zigzag shader tuning */
  shader: {
    /** Noise frequency (higher = tighter organic cutouts) */
    noiseScale: 3.8,
    /** Domain warp strength (lower = sharper, more graphic zigzag teeth) */
    warpStrength: 0.22,
    /** Diagonal zigzag tooth frequency */
    zigFreq: 5.0,
    /** Diagonal zigzag tooth amplitude */
    zigAmp: 0.34,
    /** Edge sharpness (~0.002 = razor-sharp without jagged shimmer) */
    feather: 0.002,
    /** Blend balance for preloader (0 = pure noise, 1 = pure diagonal zigzag) */
    skew: 0.48,
    /** Cap devicePixelRatio for crisp HiDPI edges at 60fps */
    maxDpr: 2,
  },

  /** Theme switcher (Light <-> Dark) dissolve settings */
  themeTransition: {
    enabled: true,
    /** Dissolve duration when toggling Light <-> Dark */
    durationMs: 980,
    /** Slightly stronger diagonal zigzag sweep for theme flips */
    skew: 0.56,
  },
};
