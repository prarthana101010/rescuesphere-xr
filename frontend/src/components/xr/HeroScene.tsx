import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

function GlobeCore() {
  const globeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const beaconsRef = useRef<THREE.Group>(null);

  const beaconPositions = useMemo(() => {
    const pts: Array<{ pos: [number, number, number]; color: string }> = [];
    const colors = ['#ef4444', '#22d3ee', '#eab308', '#22c55e', '#f97316', '#38bdf8'];
    for (let i = 0; i < 12; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 12);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.66;
      pts.push({
        pos: [r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)],
        color: colors[i % colors.length],
      });
    }
    return pts;
  }, []);

  useFrame((_, delta) => {
    if (globeRef.current) globeRef.current.rotation.y += delta * 0.16;
    if (beaconsRef.current) beaconsRef.current.rotation.y += delta * 0.16;
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x += delta * 0.12;
      ring2Ref.current.rotation.y -= delta * 0.18;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.35}>
      <group>
        {/* Inner deep navy core */}
        <mesh>
          <sphereGeometry args={[1.56, 36, 36]} />
          <meshStandardMaterial
            color="#0b2459"
            emissive="#123a8a"
            emissiveIntensity={0.45}
            roughness={0.35}
            metalness={0.6}
          />
        </mesh>

        {/* Wireframe geospatial lattice */}
        <mesh ref={globeRef}>
          <sphereGeometry args={[1.63, 28, 20]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.42} />
        </mesh>

        {/* Triage & incident beacons */}
        <group ref={beaconsRef}>
          {beaconPositions.map((b, idx) => (
            <group key={idx} position={b.pos}>
              <mesh>
                <sphereGeometry args={[0.055, 12, 12]} />
                <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={2.2} />
              </mesh>
              <mesh>
                <ringGeometry args={[0.08, 0.115, 20]} />
                <meshBasicMaterial color={b.color} transparent opacity={0.6} side={THREE.DoubleSide} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Orbital rescue arcs */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <torusGeometry args={[2.18, 0.018, 12, 100]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.6} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[Math.PI / 3.4, -0.5, 0.4]}>
          <torusGeometry args={[2.46, 0.012, 12, 100]} />
          <meshStandardMaterial color="#3b82f6" emissive="#60a5fa" emissiveIntensity={1.3} transparent opacity={0.75} />
        </mesh>
      </group>
    </Float>
  );
}

export const HeroScene: React.FC = () => {
  return (
    <div className="h-[360px] w-full sm:h-[440px]">
      <Canvas camera={{ position: [0, 0.4, 5.8], fov: 44 }} dpr={[1, 2]}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[6, 6, 5]} intensity={1.35} color="#a5f3fc" />
        <pointLight position={[-5, -3, 4]} intensity={1.1} color="#2563eb" />
        <Stars radius={45} depth={30} count={900} factor={2.5} saturation={0.3} fade speed={0.8} />
        <GlobeCore />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
      </Canvas>
    </div>
  );
};
