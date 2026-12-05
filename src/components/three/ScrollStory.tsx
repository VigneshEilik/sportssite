"use client";

import * as THREE from "three";
import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shoe } from "./Models";
import { StudioLights } from "./Stage";
import { LazyCanvas } from "./LazyCanvas";
import { ProductArt } from "../ProductArt";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { kicker: "01 — Silhouette", title: "Engineered from heel to toe.", text: "Every curve of a performance shoe is designed around how your foot strikes, rolls and pushes off.", cam: [0, 0.4, 5.6], rot: [0, 0, 0] },
  { kicker: "02 — Cushioning", title: "Energy in every landing.", text: "Midsole foams absorb impact and return energy, so long sessions feel lighter.", cam: [1.6, -0.2, 3.4], rot: [0, -0.5, 0] },
  { kicker: "03 — Upper", title: "Breathes. Holds. Moves.", text: "Engineered mesh and supportive overlays lock the foot in while letting heat escape.", cam: [0.4, 3.2, 3.2], rot: [0, 0.6, 0] },
  { kicker: "04 — Traction", title: "Grip that reads the ground.", text: "Outsole rubber and tread patterns are tuned for road, turf or court surfaces.", cam: [0.6, -2.6, 3.6], rot: [0.5, Math.PI + 0.4, 0] },
  { kicker: "05 — Fit", title: "Try it on at SV SPORTS.", text: "3D shows you the design — our in-store fitting finds the shoe that suits your foot.", cam: [3.4, 1.2, 4.2], rot: [0, -2.2, 0] },
] as const;

const HOTSPOTS: { pos: [number, number, number]; step: number; label: string; text: string }[] = [
  { pos: [-0.5, -0.45, 0.45], step: 1, label: "Cushioning foam", text: "Soft, responsive midsole for impact absorption." },
  { pos: [0.55, -0.42, 0.45], step: 1, label: "Glow stripe", text: "Reflective accent for visibility at dawn and dusk." },
  { pos: [0.3, 0.48, 0.0], step: 2, label: "Lacing system", text: "Even pressure across the midfoot." },
  { pos: [-1.35, 0.05, 0.25], step: 2, label: "Heel counter", text: "Stabilises the heel through each stride." },
  { pos: [0.4, -0.8, 0], step: 3, label: "Outsole rubber", text: "Durable rubber in high-wear zones." },
];

function Scene({ progress }: { progress: React.RefObject<number> }) {
  const g = useRef<THREE.Group>(null);
  const [step, setStep] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const tmp = new THREE.Vector3();

  useFrame((state) => {
    const p = progress.current ?? 0;
    const f = p * (STEPS.length - 1);
    const i = Math.min(STEPS.length - 2, Math.floor(f));
    const k = THREE.MathUtils.smoothstep(f - i, 0, 1);
    const a = STEPS[i];
    const b = STEPS[i + 1];
    tmp.set(
      THREE.MathUtils.lerp(a.cam[0], b.cam[0], k),
      THREE.MathUtils.lerp(a.cam[1], b.cam[1], k),
      THREE.MathUtils.lerp(a.cam[2], b.cam[2], k),
    );
    state.camera.position.lerp(tmp, 0.08);
    state.camera.lookAt(0, -0.1, 0);
    if (g.current) {
      g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, THREE.MathUtils.lerp(a.rot[0], b.rot[0], k), 0.08);
      g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, THREE.MathUtils.lerp(a.rot[1], b.rot[1], k) + state.pointer.x * 0.2, 0.08);
    }
    const s = Math.round(f);
    if (s !== step) {
      setStep(s);
      setOpen(null);
    }
  });

  return (
    <>
      <StudioLights accent="#FF5B24" rim="#C6FF35" shadowY={-1.1} />
      <group ref={g}>
        <group scale={1.3}>
          <Shoe color="#161616" accent="#C6FF35" />
        </group>
        {HOTSPOTS.map((h, i) =>
          h.step === step ? (
            <Html key={i} position={h.pos} center zIndexRange={[20, 0]}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="hotspot group relative"
                aria-label={h.label}
              >
                <span className="hotspot-dot" />
                <span className={`hotspot-card ${open === i ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                  <strong>{h.label}</strong>
                  <span>{h.text}</span>
                </span>
              </button>
            </Html>
          ) : null,
        )}
      </group>
    </>
  );
}

export default function ScrollStory() {
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!wrap.current) return;
    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progress.current = self.progress;
        setStep(Math.round(self.progress * (STEPS.length - 1)));
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={wrap} className="relative bg-ink" style={{ height: `${STEPS.length * 90}vh` }} aria-label="Scroll-driven 3D shoe anatomy">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(198,255,53,0.10),transparent_60%)]" />
        <LazyCanvas
          className="absolute inset-0 md:left-[30%]"
          camera={{ position: [0, 0.4, 5.6], fov: 35 }}
          fallback={<ProductArt spec={{ kind: "runner", color: "#161616", accent: "#C6FF35" }} className="h-full w-full p-16" />}
        >
          <Scene progress={progress} />
        </LazyCanvas>
        <div className="container-x relative z-10 w-full">
          <div className="max-w-md">
            <p className="kicker text-neon">Anatomy of performance</p>
            <div className="relative mt-6 h-64">
              {STEPS.map((s, i) => (
                <div
                  key={s.kicker}
                  className="absolute inset-0 transition-all duration-700"
                  style={{ opacity: step === i ? 1 : 0, transform: `translateY(${(i - step) * 30}px)` }}
                  aria-hidden={step !== i}
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/50">{s.kicker}</p>
                  <h3 className="display mt-3 text-5xl text-white md:text-6xl">{s.title}</h3>
                  <p className="mt-4 text-white/70">{s.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex gap-2">
              {STEPS.map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === step ? "w-10 bg-neon" : "w-4 bg-white/20"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
