export interface ZigzagShaderConfig {
  /** Noise frequency (higher = more detailed organic cutouts) */
  noiseScale: number;
  /** Domain warp strength for unsymmetric shapes (lower = sharper teeth) */
  warpStrength: number;
  /** Diagonal zigzag tooth frequency */
  zigFreq: number;
  /** Diagonal zigzag tooth amplitude */
  zigAmp: number;
  /** Edge softness (keep ~0.002 for razor-sharp edges without pixel shimmer) */
  feather: number;
  /** Blend balance between FBM noise (0) and diagonal zigzag sweep (1) */
  skew: number;
  /** Cap devicePixelRatio for crisp HiDPI edges at 60fps */
  maxDpr: number;
}

export type DissolveDrawFn = (
  progress: number,
  seed: number,
  rgb: [number, number, number],
  skew: number,
  dir: number,
) => void;

export function hexToRgbNorm(hex: string): [number, number, number] {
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

export function createZigzagDissolveRenderer(
  canvas: HTMLCanvasElement,
  cfg: ZigzagShaderConfig,
): DissolveDrawFn | null {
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
    uniform vec3 u_color;
    uniform float u_skew;
    uniform float u_dir;
    uniform float u_noiseScale;
    uniform float u_warp;
    uniform float u_zigFreq;
    uniform float u_zigAmp;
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

      // Tight domain warp keeps unsymmetric zigzag teeth crisp & graphic
      vec2 warp = vec2(
        fbm(p * 2.6 + vec2(3.1, 1.4)),
        fbm(p * 2.6 + vec2(7.8, 4.9))
      ) - 0.5;
      vec2 q = p + warp * u_warp;

      // Sharp diagonal zigzag sawtooth wave
      float diag = (q.x * u_dir * 0.82 + q.y * -0.56) / max(aspect * 0.72, 0.72);
      float zigRaw = fract((q.y * u_zigFreq + q.x * 0.65 * u_dir) + warp.x * 0.85);
      float zig = abs(zigRaw * 2.0 - 1.0) - 0.5;
      float sweep = clamp(0.5 + diag * 0.55 + zig * u_zigAmp, 0.0, 1.0);

      // Normalized high-contrast FBM noise for asymmetric cut-out shapes
      float n = fbm(q * u_noiseScale);
      float nNorm = clamp((n - 0.24) / 0.56, 0.0, 1.0);

      float field = clamp(mix(nNorm, sweep, u_skew), 0.0, 1.0);
      // Razor-sharp edge (tiny band avoids jagged shimmer without blurring)
      float alpha = smoothstep(u_progress - u_feather, u_progress + u_feather, field);
      gl_FragColor = vec4(u_color, alpha);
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

  const uProgress = gl.getUniformLocation(prog, 'u_progress');
  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uSeed = gl.getUniformLocation(prog, 'u_seed');
  const uColor = gl.getUniformLocation(prog, 'u_color');
  const uSkew = gl.getUniformLocation(prog, 'u_skew');
  const uDir = gl.getUniformLocation(prog, 'u_dir');
  const uNoiseScale = gl.getUniformLocation(prog, 'u_noiseScale');
  const uWarp = gl.getUniformLocation(prog, 'u_warp');
  const uZigFreq = gl.getUniformLocation(prog, 'u_zigFreq');
  const uZigAmp = gl.getUniformLocation(prog, 'u_zigAmp');
  const uFeather = gl.getUniformLocation(prog, 'u_feather');

  return (progress, seed, rgb, skew, dir) => {
    const dpr = Math.min(window.devicePixelRatio || 1, cfg.maxDpr);
    const w = Math.max(1, Math.floor(window.innerWidth * dpr));
    const h = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uProgress, progress);
    gl.uniform2f(uRes, w, h);
    gl.uniform1f(uSeed, seed);
    gl.uniform3f(uColor, rgb[0], rgb[1], rgb[2]);
    gl.uniform1f(uSkew, skew);
    gl.uniform1f(uDir, dir);
    gl.uniform1f(uNoiseScale, cfg.noiseScale);
    gl.uniform1f(uWarp, cfg.warpStrength);
    gl.uniform1f(uZigFreq, cfg.zigFreq);
    gl.uniform1f(uZigAmp, cfg.zigAmp);
    gl.uniform1f(uFeather, cfg.feather);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

export function renderDissolveFallback(
  canvas: HTMLCanvasElement,
  progress: number,
  rgb: [number, number, number],
) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, w, h);
  const alpha = Math.max(0, 1 - progress);
  ctx.fillStyle = `rgba(${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)}, ${alpha})`;
  ctx.fillRect(0, 0, w, h);
}
