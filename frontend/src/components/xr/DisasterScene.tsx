import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';
import {
  CheckCircle2,
  Compass,
  Flag,
  Glasses,
  Radio,
  RotateCcw,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import type { TriageCategory } from '../../types';
import { TRIAGE_META, formatDuration } from '../../lib/utils';

export type ScenarioType = 'flood' | 'earthquake' | 'fire' | 'mass_casualty';

export interface SimVictim {
  id: string;
  label: string;
  age: number;
  position: [number, number, number];
  injury: string;
  respirations: number;
  pulseOrRefill: string;
  mentalStatus: string;
  canWalk: boolean;
  expected: TriageCategory;
  rationale: string;
}

export const SCENARIO_VICTIMS: Record<ScenarioType, SimVictim[]> = {
  flood: [
    {
      id: 'FL-1',
      label: 'Rooftop Stranded Victim A',
      age: 38,
      position: [-6, 2.2, -4],
      injury: 'Severe hypothermia, labored breathing after cold water immersion.',
      respirations: 34,
      pulseOrRefill: 'Cap refill 3.6s (weak radial)',
      mentalStatus: 'Confused / responds to voice',
      canWalk: false,
      expected: 'RED',
      rationale: 'RR > 30 and delayed capillary refill (>2s) indicate immediate priority.',
    },
    {
      id: 'FL-2',
      label: 'Balcony Survivor B',
      age: 29,
      position: [5.5, 1.5, -5.2],
      injury: 'Closed lower-leg fracture, shivering, oriented.',
      respirations: 20,
      pulseOrRefill: 'Cap refill 1.5s (strong)',
      mentalStatus: 'Alert & obeys commands',
      canWalk: false,
      expected: 'YELLOW',
      rationale: 'Non-ambulatory, RR < 30, good perfusion, follows commands.',
    },
    {
      id: 'FL-3',
      label: 'Elevated Walkway Survivor C',
      age: 22,
      position: [-2, 0.75, 5],
      injury: 'Minor hand cuts, able to climb ladder unaided.',
      respirations: 16,
      pulseOrRefill: 'Cap refill 1.1s',
      mentalStatus: 'Alert',
      canWalk: true,
      expected: 'GREEN',
      rationale: 'Ambulatory with minor injuries — direct to High-Ground Exit.',
    },
    {
      id: 'FL-4',
      label: 'Debris Island Victim D',
      age: 54,
      position: [6.8, 0.65, 3.8],
      injury: 'Deep laceration with brisk venous ooze, controlled with pressure.',
      respirations: 22,
      pulseOrRefill: 'Cap refill 1.8s',
      mentalStatus: 'Alert & oriented',
      canWalk: false,
      expected: 'YELLOW',
      rationale: 'Non-ambulatory but stable airway, breathing, perfusion, and mental status.',
    },
  ],
  earthquake: [
    {
      id: 'EQ-1',
      label: 'Trapped Occupant A',
      age: 42,
      position: [-5.5, 0.5, -3.5],
      injury: 'Crush injury to pelvis/thigh under fallen beam, pale and sweaty.',
      respirations: 32,
      pulseOrRefill: 'Cap refill 3.8s (absent radial)',
      mentalStatus: 'Responds to pain only',
      canWalk: false,
      expected: 'RED',
      rationale: 'Impaired perfusion, RR > 30, and altered mental status require immediate rescue.',
    },
    {
      id: 'EQ-2',
      label: 'Stairwell Victim B',
      age: 31,
      position: [3.2, 0.5, -5.8],
      injury: 'Suspected wrist fracture and moderate forehead laceration.',
      respirations: 19,
      pulseOrRefill: 'Cap refill 1.4s',
      mentalStatus: 'Alert',
      canWalk: true,
      expected: 'GREEN',
      rationale: 'Ambulatory and alert — minor priority after clearance from rubble.',
    },
    {
      id: 'EQ-3',
      label: 'Atrium Victim C',
      age: 47,
      position: [5.8, 0.5, 2.2],
      injury: 'Possible rib fractures, cannot stand without assistance.',
      respirations: 24,
      pulseOrRefill: 'Cap refill 1.7s',
      mentalStatus: 'Alert & obeys commands',
      canWalk: false,
      expected: 'YELLOW',
      rationale: 'Non-ambulatory, stable respirations (<30) and perfusion.',
    },
    {
      id: 'EQ-4',
      label: 'Collapsed Slab Victim D',
      age: 61,
      position: [-4.2, 0.5, 5.2],
      injury: 'Massive cranial/torso trauma; no respirations after airway reposition.',
      respirations: 0,
      pulseOrRefill: 'No palpable pulse',
      mentalStatus: 'Unresponsive',
      canWalk: false,
      expected: 'BLACK',
      rationale: 'Apneic despite airway maneuver under START mass-casualty protocol (personnel-verified).',
    },
  ],
  fire: [
    {
      id: 'FR-1',
      label: 'Corridor Worker A',
      age: 36,
      position: [-5.8, 0.5, -3],
      injury: 'Facial soot, hoarse cough, severe inhalation distress.',
      respirations: 35,
      pulseOrRefill: 'Cap refill 2.9s',
      mentalStatus: 'Anxious / verbal',
      canWalk: false,
      expected: 'RED',
      rationale: 'Airway burn risk with RR > 30 and poor perfusion requires immediate extraction.',
    },
    {
      id: 'FR-2',
      label: 'Storage Bay Worker B',
      age: 26,
      position: [4.2, 0.5, -4.2],
      injury: 'Partial-thickness burn on forearm, alert and walking toward exit.',
      respirations: 18,
      pulseOrRefill: 'Cap refill 1.2s',
      mentalStatus: 'Alert',
      canWalk: true,
      expected: 'GREEN',
      rationale: 'Ambulatory minor burn — escort quickly through green EXIT bay.',
    },
    {
      id: 'FR-3',
      label: 'Loading Dock Worker C',
      age: 49,
      position: [5.5, 0.5, 3.6],
      injury: 'Sprained ankle during rush + mild smoke irritation.',
      respirations: 21,
      pulseOrRefill: 'Cap refill 1.5s',
      mentalStatus: 'Alert',
      canWalk: false,
      expected: 'YELLOW',
      rationale: 'Cannot walk safely on injured ankle, stable vitals — delayed transport.',
    },
    {
      id: 'FR-4',
      label: 'Mezzanine Victim D',
      age: 44,
      position: [-2.6, 0.5, 4.6],
      injury: 'Severe torso burns and deteriorating responsiveness.',
      respirations: 8,
      pulseOrRefill: 'Cap refill 3.4s',
      mentalStatus: 'Pain only',
      canWalk: false,
      expected: 'RED',
      rationale: 'RR < 10 and altered mental status indicate imminent respiratory failure.',
    },
  ],
  mass_casualty: [
    {
      id: 'MC-1',
      label: 'Passenger A (Front Cabin)',
      age: 33,
      position: [-6.5, 0.5, -2.5],
      injury: 'Arterial hemorrhage left arm, tourniquet required.',
      respirations: 29,
      pulseOrRefill: 'Cap refill 3.5s',
      mentalStatus: 'Verbal / dizzy',
      canWalk: false,
      expected: 'RED',
      rationale: 'Uncontrolled hemorrhage and delayed capillary refill (>2s).',
    },
    {
      id: 'MC-2',
      label: 'Passenger B (Curb)',
      age: 24,
      position: [-3.2, 0.5, -5.8],
      injury: 'Small glass cuts on cheek, walking around scene.',
      respirations: 16,
      pulseOrRefill: 'Cap refill 1.0s',
      mentalStatus: 'Alert',
      canWalk: true,
      expected: 'GREEN',
      rationale: 'Walking wounded — guide to Green staging tarp.',
    },
    {
      id: 'MC-3',
      label: 'Passenger C (Rear Door)',
      age: 57,
      position: [1.8, 0.5, -4.5],
      injury: 'Dislocated hip, stable airway, lucid.',
      respirations: 20,
      pulseOrRefill: 'Cap refill 1.6s',
      mentalStatus: 'Alert & obeys',
      canWalk: false,
      expected: 'YELLOW',
      rationale: 'Non-ambulatory with normal RR and perfusion.',
    },
    {
      id: 'MC-4',
      label: 'Passenger D (Median)',
      age: 40,
      position: [6.2, 0.5, -1.8],
      injury: 'Unresponsive, open head wound, no breathing after jaw thrust.',
      respirations: 0,
      pulseOrRefill: 'No pulse',
      mentalStatus: 'Unresponsive',
      canWalk: false,
      expected: 'BLACK',
      rationale: 'Expectant/deceased under START protocol after airway attempt.',
    },
    {
      id: 'MC-5',
      label: 'Passenger E (Bus Side)',
      age: 66,
      position: [4.2, 0.5, 4.2],
      injury: 'Chest wall contusion, mild dyspnea, follows commands.',
      respirations: 26,
      pulseOrRefill: 'Cap refill 1.9s',
      mentalStatus: 'Alert',
      canWalk: false,
      expected: 'YELLOW',
      rationale: 'Stable for delayed monitoring and ambulance wave 2.',
    },
    {
      id: 'MC-6',
      label: 'Passenger F (Ejected)',
      age: 28,
      position: [-4.0, 0.5, 4.4],
      injury: 'Rapid shallow breathing, suspected tension pneumothorax.',
      respirations: 36,
      pulseOrRefill: 'Cap refill 3.2s',
      mentalStatus: 'Confused',
      canWalk: false,
      expected: 'RED',
      rationale: 'RR > 30 with altered mental status demands immediate care.',
    },
  ],
};

// Keyboard WASD movement inside the 3D scene
const WalkController: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  const { camera } = useThree();
  const keys = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = true;
    };
    const up = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useFrame((_, delta) => {
    if (!enabled) return;
    const speed = 7.5 * delta;
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    if (keys.current['w'] || keys.current['arrowup']) camera.position.addScaledVector(forward, speed);
    if (keys.current['s'] || keys.current['arrowdown']) camera.position.addScaledVector(forward, -speed);
    if (keys.current['d'] || keys.current['arrowright']) camera.position.addScaledVector(right, speed);
    if (keys.current['a'] || keys.current['arrowleft']) camera.position.addScaledVector(right, -speed);
    if (keys.current['e']) camera.position.y = Math.min(20, camera.position.y + speed * 0.7);
    if (keys.current['q']) camera.position.y = Math.max(1.8, camera.position.y - speed * 0.7);

    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -18, 18);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -18, 18);
  });

  return null;
};

// Bridge to native WebXR VR session inside Three.js renderer
const XRSessionBridge: React.FC<{
  registerToggle: (fn: () => Promise<boolean>) => void;
}> = ({ registerToggle }) => {
  const { gl } = useThree();
  useEffect(() => {
    gl.xr.enabled = true;
    const startVR = async () => {
      const nav = navigator as Navigator & {
        xr?: {
          isSessionSupported: (mode: string) => Promise<boolean>;
          requestSession: (mode: string, opts?: Record<string, unknown>) => Promise<Parameters<typeof gl.xr.setSession>[0]>;
        };
      };
      if (!nav.xr) return false;
      const supported = await nav.xr.isSessionSupported('immersive-vr');
      if (!supported) return false;
      const session = await nav.xr.requestSession('immersive-vr', {
        optionalFeatures: ['local-floor', 'bounded-floor'],
      });
      await gl.xr.setSession(session);
      return true;
    };
    registerToggle(startVR);
  }, [gl, registerToggle]);
  return null;
};

// Animated flame / water / beacon helpers
const RisingFlames: React.FC<{ positions: Array<[number, number, number]> }> = ({ positions }) => {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      const t = clock.getElapsedTime() * 6 + i * 1.3;
      child.scale.y = 0.85 + Math.sin(t) * 0.25;
      child.rotation.y = t * 0.4;
    });
  });
  return (
    <group ref={group}>
      {positions.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh position={[0, 1.0, 0]}>
            <coneGeometry args={[0.9, 2.2, 8]} />
            <meshStandardMaterial color="#f97316" emissive="#ef4444" emissiveIntensity={2.2} transparent opacity={0.85} />
          </mesh>
          <mesh position={[0, 0.65, 0]}>
            <coneGeometry args={[0.5, 1.3, 8]} />
            <meshStandardMaterial color="#fde047" emissive="#facc15" emissiveIntensity={2.8} transparent opacity={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const AnimatedWater: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.position.y = 0.32 + Math.sin(clock.getElapsedTime() * 1.1) * 0.08;
    }
  });
  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.32, 0]}>
      <planeGeometry args={[46, 46, 24, 24]} />
      <meshStandardMaterial
        color="#0284c7"
        emissive="#0369a1"
        emissiveIntensity={0.28}
        transparent
        opacity={0.76}
        roughness={0.18}
        metalness={0.45}
      />
    </mesh>
  );
};

// Animated rescue boat patrolling flooded blocks
const PatrolRescueBoat: React.FC = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * 0.45;
    ref.current.position.x = Math.sin(t) * 2.8;
    ref.current.position.z = -0.8 + Math.cos(t * 2) * 1.2;
    ref.current.position.y = 0.56 + Math.sin(t * 4) * 0.06;
    ref.current.rotation.y = Math.cos(t) * 0.45;
    ref.current.rotation.z = Math.sin(t * 3) * 0.04;
  });
  return (
    <group ref={ref}>
      <mesh castShadow>
        <boxGeometry args={[1.6, 0.45, 3.4]} />
        <meshStandardMaterial color="#f97316" emissive="#ea580c" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, 0.48, -0.5]}>
        <boxGeometry args={[0.9, 0.45, 0.9]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      <mesh position={[0, 0.85, -0.5]}>
        <sphereGeometry args={[0.14, 10, 10]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={2.6} />
      </mesh>
    </group>
  );
};

// 3D falling rain inside flood simulation
const FloodRainParticles: React.FC = () => {
  const group = useRef<THREE.Group>(null);
  const drops = useMemo(
    () =>
      Array.from({ length: 48 }, () => ({
        x: (Math.random() - 0.5) * 32,
        y: Math.random() * 14 + 1,
        z: (Math.random() - 0.5) * 32,
        speed: 10 + Math.random() * 6,
      })),
    []
  );
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      const d = drops[i];
      child.position.y -= d.speed * delta;
      if (child.position.y < 0.2) child.position.y = 14 + Math.random() * 3;
    });
  });
  return (
    <group ref={group}>
      {drops.map((d, i) => (
        <mesh key={i} position={[d.x, d.y, d.z]}>
          <boxGeometry args={[0.03, 0.85, 0.03]} />
          <meshBasicMaterial color="#bae6fd" transparent opacity={0.45} />
        </mesh>
      ))}
    </group>
  );
};

// Rising smoke puffs + glowing embers for fire scenario
const FireSmokeAndEmbers: React.FC = () => {
  const smokeRef = useRef<THREE.Group>(null);
  const emberRef = useRef<THREE.Group>(null);
  const puffs = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        x: -6 + (i % 5) * 3 + (Math.random() - 0.5),
        z: -6 + Math.floor(i / 5) * 2.5,
        offset: Math.random() * 6,
      })),
    []
  );
  const embers = useMemo(
    () =>
      Array.from({ length: 22 }, () => ({
        x: (Math.random() - 0.5) * 16,
        z: -7 + Math.random() * 10,
        offset: Math.random() * 5,
        speed: 1.5 + Math.random() * 2,
      })),
    []
  );
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (smokeRef.current) {
      smokeRef.current.children.forEach((child, i) => {
        const p = puffs[i];
        const cycle = (t * 0.6 + p.offset) % 6;
        child.position.y = 1.6 + cycle * 1.1;
        const s = 0.65 + cycle * 0.22;
        child.scale.set(s, s, s);
      });
    }
    if (emberRef.current) {
      emberRef.current.children.forEach((child, i) => {
        const e = embers[i];
        const cycle = (t * e.speed + e.offset) % 7;
        child.position.y = 0.8 + cycle * 1.2;
        child.position.x = e.x + Math.sin(t * 2 + e.offset) * 0.4;
      });
    }
  });
  return (
    <>
      <group ref={smokeRef}>
        {puffs.map((p, i) => (
          <mesh key={i} position={[p.x, 2, p.z]}>
            <sphereGeometry args={[0.9, 8, 8]} />
            <meshStandardMaterial color="#334155" transparent opacity={0.34} />
          </mesh>
        ))}
      </group>
      <group ref={emberRef}>
        {embers.map((e, i) => (
          <mesh key={i} position={[e.x, 1, e.z]}>
            <sphereGeometry args={[0.08, 6, 6]} />
            <meshBasicMaterial color="#fbbf24" />
          </mesh>
        ))}
      </group>
    </>
  );
};

// Flashing ambulance red/blue strobes for MCI scenario
const AmbulanceLightbar: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const redRef = useRef<THREE.MeshStandardMaterial>(null);
  const blueRef = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    const flip = Math.sin(clock.getElapsedTime() * 14) > 0;
    if (redRef.current) redRef.current.emissiveIntensity = flip ? 4.5 : 0.2;
    if (blueRef.current) blueRef.current.emissiveIntensity = flip ? 0.2 : 4.5;
  });
  return (
    <group position={position}>
      <mesh position={[-0.45, 0, 0]}>
        <boxGeometry args={[0.6, 0.22, 0.35]} />
        <meshStandardMaterial ref={redRef} color="#ef4444" emissive="#ef4444" emissiveIntensity={3} />
      </mesh>
      <mesh position={[0.45, 0, 0]}>
        <boxGeometry args={[0.6, 0.22, 0.35]} />
        <meshStandardMaterial ref={blueRef} color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
};

// Drifting earthquake dust motes + flashing amber beacon
const QuakeDustAndStrobe: React.FC = () => {
  const strobeRef = useRef<THREE.PointLight>(null);
  const dustRef = useRef<THREE.Group>(null);
  const specks = useMemo(
    () =>
      Array.from({ length: 24 }, () => ({
        x: (Math.random() - 0.5) * 18,
        y: 0.6 + Math.random() * 6,
        z: (Math.random() - 0.5) * 16,
        phase: Math.random() * 6.28,
      })),
    []
  );
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (strobeRef.current) strobeRef.current.intensity = Math.sin(t * 7) > 0 ? 5.2 : 0.4;
    if (dustRef.current) {
      dustRef.current.children.forEach((child, i) => {
        const s = specks[i];
        child.position.y = s.y + Math.sin(t * 0.7 + s.phase) * 0.55;
        child.position.x = s.x + Math.cos(t * 0.4 + s.phase) * 0.45;
      });
    }
  });
  return (
    <>
      <pointLight ref={strobeRef} position={[-5.5, 2.4, -3.5]} color="#f59e0b" intensity={4} distance={12} />
      <group ref={dustRef}>
        {specks.map((s, i) => (
          <mesh key={i} position={[s.x, s.y, s.z]}>
            <sphereGeometry args={[0.1, 6, 6]} />
            <meshBasicMaterial color="#cbd5e1" transparent opacity={0.45} />
          </mesh>
        ))}
      </group>
    </>
  );
};

// Pulsing directional chevrons along the green evacuation path to SAFE EXIT
const EvacGuideChevrons: React.FC = () => {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime() * 2.2;
    group.current.children.forEach((child, i) => {
      const z = 2.6 + ((t + i * 2.1) % 7.8);
      child.position.z = z;
    });
  });
  return (
    <group ref={group}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, 0.14, 3 + i * 2]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.42, 0.7, 3]} />
          <meshBasicMaterial color="#34d399" transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
};

const VictimFigure: React.FC<{
  victim: SimVictim;
  assigned?: TriageCategory;
  selected: boolean;
  onSelect: () => void;
}> = ({ victim, assigned, selected, onSelect }) => {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ringRef.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 3.5) * 0.16;
      ringRef.current.scale.set(s, s, 1);
    }
  });
  const beaconHex = assigned ? TRIAGE_META[assigned].hex : '#38bdf8';

  return (
    <group
      position={victim.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Pulsing selection ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <ringGeometry args={[0.55, 0.78, 28]} />
        <meshBasicMaterial color={selected ? '#ffffff' : beaconHex} side={THREE.DoubleSide} transparent opacity={0.9} />
      </mesh>
      {/* Stylized person silhouette */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <capsuleGeometry args={[0.22, 0.45, 6, 12]} />
        <meshStandardMaterial
          color={assigned ? beaconHex : '#e2e8f0'}
          emissive={beaconHex}
          emissiveIntensity={selected ? 1.1 : 0.45}
        />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      {/* Floating tag marker */}
      <mesh position={[0, 1.55, 0]}>
        <octahedronGeometry args={[0.2]} />
        <meshStandardMaterial color={beaconHex} emissive={beaconHex} emissiveIntensity={2.0} />
      </mesh>
      {/* Vertical distress light beam (visible before triage so nobody misses a person) */}
      {!assigned && (
        <mesh position={[0, 3.2, 0]}>
          <cylinderGeometry args={[0.06, 0.22, 4.4, 8]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.26} />
        </mesh>
      )}
      <Text position={[0, 2.02, 0]} fontSize={0.32} color="#f8fafc" anchorX="center" anchorY="middle" outlineWidth={0.04} outlineColor="#040a18">
        {assigned ? `${victim.id} · ${assigned}` : `${victim.id} · INSPECT`}
      </Text>
    </group>
  );
};

const SceneEnvironment: React.FC<{
  scenarioType: ScenarioType;
  victims: SimVictim[];
  assignments: Record<string, TriageCategory>;
  selectedId: string | null;
  exitConfirmed: boolean;
  radioConfirmed: boolean;
  onSelectVictim: (v: SimVictim) => void;
  onConfirmExit: () => void;
  onConfirmRadio: () => void;
}> = ({
  scenarioType,
  victims,
  assignments,
  selectedId,
  exitConfirmed,
  radioConfirmed,
  onSelectVictim,
  onConfirmExit,
  onConfirmRadio,
}) => {
  const skyColor =
    scenarioType === 'flood'
      ? '#061a36'
      : scenarioType === 'earthquake'
      ? '#171a26'
      : scenarioType === 'fire'
      ? '#210e0c'
      : '#09142c';

  const fogColor =
    scenarioType === 'fire' ? '#2c110c' : scenarioType === 'earthquake' ? '#1c2230' : '#081b38';

  const exitPos: [number, number, number] = [0, 0.2, 11.2];
  const radioPos: [number, number, number] = [-10.5, 0.2, 0.5];

  return (
    <>
      <color attach="background" args={[skyColor]} />
      <fog attach="fog" args={[fogColor, 18, 48]} />
      <ambientLight intensity={scenarioType === 'fire' ? 0.55 : 0.65} />
      <directionalLight position={[12, 18, 10]} intensity={1.15} castShadow color={scenarioType === 'fire' ? '#fed7aa' : '#bae6fd'} />
      <pointLight position={[-10, 8, -8]} intensity={0.9} color={scenarioType === 'fire' ? '#ef4444' : '#38bdf8'} />

      {/* Ground Base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
        <planeGeometry args={[48, 48]} />
        <meshStandardMaterial color={scenarioType === 'mass_casualty' ? '#1e293b' : '#0f172a'} roughness={0.9} />
      </mesh>
      <gridHelper args={[44, 22, '#1d4ed8', '#102447']} position={[0, 0.02, 0]} />

      {/* Scenario-specific geometry */}
      {scenarioType === 'flood' && (
        <>
          <AnimatedWater />
          <FloodRainParticles />
          {/* Submerged buildings & elevated rooftop platforms */}
          <mesh position={[-6, 1.0, -4]} castShadow receiveShadow>
            <boxGeometry args={[4.2, 2.0, 4.2]} />
            <meshStandardMaterial color="#334155" roughness={0.7} />
          </mesh>
          <mesh position={[5.5, 0.65, -5.2]} castShadow receiveShadow>
            <boxGeometry args={[3.8, 1.3, 3.8]} />
            <meshStandardMaterial color="#475569" roughness={0.7} />
          </mesh>
          <mesh position={[-2, 0.3, 5]} castShadow receiveShadow>
            <boxGeometry args={[3.8, 0.6, 3.4]} />
            <meshStandardMaterial color="#3b4d68" />
          </mesh>
          <mesh position={[6.8, 0.25, 3.8]} castShadow receiveShadow>
            <boxGeometry args={[3.6, 0.5, 3.0]} />
            <meshStandardMaterial color="#3b4d68" />
          </mesh>
          <PatrolRescueBoat />
        </>
      )}

      {scenarioType === 'earthquake' && (
        <>
          {/* Collapsed tilted concrete slabs */}
          <mesh position={[-5.5, 1.4, -7.2]} rotation={[0.42, 0.15, -0.25]} castShadow receiveShadow>
            <boxGeometry args={[7, 0.6, 5]} />
            <meshStandardMaterial color="#475569" roughness={0.95} />
          </mesh>
          <mesh position={[5.2, 1.1, -7.5]} rotation={[0.25, -0.35, 0.3]} castShadow receiveShadow>
            <boxGeometry args={[6.2, 0.55, 4.4]} />
            <meshStandardMaterial color="#64748b" roughness={0.95} />
          </mesh>
          <mesh position={[-1.5, 0.45, 0.4]} rotation={[0.1, 0.4, 0.2]} castShadow>
            <dodecahedronGeometry args={[1.1, 0]} />
            <meshStandardMaterial color="#334155" roughness={1} />
          </mesh>
          <mesh position={[2.2, 0.55, -0.8]} rotation={[0.2, 0.8, 0.1]} castShadow>
            <dodecahedronGeometry args={[0.9, 0]} />
            <meshStandardMaterial color="#475569" roughness={1} />
          </mesh>
          <QuakeDustAndStrobe />
        </>
      )}

      {scenarioType === 'fire' && (
        <>
          {/* Industrial warehouse walls */}
          <mesh position={[0, 2.4, -8.5]} castShadow receiveShadow>
            <boxGeometry args={[20, 4.8, 0.6]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[-9.7, 2.4, -1]} castShadow>
            <boxGeometry args={[0.6, 4.8, 15]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <mesh position={[9.7, 2.4, -1]} castShadow>
            <boxGeometry args={[0.6, 4.8, 15]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>
          <RisingFlames positions={[[-3, 0, -6.5], [2.4, 0, -6.2], [7.2, 0, -2.5], [-7.2, 0, 1.8]]} />
          <FireSmokeAndEmbers />
          <pointLight position={[0, 3.5, -5.5]} color="#f97316" intensity={6} distance={18} />
        </>
      )}

      {scenarioType === 'mass_casualty' && (
        <>
          {/* Highway lanes & triage tarps */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
            <planeGeometry args={[28, 8]} />
            <meshStandardMaterial color="#111827" roughness={0.85} />
          </mesh>
          {/* Color-coded START staging tarps */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-6.5, 0.05, 8.2]}>
            <planeGeometry args={[3.4, 2.2]} />
            <meshStandardMaterial color="#ef4444" emissive="#991b1b" emissiveIntensity={0.45} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.4, 0.05, 8.2]}>
            <planeGeometry args={[3.4, 2.2]} />
            <meshStandardMaterial color="#eab308" emissive="#854d0e" emissiveIntensity={0.4} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.7, 0.05, 8.2]}>
            <planeGeometry args={[3.4, 2.2]} />
            <meshStandardMaterial color="#22c55e" emissive="#166534" emissiveIntensity={0.4} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[5.8, 0.05, 8.2]}>
            <planeGeometry args={[3.4, 2.2]} />
            <meshStandardMaterial color="#334155" />
          </mesh>
          {/* Damaged vehicles */}
          <mesh position={[-1.4, 0.8, -0.5]} rotation={[0, 0.35, 0]} castShadow>
            <boxGeometry args={[2.2, 1.5, 5.2]} />
            <meshStandardMaterial color="#60a5fa" metalness={0.35} roughness={0.4} />
          </mesh>
          <mesh position={[2.8, 0.65, 0.6]} rotation={[0, -0.45, 0.08]} castShadow>
            <boxGeometry args={[1.9, 1.1, 3.8]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.4} roughness={0.4} />
          </mesh>
          {/* Ambulance silhouette with flashing red/blue lightbar */}
          <mesh position={[9.2, 1.0, 7.6]} castShadow>
            <boxGeometry args={[2.2, 2.0, 4.4]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
          <AmbulanceLightbar position={[9.2, 2.15, 6.4]} />
        </>
      )}

      {/* Safe Evacuation Corridor Path + Animated Guide Arrows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.09, 6.2]}>
        <planeGeometry args={[1.6, 8.5]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.45} />
      </mesh>
      <EvacGuideChevrons />

      {/* Safe Evacuation EXIT Beacon */}
      <group position={exitPos} onClick={(e) => { e.stopPropagation(); onConfirmExit(); }}>
        <mesh position={[0, 1.4, 0]}>
          <boxGeometry args={[3.6, 2.6, 0.35]} />
          <meshStandardMaterial
            color={exitConfirmed ? '#10b981' : '#059669'}
            emissive={exitConfirmed ? '#34d399' : '#10b981'}
            emissiveIntensity={exitConfirmed ? 1.8 : 0.9}
          />
        </mesh>
        <Text position={[0, 3.3, 0]} fontSize={0.55} color="#a7f3d0" anchorX="center" outlineWidth={0.05} outlineColor="#040a18">
          {exitConfirmed ? 'EXIT CONFIRMED ✓' : 'SAFE EXIT · CLICK'}
        </Text>
      </group>

      {/* Rescue Coordination Radio Beacon */}
      <group position={radioPos} onClick={(e) => { e.stopPropagation(); onConfirmRadio(); }}>
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.32, 0.52, 2.6, 12]} />
          <meshStandardMaterial
            color={radioConfirmed ? '#22d3ee' : '#2563eb'}
            emissive={radioConfirmed ? '#22d3ee' : '#3b82f6'}
            emissiveIntensity={1.5}
          />
        </mesh>
        <mesh position={[0, 3.1, 0]}>
          <sphereGeometry args={[0.42, 16, 16]} />
          <meshStandardMaterial color={radioConfirmed ? '#67e8f9' : '#60a5fa'} emissive="#22d3ee" emissiveIntensity={2.0} />
        </mesh>
        <Text position={[0, 3.9, 0]} fontSize={0.4} color="#a5f3fc" anchorX="center" outlineWidth={0.05} outlineColor="#040a18">
          {radioConfirmed ? 'COMMAND LINKED ✓' : 'RADIO BEACON · CLICK'}
        </Text>
      </group>

      {/* Interactive Victims */}
      {victims.map((v) => (
        <VictimFigure
          key={v.id}
          victim={v}
          assigned={assignments[v.id]}
          selected={selectedId === v.id}
          onSelect={() => onSelectVictim(v)}
        />
      ))}
    </>
  );
};

interface DisasterSceneProps {
  scenarioType: ScenarioType;
  scenarioTitle: string;
  onComplete: (result: {
    mode: 'desktop_3d' | 'webxr_vr';
    score: number;
    elapsedSeconds: number;
    triageAccuracy: number;
    completedObjectives: string[];
    triageResults: Array<{ victimId: string; chosen: TriageCategory; expected: TriageCategory; correct: boolean }>;
  }) => void;
}

export const DisasterScene: React.FC<DisasterSceneProps> = ({ scenarioType, scenarioTitle, onComplete }) => {
  const victims = useMemo(() => SCENARIO_VICTIMS[scenarioType], [scenarioType]);
  const [selectedVictim, setSelectedVictim] = useState<SimVictim | null>(null);
  const [assignments, setAssignments] = useState<Record<string, TriageCategory>>({});
  const [exitConfirmed, setExitConfirmed] = useState(false);
  const [radioConfirmed, setRadioConfirmed] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [vrStatus, setVrStatus] = useState<string>('Checking WebXR…');
  const [usedVr, setUsedVr] = useState(false);
  const startVrRef = useRef<(() => Promise<boolean>) | null>(null);

  useEffect(() => {
    const nav = navigator as Navigator & { xr?: { isSessionSupported: (m: string) => Promise<boolean> } };
    if (nav.xr && typeof nav.xr.isSessionSupported === 'function') {
      nav.xr
        .isSessionSupported('immersive-vr')
        .then((ok) => setVrStatus(ok ? 'VR Headset Ready' : 'Desktop 3D Mode (No Headset)'))
        .catch(() => setVrStatus('Desktop 3D Mode'));
    } else {
      setVrStatus('Desktop 3D Mode (WebXR N/A)');
    }
  }, []);

  useEffect(() => {
    setSelectedVictim(null);
    setAssignments({});
    setExitConfirmed(false);
    setRadioConfirmed(false);
    setElapsed(0);
    setFinished(false);
  }, [scenarioType]);

  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [finished]);

  const triagedCount = Object.keys(assignments).length;
  const allTriaged = triagedCount === victims.length;
  const correctCount = victims.filter((v) => assignments[v.id] === v.expected).length;
  const triageAccuracy = victims.length ? Math.round((correctCount / victims.length) * 100) : 0;

  const objectives = [
    { id: 'triage_all', label: `Triage all victims (${triagedCount}/${victims.length})`, done: allTriaged },
    { id: 'identify_exit', label: 'Locate & confirm Safe Evacuation Exit', done: exitConfirmed },
    { id: 'coordinate_boat', label: 'Activate Rescue Radio Coordination Beacon', done: radioConfirmed },
  ];

  const completedObjectives = objectives.filter((o) => o.done).map((o) => o.id);
  const score = Math.min(
    100,
    Math.round(triageAccuracy * 0.65) + (exitConfirmed ? 20 : 0) + (radioConfirmed ? 15 : 0)
  );

  // Plain-language dynamic "Next Step" coach so any first-time user knows exactly what to do
  const nextPendingVictim = victims.find((v) => !assignments[v.id]);
  const nextStepText = finished
    ? 'Drill finished! Review your score below or try again.'
    : !allTriaged
    ? selectedVictim && !assignments[selectedVictim.id]
      ? `Check ${selectedVictim.id}'s injury on the right, then tap RED / YELLOW / GREEN / BLACK.`
      : `Step 1: Click a glowing person in the 3D scene (or tap ${nextPendingVictim?.id} below) to check their injury.`
    : !exitConfirmed
    ? 'Step 2: Click the green SAFE EXIT gate inside the 3D scene (or tap "Confirm Exit").'
    : !radioConfirmed
    ? 'Step 3: Click the blue RADIO TOWER to alert your team (or tap "Call Team").'
    : 'All steps complete! Tap "Save My Score" to finish.';

  const completedStepsCount = (allTriaged ? 1 : 0) + (exitConfirmed ? 1 : 0) + (radioConfirmed ? 1 : 0);

  const handleAssign = (cat: TriageCategory) => {
    if (!selectedVictim) return;
    setAssignments((prev) => ({ ...prev, [selectedVictim.id]: cat }));
  };

  const handleReset = () => {
    setSelectedVictim(null);
    setAssignments({});
    setExitConfirmed(false);
    setRadioConfirmed(false);
    setElapsed(0);
    setFinished(false);
  };

  const handleEnterVR = async () => {
    if (!startVrRef.current) return;
    try {
      const ok = await startVrRef.current();
      if (ok) {
        setUsedVr(true);
        setVrStatus('WebXR VR Session Active');
      } else {
        setVrStatus('Headset unavailable — using Desktop 3D Mode');
      }
    } catch {
      setVrStatus('VR launch cancelled — Desktop 3D active');
    }
  };

  const handleSubmit = () => {
    setFinished(true);
    onComplete({
      mode: usedVr ? 'webxr_vr' : 'desktop_3d',
      score,
      elapsedSeconds: elapsed,
      triageAccuracy,
      completedObjectives,
      triageResults: victims.map((v) => ({
        victimId: v.id,
        chosen: assignments[v.id] || 'GREEN',
        expected: v.expected,
        correct: assignments[v.id] === v.expected,
      })),
    });
  };

  return (
    <div className="space-y-4">
      {/* Guided NEXT STEP Coach Bar (Crystal clear for first-time users!) */}
      <div className="rounded-2xl border border-[#c7744b] bg-[#fdf1e6] px-4 py-3.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#a64720] text-xs font-bold text-white">
              {completedStepsCount === 3 ? '✓' : completedStepsCount + 1}
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#8c3a19]">
                What to do next ({completedStepsCount}/3 tasks done)
              </p>
              <p className="text-sm font-semibold text-[#2a1c12]">{nextStepText}</p>
            </div>
          </div>

          {/* Easy one-tap shortcuts (great for mobile & anyone struggling to click tiny 3D objects) */}
          <div className="flex flex-wrap items-center gap-1.5">
            {nextPendingVictim && (
              <button
                onClick={() => setSelectedVictim(nextPendingVictim)}
                className="btn-primary py-1.5 px-3 text-xs"
              >
                Inspect {nextPendingVictim.id}
              </button>
            )}
            {allTriaged && !exitConfirmed && (
              <button
                onClick={() => setExitConfirmed(true)}
                className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Confirm Safe Exit ✓
              </button>
            )}
            {allTriaged && exitConfirmed && !radioConfirmed && (
              <button
                onClick={() => setRadioConfirmed(true)}
                className="rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
              >
                Call Rescue Team ✓
              </button>
            )}
            {allTriaged && exitConfirmed && radioConfirmed && !finished && (
              <button onClick={handleSubmit} className="btn-primary py-1.5 px-4 text-xs">
                Save My Score →
              </button>
            )}
          </div>
        </div>

        {/* Quick clickable victim bar */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#e7d2be] pt-2.5">
          <span className="mr-1 text-[11px] font-semibold text-[#6b4f3a]">People in scene:</span>
          {victims.map((v) => {
            const done = !!assignments[v.id];
            const isSel = selectedVictim?.id === v.id;
            return (
              <button
                key={v.id}
                onClick={() => setSelectedVictim(v)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                  done
                    ? TRIAGE_META[assignments[v.id]].badge
                    : isSel
                    ? 'border-[#a64720] bg-[#a64720] text-white'
                    : 'border-[#d6c5ae] bg-[#fffdf9] text-[#3d281a] hover:border-[#a64720]'
                }`}
              >
                {v.id} {done ? `· ${assignments[v.id]} ✓` : '· Tap'}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Simulation HUD */}
      <div className="glass-card flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-lg bg-[#f3e4d4] px-2.5 py-1 text-xs font-bold text-[#7c2d12] border border-[#d6b99c]">
            {scenarioTitle}
          </span>
          <span className="text-xs font-mono font-semibold text-[#2a1c12]">⏱ {formatDuration(elapsed)}</span>
          <span className="text-xs font-bold text-emerald-700">Score: {score}/100</span>
          <span className="hidden text-xs text-[#6b5341] md:inline">
            Mouse drag: look · Scroll: zoom · <kbd className="rounded border border-[#d6c5ae] bg-[#f4ece0] px-1.5 py-0.5 text-[10px]">WASD</kbd> walk
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleEnterVR} className="btn-secondary py-1.5 px-3 text-xs">
            <Glasses className="h-3.5 w-3.5" />
            {vrStatus}
          </button>
          <button onClick={handleReset} className="btn-secondary py-1.5 px-3 text-xs">
            <RotateCcw className="h-3.5 w-3.5" />
            Start Over
          </button>
        </div>
      </div>

      {/* Main 3D Viewport + Side HUD */}
      <div className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <div className="relative h-[500px] overflow-hidden rounded-3xl border border-cyan-400/25 bg-navy-950 shadow-2xl sm:h-[580px]">
          <Canvas shadows camera={{ position: [0, 11.5, 19], fov: 48 }} dpr={[1, 2]}>
            <XRSessionBridge registerToggle={(fn) => { startVrRef.current = fn; }} />
            <WalkController enabled={!selectedVictim && !finished} />
            <OrbitControls enableDamping dampingFactor={0.07} maxPolarAngle={Math.PI / 2.08} minDistance={4} maxDistance={32} />
            <SceneEnvironment
              scenarioType={scenarioType}
              victims={victims}
              assignments={assignments}
              selectedId={selectedVictim?.id ?? null}
              exitConfirmed={exitConfirmed}
              radioConfirmed={radioConfirmed}
              onSelectVictim={setSelectedVictim}
              onConfirmExit={() => setExitConfirmed(true)}
              onConfirmRadio={() => setRadioConfirmed(true)}
            />
          </Canvas>

          {/* Bottom-left quick legend */}
          <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap gap-2 rounded-xl border border-white/15 bg-black/75 px-3 py-2 text-[11px] font-medium text-white backdrop-blur-md">
            <span className="flex items-center gap-1" style={{ color: '#f8fafc' }}><Compass className="h-3 w-3 text-amber-300" /> Tap markers to inspect</span>
            <span className="flex items-center gap-1" style={{ color: '#a7f3d0' }}><Flag className="h-3 w-3 text-emerald-400" /> Green = Safe Exit</span>
            <span className="flex items-center gap-1" style={{ color: '#bae6fd' }}><Radio className="h-3 w-3 text-sky-400" /> Blue = Radio Team</span>
          </div>

          {/* Completion Report Overlay */}
          {finished && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-navy-950/85 p-6 backdrop-blur-md">
              <div className="glass-panel max-w-md w-full p-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h3 className="mt-3 font-display text-2xl font-bold text-white">Training Report Saved</h3>
                <p className="mt-1 text-xs text-slate-300">{scenarioTitle} · {usedVr ? 'WebXR VR' : 'Desktop 3D'}</p>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-cyan-400/25 bg-navy-950/70 p-3">
                    <div className="text-xl font-bold text-cyan-300">{score}</div>
                    <div className="text-[10px] uppercase text-slate-400">Score</div>
                  </div>
                  <div className="rounded-xl border border-emerald-400/25 bg-navy-950/70 p-3">
                    <div className="text-xl font-bold text-emerald-300">{triageAccuracy}%</div>
                    <div className="text-[10px] uppercase text-slate-400">Accuracy</div>
                  </div>
                  <div className="rounded-xl border border-blue-400/25 bg-navy-950/70 p-3">
                    <div className="text-xl font-bold text-white">{formatDuration(elapsed)}</div>
                    <div className="text-[10px] uppercase text-slate-400">Time</div>
                  </div>
                </div>
                <p className="mt-4 text-[11px] text-amber-200/90">
                  Training simulation feedback only. Real-world triage remains the responsibility of trained personnel.
                </p>
                <button onClick={handleReset} className="btn-primary mt-5 w-full">
                  Run Scenario Again
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Objective & Victim Inspection Panel */}
        <div className="flex flex-col gap-4">
          {/* Task Checklist */}
          <div className="glass-card p-4">
            <h4 className="flex items-center gap-2 text-sm font-bold text-white">
              <ShieldCheck className="h-4 w-4 text-cyan-300" />
              Mission Checklist
            </h4>
            <ul className="mt-3 space-y-2.5">
              {objectives.map((obj) => (
                <li
                  key={obj.id}
                  className={`flex items-start gap-2.5 rounded-xl border px-3 py-2 text-xs ${
                    obj.done
                      ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-100'
                      : 'border-blue-400/20 bg-navy-950/50 text-slate-300'
                  }`}
                >
                  <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${obj.done ? 'text-emerald-400' : 'text-slate-500'}`} />
                  <span>{obj.label}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={handleSubmit}
              disabled={!allTriaged && !exitConfirmed && !radioConfirmed}
              className="btn-primary mt-4 w-full text-xs"
            >
              Finish & Save Performance Report
            </button>
          </div>

          {/* Selected Victim Triage Inspector */}
          <div className="glass-card flex-1 p-4">
            {selectedVictim ? (
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                      {selectedVictim.id} · Age {selectedVictim.age}
                    </span>
                    <h4 className="text-sm font-bold text-white">{selectedVictim.label}</h4>
                  </div>
                  <button
                    onClick={() => setSelectedVictim(null)}
                    className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs text-slate-200">{selectedVictim.injury}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                  <div className="rounded-lg bg-navy-950/70 p-2 border border-blue-400/15">
                    <div className="text-slate-400">Respirations</div>
                    <div className="font-semibold text-white">{selectedVictim.respirations}/min</div>
                  </div>
                  <div className="rounded-lg bg-navy-950/70 p-2 border border-blue-400/15">
                    <div className="text-slate-400">Ambulatory</div>
                    <div className="font-semibold text-white">{selectedVictim.canWalk ? 'Yes (Walks)' : 'No'}</div>
                  </div>
                  <div className="col-span-2 rounded-lg bg-navy-950/70 p-2 border border-blue-400/15">
                    <div className="text-slate-400">Perfusion</div>
                    <div className="font-semibold text-white">{selectedVictim.pulseOrRefill}</div>
                  </div>
                  <div className="col-span-2 rounded-lg bg-navy-950/70 p-2 border border-blue-400/15">
                    <div className="text-slate-400">Mental Status</div>
                    <div className="font-semibold text-white">{selectedVictim.mentalStatus}</div>
                  </div>
                </div>

                <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                  Assign Triage Tag (Personnel Decision)
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {(['RED', 'YELLOW', 'GREEN', 'BLACK'] as TriageCategory[]).map((cat) => {
                    const active = assignments[selectedVictim.id] === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => handleAssign(cat)}
                        className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          active
                            ? `${TRIAGE_META[cat].badge} ring-2 ring-white/50`
                            : 'border-white/15 bg-navy-950/70 text-slate-200 hover:bg-white/10'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {assignments[selectedVictim.id] && (
                  <div
                    className={`mt-3 rounded-xl border p-2.5 text-[11px] ${
                      assignments[selectedVictim.id] === selectedVictim.expected
                        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
                        : 'border-amber-400/40 bg-amber-500/15 text-amber-100'
                    }`}
                  >
                    <p className="font-bold">
                      {assignments[selectedVictim.id] === selectedVictim.expected
                        ? `✓ Matches training reference (${selectedVictim.expected})`
                        : `Training note: Protocol reference suggests ${selectedVictim.expected}`}
                    </p>
                    <p className="mt-1 opacity-90">{selectedVictim.rationale}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center py-6 text-center text-slate-300">
                <UserCheck className="h-9 w-9 text-cyan-300/70" />
                <p className="mt-2 text-sm font-semibold text-white">Select a Victim in 3D</p>
                <p className="mt-1 text-xs text-slate-400">
                  Click any victim beacon inside the 3D scene to inspect vitals and assign a triage category.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {victims.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVictim(v)}
                      className={`rounded-lg border px-2 py-1 text-[10px] font-bold ${
                        assignments[v.id] ? TRIAGE_META[assignments[v.id]].badge : 'border-blue-400/30 bg-navy-950/70 text-cyan-200'
                      }`}
                    >
                      {v.id}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Plain-language Color Tag Cheat Sheet */}
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-xs">
        <div className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-red-900">
          <strong>RED — Immediate:</strong> Heavy bleeding, hard to breathe, or very confused. Help NOW.
        </div>
        <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-amber-900">
          <strong>YELLOW — Can Wait:</strong> Serious injury (like a broken bone), but breathing normally.
        </div>
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-emerald-900">
          <strong>GREEN — Minor:</strong> Small cuts or sprains. Person can walk on their own.
        </div>
        <div className="rounded-xl border border-zinc-300 bg-zinc-100 px-3.5 py-2.5 text-zinc-900">
          <strong>BLACK — No Breathing:</strong> Not breathing even after checking airway.
        </div>
      </div>
    </div>
  );
};
