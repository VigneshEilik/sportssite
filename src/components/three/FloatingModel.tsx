"use client";

import * as THREE from "three";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, PresentationControls, Sparkles } from "@react-three/drei";
import { Model, Normalize } from "./Models";
import { StudioLights } from "./Stage";
import { LazyCanvas } from "./LazyCanvas";
import { ProductArt } from "../ProductArt";
import type { ModelSpec } from "@/data/types";

function Spinner({ spec, scale }: { spec: ModelSpec; scale: number }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    if (!g.current) return;
    g.current.rotation.y += dt * 0.35;
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -state.pointer.y * 0.25, 0.05);
    g.current.position.y = Math.min(1, window.scrollY / 900) * 0.8;
  });
  return (
    <group ref={g} scale={scale}>
      <Normalize deps={JSON.stringify(spec)} size={2.6}>
        <Model spec={spec} />
      </Normalize>
    </group>
  );
}

/** Interactive floating hero model: drag to rotate, follows the pointer. */
export default function FloatingModel({
  spec,
  className = "h-[420px]",
  scale = 1,
  sparkles = true,
  eager = false,
}: {
  spec: ModelSpec;
  className?: string;
  scale?: number;
  sparkles?: boolean;
  eager?: boolean;
}) {
  const accent = spec.accent && spec.accent !== "#111" && spec.accent !== "#ffffff" ? spec.accent : "#FF5B24";
  return (
    <LazyCanvas
      eager={eager}
      className={className}
      camera={{ position: [0, 0.3, 5.2], fov: 35 }}
      fallback={<ProductArt spec={spec} className="h-full w-full p-8" />}
    >
      <StudioLights accent={accent} />
      {sparkles && <Sparkles count={50} scale={[6, 4, 4]} size={2} speed={0.3} color={accent} opacity={0.6} />}
      <PresentationControls global={false} snap polar={[-0.4, 0.4]} azimuth={[-1, 1]} cursor>
        <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.7}>
          <Spinner spec={spec} scale={scale} />
        </Float>
      </PresentationControls>
    </LazyCanvas>
  );
}
