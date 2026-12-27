// ─── Preloader / Intro Animation Configuration ───────────────────
// Single source of truth for the first-load WebGL noise-dissolve intro.
// Adjust timing, text, colors, shader softness, or toggle it off here
// without touching Preloader.tsx.

export const preloaderConfig = {
  /** Master toggle to enable or disable the intro animation */
  enabled: true,

  /** Play only once per browser tab session (skips on internal navigation/refresh) */
  showOncePerSession: true,

  /** sessionStorage key used when showOncePerSession is enabled */
  storageKey: 'sultanx_preloader_seen',

  /** Skip animation automatically for users with prefers-reduced-motion: reduce */
  respectReducedMotion: true,

  /** Copy shown across the two stages */
  caption: 'Sultan Alam',
  welcomeText: 'Welcome to my world!',
  showEyes: true,

  /** Visual palette */
  colors: {
    background: '#000000',
    counter: '#eaeaea',
    caption: 'rgba(234, 234, 234, 0.45)',
    welcome: '#ffffff',
  },

  /** Timing controls (in milliseconds) */
  timing: {
    /** Expo-out 0% -> 100% counter duration */
    counterDurationMs: 1050,
    /** How long the eyes + "Welcome to my world!" stay visible before dissolving */
    welcomeDurationMs: 950,
    /** Smooth linear WebGL FBM noise-dissolve duration */
    dissolveDurationMs: 1600,
    /** Fade-out speed for the greeting as the first holes open */
    welcomeFadeOutMs: 450,
  },

  /** WebGL FBM shader tuning */
  shader: {
    /** Noise frequency (higher = smaller/more organic ink holes) */
    noiseScale: 3.1,
    /** Bias toward outer edges opening slightly earlier (0 to 0.5) */
    edgeBias: 0.22,
    /** Softness of each dissolving hole edge */
    feather: 0.035,
    /** Cap devicePixelRatio for smooth 60fps across retina displays */
    maxDpr: 1.5,
  },
};
