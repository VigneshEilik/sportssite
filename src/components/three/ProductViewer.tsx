"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { CameraControls, CameraControlsImpl, Float } from "@react-three/drei";
import { Rotate3d, ZoomIn, ZoomOut, RefreshCcw, Pause, Play } from "lucide-react";
import { Model, Normalize } from "./Models";
import { StudioLights } from "./Stage";
import { LazyCanvas } from "./LazyCanvas";
import { ProductArt } from "../ProductArt";
import type { ModelSpec } from "@/data/types";

const ANGLES: { label: string; pos: [number, number, number] }[] = [
  { label: "3/4", pos: [3.2, 1.4, 3.6] },
  { label: "Front", pos: [0, 0.3, 5] },
  { label: "Side", pos: [5, 0.3, 0] },
  { label: "Back", pos: [0, 0.4, -5] },
  { label: "Top", pos: [0.01, 5.2, 0.6] },
];

function AutoRotate({ controls, enabled }: { controls: React.RefObject<CameraControls | null>; enabled: boolean }) {
  useFrame((_, dt) => {
    if (enabled && controls.current) controls.current.azimuthAngle += dt * 0.45;
  });
  return null;
}

export default function ProductViewer({
  spec,
  className = "h-[520px]",
  dark = true,
  showToolbar = true,
  label,
  wheelZoom = true,
}: {
  spec: ModelSpec;
  className?: string;
  dark?: boolean;
  showToolbar?: boolean;
  label?: string;
  wheelZoom?: boolean;
}) {
  const controls = useRef<CameraControls | null>(null);
  const [auto, setAuto] = useState(true);
  const [angle, setAngle] = useState("3/4");

  useEffect(() => {
    const c = controls.current;
    if (!c) return;
    const a = ANGLES[0].pos;
    c.setLookAt(a[0], a[1], a[2], 0, 0, 0, false);
  }, [spec.kind]);

  const go = (label: string) => {
    const a = ANGLES.find((x) => x.label === label)!;
    setAngle(label);
    setAuto(false);
    controls.current?.setLookAt(a.pos[0], a.pos[1], a.pos[2], 0, 0, 0, true);
  };

  return (
    <div className={`relative overflow-hidden rounded-3xl ${dark ? "bg-studio" : "bg-studio-light"} ${className}`}>
      <LazyCanvas
        className="absolute inset-0"
        camera={{ position: ANGLES[0].pos, fov: 32 }}
        fallback={<ProductArt spec={spec} className="h-full w-full p-10" />}
      >
        <StudioLights accent={spec.accent ?? "#FF5B24"} />
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.5}>
          <Normalize deps={JSON.stringify(spec)} size={2.35}>
            <Model spec={spec} />
          </Normalize>
        </Float>
        <CameraControls
          ref={controls}
          minDistance={2.6}
          maxDistance={9}
          smoothTime={0.35}
          mouseButtons={{
            left: CameraControlsImpl.ACTION.ROTATE,
            middle: CameraControlsImpl.ACTION.DOLLY,
            right: CameraControlsImpl.ACTION.NONE,
            wheel: wheelZoom ? CameraControlsImpl.ACTION.DOLLY : CameraControlsImpl.ACTION.NONE,
          }}
          onStart={() => setAuto(false)}
        />
        <AutoRotate controls={controls} enabled={auto} />
      </LazyCanvas>

      <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur">
        <Rotate3d size={14} className="text-neon" /> Real-time 3D {label ? `· ${label}` : ""}
      </div>

      {showToolbar && (
        <div className="absolute inset-x-0 bottom-4 flex flex-wrap items-center justify-center gap-2 px-4">
          <div className="flex rounded-full border border-white/10 bg-black/55 p-1 backdrop-blur">
            {ANGLES.map((a) => (
              <button
                key={a.label}
                onClick={() => go(a.label)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${angle === a.label ? "bg-white text-black" : "text-white/70 hover:text-white"}`}
                aria-label={`View ${a.label}`}
              >
                {a.label}
              </button>
            ))}
          </div>
          <div className="flex rounded-full border border-white/10 bg-black/55 p-1 text-white backdrop-blur">
            <button className="viewer-btn" aria-label="Zoom in" onClick={() => controls.current?.dolly(1, true)}><ZoomIn size={16} /></button>
            <button className="viewer-btn" aria-label="Zoom out" onClick={() => controls.current?.dolly(-1, true)}><ZoomOut size={16} /></button>
            <button className="viewer-btn" aria-label={auto ? "Pause rotation" : "Auto rotate"} onClick={() => setAuto((v) => !v)}>
              {auto ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button className="viewer-btn" aria-label="Reset view" onClick={() => { go("3/4"); setAuto(true); }}><RefreshCcw size={16} /></button>
          </div>
        </div>
      )}
      <p className="pointer-events-none absolute right-5 top-5 hidden text-[11px] uppercase tracking-[0.2em] text-white/50 md:block">Drag to rotate · Scroll / pinch to zoom</p>
    </div>
  );
}
