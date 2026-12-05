"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

let webglCache: boolean | null = null;
export function hasWebGL() {
  if (webglCache !== null) return webglCache;
  try {
    const c = document.createElement("canvas");
    webglCache = !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    webglCache = false;
  }
  return webglCache;
}

export function usePrefersReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const f = () => setR(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return r;
}

/**
 * Mounts a WebGL canvas only when it is near the viewport, pauses rendering when it
 * scrolls out of view, and shows `fallback` if WebGL is unavailable.
 */
export function LazyCanvas({
  children,
  fallback,
  className = "",
  camera = { position: [0, 0.4, 5], fov: 35 },
  eager = false,
  ...rest
}: {
  children: ReactNode;
  fallback: ReactNode;
  className?: string;
  eager?: boolean;
} & Omit<CanvasProps, "children">) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(eager);
  const [visible, setVisible] = useState(eager);
  const [gl, setGl] = useState<boolean | null>(null);

  useEffect(() => {
    setGl(hasWebGL());
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setMounted(true);
      },
      { rootMargin: "250px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className.split(" ").some((c) => c === "absolute" || c === "fixed") ? "" : "relative "}${className}`}>
      {gl === false && <div className="absolute inset-0">{fallback}</div>}
      {gl && mounted && (
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={camera}
          frameloop={visible ? "always" : "never"}
          gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, powerPreference: "high-performance" }}
          {...rest}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      )}
      {gl && !mounted && <div className="absolute inset-0 grid place-items-center"><div className="loader" /></div>}
    </div>
  );
}
