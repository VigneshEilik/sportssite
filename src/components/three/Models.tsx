"use client";

import * as THREE from "three";
import { useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import { RoundedBox } from "@react-three/drei";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { ModelSpec } from "@/data/types";

/* ------------------------------------------------------------------ */
/*  Shared helpers                                                     */
/* ------------------------------------------------------------------ */

const texCache = new Map<string, THREE.CanvasTexture>();

function canvasTexture(key: string, w: number, h: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const hit = texCache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  texCache.set(key, t);
  return t;
}

function speckle(ctx: CanvasRenderingContext2D, w: number, h: number, alpha: number, n = 9000) {
  for (let i = 0; i < n; i++) {
    const v = Math.random() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${Math.random() * alpha})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ------------------------------------------------------------------ */
/*  Balls                                                              */
/* ------------------------------------------------------------------ */

const PHI = (1 + Math.sqrt(5)) / 2;
const ICO_DIRS = [
  [0, 1, PHI], [0, -1, PHI], [0, 1, -PHI], [0, -1, -PHI],
  [1, PHI, 0], [-1, PHI, 0], [1, -PHI, 0], [-1, -PHI, 0],
  [PHI, 0, 1], [-PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, -1],
].map(([x, y, z]) => new THREE.Vector3(x, y, z).normalize());

/** Face centres of the icosahedron (= hexagon centres of a truncated icosahedron). */
const ICO_FACES: THREE.Vector3[] = (() => {
  const out: THREE.Vector3[] = [];
  const near = (a: THREE.Vector3, b: THREE.Vector3) => Math.abs(a.dot(b) - 1 / Math.sqrt(5)) < 1e-3;
  for (let i = 0; i < 12; i++)
    for (let j = i + 1; j < 12; j++)
      for (let k = j + 1; k < 12; k++) {
        const [a, b, c] = [ICO_DIRS[i], ICO_DIRS[j], ICO_DIRS[k]];
        if (near(a, b) && near(b, c) && near(a, c)) out.push(a.clone().add(b).add(c).normalize());
      }
  return out;
})();

/** Weight that makes the pentagon/hexagon Voronoi boundary pass through the 1/3-truncation point. */
const PENT_WEIGHT = (() => {
  const v0 = ICO_DIRS[0];
  const nb = ICO_DIRS.filter((v) => Math.abs(v.dot(v0) - 1 / Math.sqrt(5)) < 1e-3);
  const v1 = nb[0];
  const v2 = nb.find((v) => Math.abs(v.dot(v1) - 1 / Math.sqrt(5)) < 1e-3)!;
  const p = v0.clone().multiplyScalar(2).add(v1).normalize();
  const f = v0.clone().add(v1).add(v2).normalize();
  return p.dot(f) / p.dot(v0);
})();

export function Football({ color = "#f4f4f4", accent = "#111" }: { color?: string; accent?: string }) {
  const mat = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.7, clearcoatRoughness: 0.2 });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uV = { value: ICO_DIRS };
      sh.uniforms.uF = { value: ICO_FACES };
      sh.uniforms.uW = { value: PENT_WEIGHT };
      sh.uniforms.uAcc = { value: new THREE.Color(accent) };
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vObjN;")
        .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nvObjN = objectNormal;");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vObjN;\nuniform vec3 uV[12];\nuniform vec3 uF[20];\nuniform float uW;\nuniform vec3 uAcc;")
        .replace(
          "#include <color_fragment>",
          `#include <color_fragment>
          vec3 nn = normalize(vObjN);
          float b1 = -10.0; float b2 = -10.0; bool pent = false;
          for (int i = 0; i < 12; i++) { float s = dot(nn, uV[i]) * uW; if (s > b1) { b2 = b1; b1 = s; pent = true; } else if (s > b2) { b2 = s; } }
          for (int i = 0; i < 20; i++) { float s = dot(nn, uF[i]); if (s > b1) { b2 = b1; b1 = s; pent = false; } else if (s > b2) { b2 = s; } }
          if (pent) diffuseColor.rgb = uAcc;
          float seam = 1.0 - smoothstep(0.0, 0.01, b1 - b2);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35), seam * 0.8);`,
        );
    };
    m.customProgramCacheKey = () => `football-${accent}`;
    return m;
  }, [color, accent]);
  return (
    <mesh castShadow material={mat}>
      <sphereGeometry args={[1, 96, 96]} />
    </mesh>
  );
}

function useBasketTex(color: string, line: string) {
  return useMemo(
    () =>
      canvasTexture(`bb-${color}-${line}`, 1024, 512, (ctx, w, h) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, w, h);
        speckle(ctx, w, h, 0.18, 26000);
        ctx.strokeStyle = line;
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(0, h / 2);
        ctx.lineTo(w, h / 2);
        [0, w / 2, w].forEach((x) => {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
        });
        ctx.stroke();
        [-1, 1].forEach((s) => {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 4) {
            const th = (x / w) * Math.PI * 2;
            const y = h / 2 + s * (h * 0.28 - Math.cos(th * 2) * h * 0.12);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
      }),
    [color, line],
  );
}

export function Basketball({ color = "#d9661f", accent = "#111" }: { color?: string; accent?: string }) {
  const map = useBasketTex(color, accent);
  return (
    <mesh castShadow>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial map={map} roughness={0.75} bumpMap={map} bumpScale={0.6} />
    </mesh>
  );
}

export function TennisBall({ color = "#d7f23a", accent = "#ffffff" }: { color?: string; accent?: string }) {
  const map = useMemo(
    () =>
      canvasTexture(`tb-${color}`, 1024, 512, (ctx, w, h) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, w, h);
        speckle(ctx, w, h, 0.22, 40000);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 16;
        ctx.lineCap = "round";
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const th = (x / w) * Math.PI * 2;
          const y = h / 2 + Math.sin(th * 2) * h * 0.27;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }),
    [color, accent],
  );
  return (
    <mesh castShadow>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial map={map} roughness={1} bumpMap={map} bumpScale={1.2} />
    </mesh>
  );
}

export function Volleyball({ color = "#f5f5f5", accent = "#1f5fbf" }: { color?: string; accent?: string }) {
  const map = useMemo(
    () =>
      canvasTexture(`vb-${color}-${accent}`, 1024, 512, (ctx, w, h) => {
        const cols = [color, accent, "#f2c230"];
        const bands = 9;
        for (let b = 0; b < bands; b++) {
          ctx.fillStyle = cols[b % 3];
          ctx.beginPath();
          for (let x = 0; x <= w; x += 4) {
            const th = (x / w) * Math.PI * 6;
            const y = (b / bands) * h + Math.sin(th) * 22;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          for (let x = w; x >= 0; x -= 4) {
            const th = (x / w) * Math.PI * 6;
            ctx.lineTo(x, ((b + 1) / bands) * h + Math.sin(th) * 22);
          }
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "rgba(0,0,0,0.35)";
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      }),
    [color, accent],
  );
  return (
    <mesh castShadow>
      <sphereGeometry args={[1, 64, 64]} />
      <meshPhysicalMaterial map={map} roughness={0.5} clearcoat={0.4} />
    </mesh>
  );
}

export function CricketBall({ color = "#a3121c", accent = "#f2f2f2" }: { color?: string; accent?: string }) {
  return (
    <group rotation={[0.4, 0, 0.3]}>
      <mesh castShadow>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.9} clearcoatRoughness={0.15} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.0, 0.035, 12, 128]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      {[-0.055, 0.055].map((y) => (
        <mesh key={y} rotation={[Math.PI / 2, 0, 0]} position={[0, y, 0]}>
          <torusGeometry args={[Math.sqrt(1 - y * y) + 0.006, 0.012, 8, 160]} />
          <meshStandardMaterial color={accent} roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

export function PlainBall({ color = "#fafafa" }: { color?: string }) {
  return (
    <mesh castShadow>
      <icosahedronGeometry args={[1, 5]} />
      <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={1} flatShading />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/*  Cricket bat                                                        */
/* ------------------------------------------------------------------ */

export function CricketBat({ color = "#e3c08d", accent = "#FF5B24" }: { color?: string; accent?: string }) {
  const grain = useMemo(
    () =>
      canvasTexture(`willow-${color}`, 256, 1024, (ctx, w, h) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 26; i++) {
          const x = (i / 26) * w + Math.random() * 6;
          ctx.strokeStyle = `rgba(120,80,30,${0.12 + Math.random() * 0.12})`;
          ctx.lineWidth = 1 + Math.random() * 2;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          for (let y = 0; y < h; y += 32) ctx.lineTo(x + Math.sin(y * 0.01 + i) * 3, y);
          ctx.stroke();
        }
      }),
    [color],
  );
  return (
    <group position={[0, -0.25, 0]}>
      {/* blade face */}
      <RoundedBox args={[0.62, 2.5, 0.12]} radius={0.05} smoothness={4} position={[0, -0.55, 0.03]} castShadow>
        <meshStandardMaterial map={grain} roughness={0.55} />
      </RoundedBox>
      {/* spine */}
      <mesh position={[0, -0.6, -0.05]} scale={[0.27, 0.5, 0.13]} castShadow>
        <capsuleGeometry args={[1, 3.6, 12, 24]} />
        <meshStandardMaterial map={grain} roughness={0.6} />
      </mesh>
      {/* labels */}
      <mesh position={[0, 0.25, 0.095]}>
        <planeGeometry args={[0.5, 0.38]} />
        <meshStandardMaterial color={accent} roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.25, 0.097]}>
        <planeGeometry args={[0.5, 0.08]} />
        <meshStandardMaterial color="#0b0b0b" />
      </mesh>
      <mesh position={[0, -1.35, 0.095]}>
        <planeGeometry args={[0.46, 0.22]} />
        <meshStandardMaterial color={accent} roughness={0.3} />
      </mesh>
      {/* handle */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.085, 0.09, 1.25, 24]} />
        <meshStandardMaterial color="#121212" roughness={0.9} />
      </mesh>
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh key={i} position={[0, 0.62 + i * 0.075, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.09, 0.012, 6, 24]} />
          <meshStandardMaterial color={i % 2 ? "#1c1c1c" : accent} roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 1.8, 0]}>
        <sphereGeometry args={[0.095, 16, 16]} />
        <meshStandardMaterial color="#121212" />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Shoes                                                              */
/* ------------------------------------------------------------------ */

const SX0 = -1.5;
const SX1 = 1.55;

function planWidth(t: number) {
  let w = 0.8 + 0.2 * Math.sin(Math.min(1, t / 0.72) * Math.PI * 0.5);
  if (t > 0.8) {
    const k = (t - 0.8) / 0.2;
    w *= Math.sqrt(Math.max(0.04, 1 - k * k * 0.93));
  }
  if (t < 0.09) {
    const k = (0.09 - t) / 0.09;
    w *= Math.sqrt(Math.max(0.1, 1 - k * k * 0.75));
  }
  return w;
}

function shoePart(
  pts: [number, number][] | ((s: THREE.Shape) => void),
  depth: number,
  bevelT: number,
  bevelS: number,
  heightTaper = 0,
) {
  const s = new THREE.Shape();
  if (typeof pts === "function") pts(s);
  else {
    s.moveTo(pts[0][0], pts[0][1]);
    pts.slice(1).forEach(([x, y]) => s.lineTo(x, y));
    s.closePath();
  }
  const dense = new THREE.Shape(s.getSpacedPoints(160));
  let g: THREE.BufferGeometry = new THREE.ExtrudeGeometry(dense, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelT,
    bevelSize: bevelS,
    bevelSegments: 6,
    steps: 1,
    curveSegments: 24,
  });
  g.translate(0, 0, -depth / 2);
  g.deleteAttribute("normal");
  g.deleteAttribute("uv");
  g = mergeVertices(g, 1e-4);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const t = clamp((x - SX0) / (SX1 - SX0));
    let f = planWidth(t);
    if (heightTaper) f *= 1 - heightTaper * clamp((y - 0.4) / 0.8);
    p.setZ(i, p.getZ(i) * f);
  }
  g.computeVertexNormals();
  return g;
}

type ShoeVariant = "runner" | "boot" | "spike";

function useShoeGeometry(variant: ShoeVariant) {
  return useMemo(() => {
    const sole = shoePart(
      (s) => {
        s.moveTo(-1.38, 0.02);
        s.lineTo(1.15, 0.0);
        s.quadraticCurveTo(1.5, 0.0, 1.5, 0.14);
        s.quadraticCurveTo(1.5, 0.3, 1.38, 0.3);
        s.lineTo(0.5, 0.29);
        s.lineTo(-0.6, 0.38);
        s.lineTo(-1.3, 0.45);
        s.quadraticCurveTo(-1.46, 0.44, -1.44, 0.22);
        s.closePath();
      },
      0.8, 0.05, 0.04,
    );
    const outsole = shoePart(
      (s) => {
        s.moveTo(-1.36, -0.05);
        s.lineTo(1.2, -0.06);
        s.quadraticCurveTo(1.5, -0.05, 1.49, 0.06);
        s.lineTo(-1.42, 0.06);
        s.closePath();
      },
      0.82, 0.04, 0.03,
    );
    const glow = shoePart(
      (s) => {
        s.moveTo(-1.42, 0.2);
        s.lineTo(0.2, 0.15);
        s.lineTo(1.48, 0.16);
        s.lineTo(1.48, 0.2);
        s.lineTo(0.2, 0.2);
        s.lineTo(-1.42, 0.27);
        s.closePath();
      },
      0.86, 0.035, 0.0,
    );
    const collarTop = variant === "boot" ? 0.86 : variant === "spike" ? 0.9 : 1.02;
    const upper = shoePart(
      (s) => {
        s.moveTo(-1.28, 0.36);
        s.lineTo(-1.3, collarTop - 0.1);
        s.quadraticCurveTo(-1.3, collarTop + 0.08, -1.08, collarTop + 0.05);
        s.lineTo(-0.75, collarTop - 0.06);
        s.lineTo(-0.45, collarTop - 0.02);
        s.quadraticCurveTo(-0.3, collarTop + 0.16, -0.12, collarTop + 0.1);
        s.lineTo(0.35, 0.84);
        s.lineTo(0.8, 0.6);
        s.quadraticCurveTo(1.3, 0.5, 1.37, 0.36);
        s.closePath();
      },
      0.56, 0.13, 0.08, 0.5,
    );
    const heel = shoePart(
      (s) => {
        s.moveTo(-1.29, 0.35);
        s.lineTo(-1.31, collarTop - 0.12);
        s.quadraticCurveTo(-1.0, collarTop - 0.2, -0.75, 0.5);
        s.lineTo(-0.62, 0.35);
        s.closePath();
      },
      0.58, 0.135, 0.085, 0.5,
    );
    const toe = shoePart(
      (s) => {
        s.moveTo(0.85, 0.34);
        s.quadraticCurveTo(0.9, 0.5, 1.1, 0.53);
        s.quadraticCurveTo(1.34, 0.47, 1.38, 0.34);
        s.closePath();
      },
      0.58, 0.135, 0.085, 0.5,
    );
    const flash = shoePart(
      (s) => {
        s.moveTo(-1.05, 0.42);
        s.quadraticCurveTo(-0.2, 0.5, 0.55, 0.78);
        s.lineTo(0.62, 0.7);
        s.quadraticCurveTo(-0.1, 0.4, -0.95, 0.36);
        s.closePath();
      },
      0.58, 0.136, 0.0, 0.5,
    );
    // laces along the top line
    const laces: { pos: [number, number, number]; rot: number }[] = [];
    const a = new THREE.Vector2(-0.1, collarTop + 0.2);
    const b = new THREE.Vector2(0.72, 0.74);
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      laces.push({ pos: [a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t - 0.02, 0], rot: ang });
    }
    return { sole, outsole, glow, upper, heel, toe, flash, laces, collarTop };
  }, [variant]);
}

export function Shoe({
  color = "#111",
  accent = "#FF5B24",
  variant = "runner",
}: {
  color?: string;
  accent?: string;
  variant?: ShoeVariant;
}) {
  const g = useShoeGeometry(variant);
  const light = new THREE.Color(color).getHSL({ h: 0, s: 0, l: 0 }).l > 0.6;
  const soleColor = variant === "runner" ? (light ? "#e9e9e9" : "#f4f4f4") : light ? "#d9d9d9" : "#1a1a1a";
  const soleScale = variant === "runner" ? 0.78 : variant === "boot" ? 0.5 : 0.42;
  const upperDrop = variant === "runner" ? -0.08 : -0.2;
  const overlay = light ? "#1a1a1a" : "#2a2a2a";
  return (
    <group position={[0, -0.55, 0]} scale={0.82}>
      <group scale={[1, soleScale, 1]}>
        <mesh geometry={g.sole} castShadow>
          <meshPhysicalMaterial color={soleColor} roughness={0.45} clearcoat={0.3} />
        </mesh>
        <mesh geometry={g.outsole}>
          <meshStandardMaterial color={variant === "runner" ? "#151515" : soleColor} roughness={0.9} />
        </mesh>
        <mesh geometry={g.glow}>
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.6} toneMapped={false} />
        </mesh>
      </group>
      <group position={[0, upperDrop, 0]}>
        <mesh geometry={g.upper} castShadow>
          <meshPhysicalMaterial color={color} roughness={0.65} sheen={0.35} sheenColor="#ffffff" sheenRoughness={0.7} />
        </mesh>
        <mesh geometry={g.heel}>
          <meshPhysicalMaterial color={overlay} roughness={0.35} clearcoat={0.8} />
        </mesh>
        <mesh geometry={g.toe}>
          <meshPhysicalMaterial color={overlay} roughness={0.4} clearcoat={0.5} />
        </mesh>
        <mesh geometry={g.flash}>
          <meshPhysicalMaterial color={accent} roughness={0.3} clearcoat={1} emissive={accent} emissiveIntensity={0.25} />
        </mesh>
        {/* collar lining */}
        <mesh position={[-0.88, g.collarTop + 0.04, 0]} rotation={[0, 0, -0.12]} scale={[1.25, 1, 0.62]}>
          <cylinderGeometry args={[0.3, 0.3, 0.06, 32]} />
          <meshStandardMaterial color="#0c0c0c" roughness={1} />
        </mesh>
        {/* heel tab */}
        <mesh position={[-1.38, g.collarTop - 0.05, 0]} rotation={[0, 0, 0.12]}>
          <boxGeometry args={[0.05, 0.2, 0.12]} />
          <meshStandardMaterial color={accent} />
        </mesh>
        {g.laces.map((l, i) => (
          <mesh key={i} position={l.pos} rotation={[0, 0, l.rot]}>
            <boxGeometry args={[0.07, 0.035, 0.34]} />
            <meshStandardMaterial color={light ? "#1a1a1a" : "#f2f2f2"} roughness={0.8} />
          </mesh>
        ))}
      </group>
      {variant === "boot" &&
        [-1.15, -0.85, 0.2, 0.55, 0.9, 1.2].flatMap((x, i) =>
          [-0.22, 0.22].map((z) => (
            <mesh key={`${i}${z}`} position={[x, -0.07, z * (i < 2 ? 0.9 : 1)]}>
              <cylinderGeometry args={[0.055, 0.07, 0.14, 12]} />
              <meshStandardMaterial color={accent} roughness={0.4} />
            </mesh>
          )),
        )}
      {variant === "spike" &&
        [0.3, 0.6, 0.9, 1.15].flatMap((x, i) =>
          [-0.2, 0.2].map((z) => (
            <mesh key={`${i}${z}`} position={[x, -0.08, z]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.035, 0.14, 8]} />
              <meshStandardMaterial color="#cfd3d6" metalness={1} roughness={0.2} />
            </mesh>
          )),
        )}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Rackets & shuttle                                                  */
/* ------------------------------------------------------------------ */

function Strings({ rx, ry, n, color, z = 0 }: { rx: number; ry: number; n: number; color: string; z?: number }) {
  const items = useMemo(() => {
    const out: { pos: [number, number, number]; len: number; vertical: boolean }[] = [];
    for (let i = 1; i < n; i++) {
      const u = -1 + (2 * i) / n;
      out.push({ pos: [u * rx, 0, z], len: 2 * ry * Math.sqrt(1 - u * u), vertical: true });
      out.push({ pos: [0, u * ry, z], len: 2 * rx * Math.sqrt(1 - u * u), vertical: false });
    }
    return out;
  }, [rx, ry, n, z]);
  return (
    <group>
      {items.map((s, i) => (
        <mesh key={i} position={s.pos} rotation={[0, 0, s.vertical ? 0 : Math.PI / 2]}>
          <cylinderGeometry args={[0.006, 0.006, s.len, 4]} />
          <meshStandardMaterial color={color} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

export function BadmintonRacket({ color = "#1a1a1a", accent = "#C6FF35" }: { color?: string; accent?: string }) {
  return (
    <group rotation={[0, 0, -0.35]} position={[0, -0.1, 0]} scale={0.9}>
      <group position={[0, 0.95, 0]}>
        <mesh scale={[0.78, 1, 1]} castShadow>
          <torusGeometry args={[0.72, 0.04, 16, 96]} />
          <meshPhysicalMaterial color={color} metalness={0.6} roughness={0.25} clearcoat={1} />
        </mesh>
        <mesh scale={[0.78, 1, 1]} rotation={[0, 0, 0.6]}>
          <torusGeometry args={[0.725, 0.042, 8, 96, 1.1]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.4} />
        </mesh>
        <Strings rx={0.72 * 0.78 - 0.02} ry={0.7} n={18} color="#f5f5f5" />
      </group>
      <mesh position={[0, -0.05, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.025, 0.95, 12]} />
        <meshPhysicalMaterial color={color} metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <coneGeometry args={[0.07, 0.18, 12]} />
        <meshPhysicalMaterial color={color} metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.82, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.065, 0.62, 16]} />
        <meshStandardMaterial color={accent} roughness={0.9} />
      </mesh>
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[0, -1.08 + i * 0.075, 0]} rotation={[Math.PI / 2, 0.3, 0]}>
          <torusGeometry args={[0.064, 0.006, 4, 20]} />
          <meshStandardMaterial color="#111" />
        </mesh>
      ))}
      <mesh position={[0, -1.15, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.04, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

export function TennisRacket({ color = "#222", accent = "#C6FF35" }: { color?: string; accent?: string }) {
  return (
    <group rotation={[0, 0, -0.35]} position={[0, -0.15, 0]} scale={0.85}>
      <group position={[0, 0.8, 0]}>
        <mesh scale={[0.8, 1, 1]} castShadow>
          <torusGeometry args={[0.78, 0.075, 16, 96]} />
          <meshPhysicalMaterial color={color} metalness={0.4} roughness={0.3} clearcoat={1} />
        </mesh>
        <mesh scale={[0.8, 1, 1]} rotation={[0, 0, 2.4]}>
          <torusGeometry args={[0.785, 0.078, 8, 96, 1.4]} />
          <meshStandardMaterial color={accent} roughness={0.35} />
        </mesh>
        <Strings rx={0.78 * 0.8 - 0.05} ry={0.72} n={16} color="#e9e9e9" />
      </group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.13, -0.15, 0]} rotation={[0, 0, s * 0.32]}>
          <cylinderGeometry args={[0.045, 0.045, 0.55, 12]} />
          <meshPhysicalMaterial color={color} metalness={0.4} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, -0.75, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.085, 0.8, 8]} />
        <meshStandardMaterial color="#1b1b1b" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.42, 0]}>
        <cylinderGeometry args={[0.07, 0.08, 0.1, 8]} />
        <meshStandardMaterial color={accent} />
      </mesh>
      <mesh position={[0, -1.17, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.05, 8]} />
        <meshStandardMaterial color={accent} />
      </mesh>
    </group>
  );
}

export function Shuttle({ color = "#ffffff", accent = "#C6FF35" }: { color?: string; accent?: string }) {
  return (
    <group rotation={[0.3, 0, 0.5]} position={[0, -0.1, 0]}>
      <mesh position={[0, -0.75, 0]} rotation={[Math.PI, 0, 0]} castShadow>
        <sphereGeometry args={[0.32, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#f1eee6" roughness={0.6} />
      </mesh>
      <mesh position={[0, -0.72, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 0.12, 32]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.85, 0.3, 1.6, 16, 1, true]} />
        <meshPhysicalMaterial color={color} roughness={0.6} transmission={0.4} thickness={0.1} side={THREE.DoubleSide} transparent opacity={0.85} />
      </mesh>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.57, 0.15, Math.sin(a) * 0.57]} rotation={[Math.sin(a) * 0.32, 0, -Math.cos(a) * 0.32]}>
            <cylinderGeometry args={[0.01, 0.01, 1.62, 4]} />
            <meshStandardMaterial color="#d8d8d8" />
          </mesh>
        );
      })}
      {[-0.2, 0.25].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.3 + ((y + 0.65) / 1.6) * 0.55, 0.012, 6, 48]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Combat & fitness                                                   */
/* ------------------------------------------------------------------ */

export function Glove({ color = "#c8102e", accent = "#f5f5f5" }: { color?: string; accent?: string }) {
  return (
    <group rotation={[0.2, -0.5, 0.15]}>
      <mesh position={[0, 0.25, 0]} scale={[0.82, 1, 0.78]} castShadow>
        <sphereGeometry args={[0.85, 48, 48]} />
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      <mesh position={[0.55, 0.0, 0.2]} rotation={[0.2, 0, -0.5]} castShadow>
        <capsuleGeometry args={[0.2, 0.45, 12, 24]} />
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.65, 0.42]} rotation={[0.4, 0, 0]} scale={[1, 0.6, 0.4]}>
        <sphereGeometry args={[0.45, 32, 16]} />
        <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.75, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.56, 0.75, 40]} />
        <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, -0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.52, 0.05, 12, 48]} />
        <meshStandardMaterial color={accent} roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.88, 0]}>
        <cylinderGeometry args={[0.565, 0.565, 0.22, 40]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function Dumbbell({ color = "#1a1a1a", accent = "#FF5B24" }: { color?: string; accent?: string }) {
  return (
    <group rotation={[0.25, 0.4, Math.PI / 2 - 0.15]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.085, 0.085, 1.3, 24]} />
        <meshStandardMaterial color="#d9dcdf" metalness={1} roughness={0.25} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[0, s * 0.9, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.48, 0.48, 0.55, 6]} />
            <meshStandardMaterial color={color} roughness={0.75} />
          </mesh>
          <mesh position={[0, -s * 0.29, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.06, 24]} />
            <meshStandardMaterial color="#d9dcdf" metalness={1} roughness={0.2} />
          </mesh>
          <mesh position={[0, s * 0.18, 0]}>
            <cylinderGeometry args={[0.485, 0.485, 0.06, 6]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.3} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Kettlebell({ color = "#1b1b1b", accent = "#C6FF35" }: { color?: string; accent?: string }) {
  return (
    <group position={[0, -0.3, 0]}>
      <mesh scale={[1, 0.92, 1]} castShadow>
        <sphereGeometry args={[0.85, 48, 48]} />
        <meshPhysicalMaterial color={color} roughness={0.55} clearcoat={0.4} />
      </mesh>
      <mesh position={[0, -0.78, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.04, 32]} />
        <meshStandardMaterial color="#0d0d0d" />
      </mesh>
      <mesh position={[0, 0.95, 0]} castShadow>
        <torusGeometry args={[0.5, 0.1, 16, 48, Math.PI]} />
        <meshPhysicalMaterial color={color} roughness={0.5} clearcoat={0.4} />
      </mesh>
      {[-0.5, 0.5].map((x) => (
        <mesh key={x} position={[x, 0.78, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.38, 16]} />
          <meshPhysicalMaterial color={color} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.85, 0.02, 8, 64]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Apparel                                                            */
/* ------------------------------------------------------------------ */

export function Jersey({ color = "#d11f2a", accent = "#ffffff", number = "10" }: { color?: string; accent?: string; number?: string }) {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.6, -1.1);
    s.quadraticCurveTo(0, -1.16, 0.6, -1.1);
    s.lineTo(0.62, 0.42);
    s.lineTo(0.98, 0.12);
    s.lineTo(1.2, 0.52);
    s.lineTo(0.62, 1.0);
    s.quadraticCurveTo(0.42, 1.08, 0.24, 1.05);
    s.quadraticCurveTo(0, 0.82, -0.24, 1.05);
    s.quadraticCurveTo(-0.42, 1.08, -0.62, 1.0);
    s.lineTo(-1.2, 0.52);
    s.lineTo(-0.98, 0.12);
    s.lineTo(-0.62, 0.42);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.05, bevelSegments: 6, curveSegments: 24 });
    g.translate(0, 0, -0.1);
    return g;
  }, []);
  const tex = useMemo(
    () =>
      canvasTexture(`jn-${accent}-${number}`, 512, 512, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accent;
        ctx.textAlign = "center";
        ctx.font = "900 70px Arial Black, Impact, sans-serif";
        ctx.fillText("SV SPORTS", w / 2, 110);
        ctx.font = "900 300px Arial Black, Impact, sans-serif";
        ctx.fillText(number, w / 2, 420);
      }),
    [accent, number],
  );
  return (
    <group position={[0, 0.05, 0]}>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color={color} roughness={0.75} sheen={1} sheenColor={accent} sheenRoughness={0.5} />
      </mesh>
      <mesh position={[0, 0.0, 0.185]}>
        <planeGeometry args={[0.95, 0.95]} />
        <meshStandardMaterial map={tex} transparent roughness={0.6} />
      </mesh>
      {/* collar */}
      <mesh position={[0, 1.0, 0]} rotation={[Math.PI / 2 + 0.2, 0, 0]} scale={[1, 1, 0.5]}>
        <torusGeometry args={[0.25, 0.04, 12, 40, Math.PI]} />
        <meshStandardMaterial color={accent} />
      </mesh>
      {/* sleeve cuffs */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 1.09, 0.32, 0]} rotation={[0, 0, -s * 0.5]}>
          <boxGeometry args={[0.07, 0.48, 0.38]} />
          <meshStandardMaterial color={accent} />
        </mesh>
      ))}
      {/* side panels */}
      {[-1, 1].map((s) => (
        <mesh key={`p${s}`} position={[s * 0.6, -0.35, 0]}>
          <boxGeometry args={[0.06, 1.45, 0.38]} />
          <meshStandardMaterial color={accent} />
        </mesh>
      ))}
    </group>
  );
}

export function Helmet({ color = "#111", accent = "#FF5B24", grill = false }: { color?: string; accent?: string; grill?: boolean }) {
  return (
    <group rotation={[0, -0.6, 0]} position={[0, -0.2, 0]}>
      <mesh scale={[0.95, 0.9, 1.12]} castShadow>
        <sphereGeometry args={[1, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
        <meshPhysicalMaterial color={color} roughness={0.25} clearcoat={1} clearcoatRoughness={0.05} side={THREE.DoubleSide} />
      </mesh>
      {/* stripe */}
      <mesh scale={[0.96, 0.91, 1.13]} rotation={[0, 0, 0]}>
        <sphereGeometry args={[1, 8, 32, -0.12, 0.24, 0, Math.PI * 0.56]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} />
      </mesh>
      {!grill &&
        [-0.4, 0, 0.4].map((x) => (
          <mesh key={x} position={[x, 0.78, 0.15]} rotation={[0.2, 0, 0]}>
            <capsuleGeometry args={[0.06, 0.4, 6, 12]} />
            <meshStandardMaterial color="#050505" />
          </mesh>
        ))}
      {/* peak */}
      <mesh position={[0, 0.05, 1.05]} rotation={[0.25, 0, 0]} scale={[1, 0.15, 0.6]}>
        <sphereGeometry args={[0.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.01, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[0.95, 1.12, 1]}>
        <torusGeometry args={[1.0, 0.04, 12, 64]} />
        <meshStandardMaterial color="#111" roughness={0.9} />
      </mesh>
      {grill &&
        [0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0, -0.12 - i * 0.16, 0.25]} rotation={[Math.PI / 2, 0, 0]} scale={[0.9, 1.05, 1]}>
            <torusGeometry args={[0.95, 0.025, 8, 48, Math.PI]} />
            <meshStandardMaterial color="#c9ced2" metalness={1} roughness={0.2} />
          </mesh>
        ))}
      {grill &&
        [-0.4, 0, 0.4].map((x) => (
          <mesh key={x} position={[x, -0.36, 1.12 - Math.abs(x) * 0.2]}>
            <cylinderGeometry args={[0.022, 0.022, 0.55, 8]} />
            <meshStandardMaterial color="#c9ced2" metalness={1} roughness={0.2} />
          </mesh>
        ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Bags, bottles & misc                                               */
/* ------------------------------------------------------------------ */

export function Bag({ color = "#1c1c1c", accent = "#FF5B24" }: { color?: string; accent?: string }) {
  return (
    <group rotation={[0.1, -0.5, 0]} position={[0, -0.25, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.85]} castShadow>
        <capsuleGeometry args={[0.55, 1.3, 16, 32]} />
        <meshPhysicalMaterial color={color} roughness={0.65} sheen={0.5} sheenColor={accent} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 1.0, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 0.85]}>
          <cylinderGeometry args={[0.5, 0.5, 0.08, 40]} />
          <meshStandardMaterial color={accent} />
        </mesh>
      ))}
      <mesh position={[0, 0.55 * 0.95, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[1.5, 0.03, 0.05]} />
        <meshStandardMaterial color="#d0d0d0" metalness={0.8} roughness={0.3} />
      </mesh>
      {[-0.35, 0.35].map((x) => (
        <mesh key={x} position={[x, 0.55, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.3, 0.04, 8, 32, Math.PI]} />
          <meshStandardMaterial color="#0d0d0d" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, -0.05, 0.48]} scale={[1, 1, 0.3]}>
        <boxGeometry args={[0.9, 0.36, 0.2]} />
        <meshStandardMaterial color={accent} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function Bottle({ color = "#151515", accent = "#C6FF35" }: { color?: string; accent?: string }) {
  const geo = useMemo(() => {
    const pts = [
      [0, -1.1], [0.42, -1.1], [0.46, -1.0], [0.46, 0.45], [0.4, 0.62], [0.26, 0.78], [0.26, 0.92], [0, 0.92],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 64);
  }, []);
  return (
    <group rotation={[0, 0, -0.2]}>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color={color} metalness={0.7} roughness={0.25} clearcoat={1} />
      </mesh>
      <mesh position={[0, 1.02, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.22, 32]} />
        <meshStandardMaterial color={accent} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.13, 0.035, 8, 24]} />
        <meshStandardMaterial color={accent} />
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.465, 0.465, 0.35, 64, 1, true]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function HockeyStick({ color = "#1a1a1a", accent = "#C6FF35" }: { color?: string; accent?: string }) {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.6, 0),
      new THREE.Vector3(0, 0.0, 0),
      new THREE.Vector3(0.02, -1.2, 0),
      new THREE.Vector3(0.2, -1.5, 0),
      new THREE.Vector3(0.5, -1.55, 0),
      new THREE.Vector3(0.66, -1.38, 0),
    ]);
    return new THREE.TubeGeometry(curve, 120, 0.07, 16, false);
  }, []);
  return (
    <group rotation={[0, 0, -0.5]} scale={0.85}>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={1} />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.085, 0.085, 0.85, 16]} />
        <meshStandardMaterial color="#0d0d0d" roughness={1} />
      </mesh>
      <mesh position={[0.01, -0.6, 0]}>
        <cylinderGeometry args={[0.073, 0.073, 0.5, 16]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

export function YogaMat({ color = "#5b3fd1", accent = "#C6FF35" }: { color?: string; accent?: string }) {
  return (
    <group rotation={[0.35, -0.5, 0]} position={[0, -0.2, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0.3, -0.5]} castShadow>
        <cylinderGeometry args={[0.38, 0.38, 2.0, 48]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 1.005, 0.3, -0.5]} rotation={[0, s * Math.PI / 2, 0]}>
          <ringGeometry args={[0.05, 0.37, 48]} />
          <meshStandardMaterial color={new THREE.Color(color).multiplyScalar(0.6)} />
        </mesh>
      ))}
      <mesh position={[0, -0.06, 0.55]} castShadow>
        <boxGeometry args={[2.0, 0.05, 2.0]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>
      {[-0.6, 0.6].map((x) => (
        <mesh key={x} position={[x, 0.3, -0.5]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.39, 0.03, 8, 48]} />
          <meshStandardMaterial color={accent} />
        </mesh>
      ))}
    </group>
  );
}

export function Paddle({ color = "#c8102e", accent = "#111" }: { color?: string; accent?: string }) {
  return (
    <group rotation={[0.3, -0.4, -0.4]}>
      <mesh position={[0, 0.35, 0.025]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1.08]} castShadow>
        <cylinderGeometry args={[0.78, 0.78, 0.04, 64]} />
        <meshStandardMaterial color={color} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.35, -0.025]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1.08]}>
        <cylinderGeometry args={[0.78, 0.78, 0.04, 64]} />
        <meshStandardMaterial color={accent} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.35, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1.08]}>
        <cylinderGeometry args={[0.8, 0.8, 0.02, 64]} />
        <meshStandardMaterial color="#c8a06a" />
      </mesh>
      <RoundedBox args={[0.24, 0.85, 0.14]} radius={0.05} position={[0, -0.75, 0]} castShadow>
        <meshStandardMaterial color="#c8a06a" roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[0.25, 0.08, 0.15]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

export function Goggles({ color = "#1b6dd1", accent = "#BFC3C7" }: { color?: string; accent?: string }) {
  return (
    <group rotation={[0.25, -0.3, 0]}>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.45, 0, 0.3]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.6, 1]}>
            <sphereGeometry args={[0.36, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.6]} />
            <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.05} clearcoat={1} iridescence={1} transparent opacity={0.92} />
          </mesh>
          <mesh scale={[1, 0.62, 1]}>
            <torusGeometry args={[0.36, 0.05, 12, 48]} />
            <meshStandardMaterial color={accent} roughness={0.4} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0, 0.3]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.03, 0.12, 4, 8]} />
        <meshStandardMaterial color={accent} />
      </mesh>
      <mesh position={[0, 0, -0.35]} rotation={[Math.PI / 2, 0, 0]} scale={[1.15, 0.85, 1]}>
        <torusGeometry args={[0.85, 0.035, 8, 64]} />
        <meshStandardMaterial color="#111" roughness={0.8} />
      </mesh>
    </group>
  );
}

export function Cone({ color = "#FF5B24", accent = "#ffffff" }: { color?: string; accent?: string }) {
  return (
    <group position={[0, -0.5, 0]}>
      <mesh position={[0, 0.75, 0]} castShadow>
        <coneGeometry args={[0.6, 1.5, 48, 1, true]} />
        <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.25, 0.32, 0.22, 48, 1, true]} />
        <meshStandardMaterial color={accent} side={THREE.DoubleSide} />
      </mesh>
      <RoundedBox args={[1.5, 0.08, 1.5]} radius={0.03} castShadow>
        <meshPhysicalMaterial color={color} roughness={0.4} />
      </RoundedBox>
    </group>
  );
}

/** Centres its children and scales them so the largest dimension equals `size`. */
export function Normalize({ children, size = 2.6, deps = "" }: { children: ReactNode; size?: number; deps?: string }) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    i.position.set(0, 0, 0);
    o.scale.setScalar(1);
    i.updateWorldMatrix(true, true);
    const inv = i.matrixWorld.clone().invert();
    const box = new THREE.Box3();
    const tmp = new THREE.Box3();
    i.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || !mesh.geometry) return;
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      tmp.copy(mesh.geometry.boundingBox!).applyMatrix4(inv.clone().multiply(mesh.matrixWorld));
      box.union(tmp);
    });
    if (box.isEmpty()) return;
    const s = box.getSize(new THREE.Vector3());
    const c = box.getCenter(new THREE.Vector3());
    i.position.set(-c.x, -c.y, -c.z);
    o.scale.setScalar(size / Math.max(s.x, s.y, s.z));
  }, [size, deps]);
  return (
    <group ref={outer}>
      <group ref={inner}>{children}</group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Dispatcher                                                         */
/* ------------------------------------------------------------------ */

export function Model({ spec }: { spec: ModelSpec }) {
  const { kind, color, accent } = spec;
  const p = { color, accent };
  switch (kind) {
    case "football": return <Football {...p} />;
    case "basketball": return <Basketball {...p} />;
    case "volleyball": return <Volleyball {...p} />;
    case "tennisBall": return <TennisBall {...p} />;
    case "cricketBall": return <CricketBall {...p} />;
    case "plainBall": return <PlainBall color={color} />;
    case "cricketBat": return <CricketBat {...p} />;
    case "runner": return <Shoe {...p} variant="runner" />;
    case "boot": return <Shoe {...p} variant="boot" />;
    case "spike": return <Shoe {...p} variant="spike" />;
    case "badmintonRacket": return <BadmintonRacket {...p} />;
    case "tennisRacket": return <TennisRacket {...p} />;
    case "shuttle": return <Shuttle {...p} />;
    case "glove": return <Glove {...p} />;
    case "dumbbell": return <Dumbbell {...p} />;
    case "kettlebell": return <Kettlebell {...p} />;
    case "jersey": return <Jersey {...p} />;
    case "helmet": return <Helmet {...p} grill={spec.variant === "grill"} />;
    case "bag": return <Bag {...p} />;
    case "bottle": return <Bottle {...p} />;
    case "hockeyStick": return <HockeyStick {...p} />;
    case "mat": return <YogaMat {...p} />;
    case "paddle": return <Paddle {...p} />;
    case "goggles": return <Goggles {...p} />;
    case "cone": return <Cone {...p} />;
    default: return <PlainBall color={color} />;
  }
}
