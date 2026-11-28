"use client";

import React, { useEffect, useRef } from "react";

interface InteractiveShaderHeroCanvasProps {
  title: string;
  subtitle: string;
  badgeText?: string;
  ctaLabel?: string;
  secondaryLabel?: string;
  onCtaClick?: () => void;
}

const VERTEX_SHADER = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

/* Domain-warped FBM liquid obsidian + warm gold/cobalt specular lighting with fine procedural grain */
const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;
uniform float u_time;
uniform vec2 u_pointer;
uniform vec2 u_resolution;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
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
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = v_uv;
  vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
  vec2 p = (uv - 0.5) * aspect;
  vec2 m = (u_pointer - 0.5) * aspect;

  float t = u_time * 0.16;
  vec2 q = vec2(fbm(p * 1.65 + vec2(t, -t * 0.7)), fbm(p * 1.65 + vec2(3.4, 1.9 - t * 0.5)));
  vec2 r = vec2(
    fbm(p * 2.1 + 1.8 * q + vec2(1.7, 9.2) + t * 0.45),
    fbm(p * 2.1 + 1.8 * q + vec2(8.3, 2.8) - t * 0.35)
  );
  float field = fbm(p * 1.8 + 1.5 * r);

  float dist = length(p - m);
  float halo = exp(-dist * 2.4);
  float specular = pow(clamp(field * 1.15 + halo * 0.45, 0.0, 1.0), 3.2);

  vec3 obsidian = vec3(0.035, 0.042, 0.068);
  vec3 slateBlue = vec3(0.095, 0.145, 0.235);
  vec3 warmAmber = vec3(0.86, 0.58, 0.26);
  vec3 coolCyan = vec3(0.32, 0.68, 0.84);

  vec3 col = mix(obsidian, slateBlue, smoothstep(0.18, 0.82, field));
  col = mix(col, coolCyan, smoothstep(0.55, 0.95, q.x) * 0.28);
  col += warmAmber * specular * 0.42;
  col += warmAmber * halo * 0.18;

  /* Editorial vignette + ultra-fine film grain */
  float vignette = smoothstep(1.25, 0.25, length(p));
  col *= mix(0.45, 1.0, vignette);
  float grain = (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.028;
  col += grain;

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function InteractiveShaderHeroCanvas({
  title,
  subtitle,
  badgeText = "WEBGL2 REALTIME ENGINE",
  ctaLabel = "Explore Architecture",
  secondaryLabel = "Scroll to inspect",
  onCtaClick,
}: InteractiveShaderHeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetPointerRef = useRef<{ x: number; y: number }>({ x: 0.58, y: 0.44 });
  const currentPointerRef = useRef<{ x: number; y: number }>({ x: 0.58, y: 0.44 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const quad = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, "a_position");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const pointerLoc = gl.getUniformLocation(program, "u_pointer");
    const resLoc = gl.getUniformLocation(program, "u_resolution");

    let rafId = 0;
    let isVisible = true;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!isVisible) return;

      /* Smooth damped pointer inertia */
      currentPointerRef.current.x +=
        (targetPointerRef.current.x - currentPointerRef.current.x) * 0.06;
      currentPointerRef.current.y +=
        (targetPointerRef.current.y - currentPointerRef.current.y) * 0.06;

      gl.useProgram(program);
      gl.enableVertexAttribArray(posLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(timeLoc, (now - start) * 0.001);
      gl.uniform2f(
        pointerLoc,
        currentPointerRef.current.x,
        currentPointerRef.current.y
      );
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    targetPointerRef.current = {
      x: (e.clientX - rect.left) / Math.max(rect.width, 1),
      y: 1 - (e.clientY - rect.top) / Math.max(rect.height, 1),
    };
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      className="relative min-h-[100dvh] w-full overflow-hidden bg-surface-canvas text-ink-primary flex flex-col justify-between px-6 py-8 md:px-14 md:py-12 border-b border-border-hairline"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="film-grain absolute inset-0 pointer-events-none"
      />

      <header className="relative z-10 flex items-center justify-between gap-4">
        <div className="surface-glass inline-flex items-center gap-2.5 rounded-full border border-border-hairline px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-accent-primary" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-primary">
            {badgeText}
          </span>
        </div>
        <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted tabular-nums">
          60 FPS · DPR 1.5 MAX
        </span>
      </header>

      <div className="relative z-10 max-w-5xl my-auto py-16">
        <h1 className="editorial-display text-5xl sm:text-7xl lg:text-[6.75rem] font-semibold text-ink-primary">
          {title}
        </h1>
        <p className="mt-6 max-w-[52ch] font-sans text-base sm:text-xl leading-relaxed text-ink-secondary">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={onCtaClick}
            className="surface-rim inline-flex min-h-[52px] items-center gap-3 rounded-full bg-accent-primary px-7 py-3.5 font-sans text-sm font-semibold tracking-tight text-surface-canvas hover:opacity-95 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            <span>{ctaLabel}</span>
            <span aria-hidden="true">→</span>
          </button>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            {secondaryLabel}
          </span>
        </div>
      </div>

      <footer className="relative z-10 flex items-center justify-between border-t border-border-hairline/60 pt-5 text-xs text-ink-muted font-mono uppercase tracking-[0.14em]">
        <span>INTERACTIVE FBM LIGHT FIELD</span>
        <span className="tabular-nums">MOVE CURSOR TO WARP SPECULAR</span>
      </footer>
    </section>
  );
}
