"use client";

import { Environment, Lightformer, ContactShadows } from "@react-three/drei";

/** Studio lighting built from local light-formers (no external HDR download). */
export function StudioLights({ accent = "#FF5B24", rim = "#C6FF35", shadows = true, shadowY = -1.35 }: { accent?: string; rim?: string; shadows?: boolean; shadowY?: number }) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <spotLight position={[4, 6, 4]} angle={0.4} penumbra={1} intensity={60} castShadow color="#ffffff" />
      <pointLight position={[-4, 1, -3]} intensity={25} color={accent} />
      <pointLight position={[4, -1, -3]} intensity={18} color={rim} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={2} position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color={accent} />
        <Lightformer form="rect" intensity={1.5} position={[6, 1, 0]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color={rim} />
        <Lightformer form="circle" intensity={4} position={[0, 6, 2]} scale={3} />
        <Lightformer form="ring" intensity={1} position={[0, -3, 4]} scale={4} color="#ffffff" />
      </Environment>
      {shadows && <ContactShadows position={[0, shadowY, 0]} opacity={0.55} scale={8} blur={2.6} far={3} resolution={512} />}
    </>
  );
}
