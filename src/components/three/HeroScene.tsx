"use client";

import * as THREE from "three";
import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, PresentationControls, Sparkles } from "@react-three/drei";
import { Football, CricketBat, Shoe, TennisBall, Shuttle, Basketball } from "./Models";
import { StudioLights } from "./Stage";
import { LazyCanvas } from "./LazyCanvas";
import { ProductArt } from "../ProductArt";

function OrbitRings({ color = "#FF5B24" }: { color?: string }) {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (a.current) a.current.rotation.z += dt * 0.9;
    if (b.current) b.current.rotation.z -= dt * 0.6;
  });
  return (
    <group>
      <mesh ref={a} rotation={[1.25, 0.25, 0]}>
        <torusGeometry args={[1.45, 0.012, 8, 160]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh ref={b} rotation={[1.1, -0.5, 0.4]}>
        <torusGeometry args={[1.6, 0.008, 8, 160]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh rotation={[1.25, 0.25, 0]}>
        <torusGeometry args={[1.45, 0.06, 8, 160]} />
        <meshBasicMaterial color={color} transparent opacity={0.12} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Rig() {
  const group = useRef<THREE.Group>(null);
  const shoe = useRef<THREE.Group>(null);
  const ball = useRef<THREE.Group>(null);
  const bat = useRef<THREE.Group>(null);
  const { camera, viewport } = useThree();
  const t0 = useRef<number | null>(null);
  const s = Math.min(1, viewport.width / 9);
  const narrow = viewport.width < 6;

  useFrame((state, dt) => {
    if (t0.current === null) t0.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - t0.current;
    const intro = 1 - Math.pow(1 - Math.min(1, t / 2.4), 3);
    const scroll = Math.min(1.5, window.scrollY / window.innerHeight);
    const px = state.pointer.x;
    const py = state.pointer.y;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px * 0.6, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.3 + py * 0.35, 0.04);
    camera.position.z = 10 - 3.6 * intro + scroll * 1.5;
    camera.lookAt(0, 0, 0);

    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, px * 0.25, 0.05);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -py * 0.1, 0.05);
      group.current.position.y = scroll * 1.2;
    }
    if (shoe.current) {
      shoe.current.rotation.y += dt * 0.35;
      shoe.current.scale.setScalar(intro * 1.05 * s);
    }
    if (ball.current) {
      ball.current.rotation.y += dt * 0.8;
      ball.current.rotation.x += dt * 0.25;
      ball.current.position.x = (narrow ? -0.7 : -3.1) * s - scroll * 2;
    }
    if (bat.current) {
      bat.current.position.x = (narrow ? 1.1 : 3.2) * s + scroll * 2;
      bat.current.rotation.y = Math.sin(t * 0.5) * 0.4 + 0.3;
    }
  });

  return (
    <PresentationControls global snap rotation={[0, 0, 0]} polar={[-0.3, 0.3]} azimuth={[-0.8, 0.8]}>
      <group ref={group}>
        <group ref={shoe} position={[0, narrow ? 0.85 : 0.05, 0.4]} rotation={[0.15, 0, -0.08]}>
          <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
            <Shoe color="#121212" accent="#FF5B24" variant="runner" />
          </Float>
        </group>

        <group position={[0, narrow ? 1.55 : 0.9, -1]}>
          <group ref={ball} scale={0.85 * s}>
            <Football />
            <OrbitRings />
          </group>
        </group>

        <group ref={bat} position={[3.2, narrow ? 1.0 : 0.2, -0.6]} rotation={[0.2, 0.3, -0.35]} scale={0.85 * s}>
          <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
            <CricketBat accent="#C6FF35" />
          </Float>
        </group>

        <Float speed={3} floatIntensity={1.5}>
          <group position={[-1.9 * s, narrow ? 0.3 : -1.4, 1.2]} scale={0.28 * s}>
            <TennisBall />
          </group>
        </Float>
        <Float speed={2.4} floatIntensity={1.2} rotationIntensity={1}>
          <group position={[2.1 * s, 1.7, -2]} scale={0.35 * s}>
            <Shuttle />
          </group>
        </Float>
        <Float speed={1.5} floatIntensity={1}>
          <group position={[-4.6 * s, -1.2, -3.5]} scale={0.6 * s}>
            <Basketball />
          </group>
        </Float>
      </group>
    </PresentationControls>
  );
}

export default function HeroScene() {
  return (
    <LazyCanvas
      eager
      className="absolute inset-0"
      camera={{ position: [0, 0.3, 10], fov: 35 }}
      fallback={
        <div className="flex h-full items-center justify-center gap-6 opacity-80">
          <ProductArt spec={{ kind: "football" }} className="h-40 w-40" />
          <ProductArt spec={{ kind: "runner", color: "#111", accent: "#FF5B24" }} className="h-64 w-64" />
          <ProductArt spec={{ kind: "cricketBat" }} className="h-40 w-40" />
        </div>
      }
    >
      <fog attach="fog" args={["#080808", 8, 18]} />
      <StudioLights accent="#FF5B24" rim="#C6FF35" shadowY={-1.6} />
      <spotLight position={[5, 4, 2]} angle={0.3} penumbra={0.8} intensity={80} color="#ffd8b0" />
      <Sparkles count={120} scale={[14, 7, 6]} size={2.2} speed={0.35} color="#FF5B24" opacity={0.7} />
      <Sparkles count={60} scale={[14, 7, 6]} size={1.6} speed={0.25} color="#C6FF35" opacity={0.5} />
      <Rig />
    </LazyCanvas>
  );
}
