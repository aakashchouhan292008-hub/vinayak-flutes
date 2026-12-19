import { ContactShadows, Environment, Float, Html, Sparkles } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { BambooType } from '../../types/flute';
import { createBambooTextures } from './bambooTexture';

export type HotspotId = 'blowing' | 'finger' | 'node' | 'surface' | null;

export interface CameraPreset {
  id: 'full' | 'embouchure' | 'holes';
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'full',
    label: 'Full Profile',
    position: [0, 0.45, 5.2],
    target: [0, 0, 0],
  },
  {
    id: 'embouchure',
    label: 'Blowing Hole',
    position: [-1.55, 0.9, 2.95],
    target: [-1.4, 0.05, 0],
  },
  {
    id: 'holes',
    label: 'Finger Holes',
    position: [0.55, 1.05, 3.1],
    target: [0.35, 0.05, 0],
  },
];

const CULM_LENGTH = 4.6;
const BASE_RADIUS = 0.132;
const INNER_RADIUS = 0.103;
const EMB_X = -1.62;
const FINGER_HOLES = [-0.52, -0.18, 0.18, 0.62, 0.96, 1.32] as const;
const VENT_X = 1.88;
const NODE_POSITIONS = [-0.95, 1.56] as const;

const SILK_BINDINGS = [
  { x: -2.08, width: 0.13, primary: true },
  { x: -1.32, width: 0.08, primary: false },
  { x: -0.95, width: 0.075, primary: true },
  { x: 0.4, width: 0.065, primary: false },
  { x: 1.56, width: 0.075, primary: true },
  { x: 2.12, width: 0.11, primary: true },
] as const;

const HOTSPOT_INFO: Record<Exclude<HotspotId, null>, { title: string; detail: string }> = {
  blowing: {
    title: 'Blowing Hole (Embouchure)',
    detail: 'Hand-beveled acoustic edge for effortless breath control',
  },
  finger: {
    title: 'Finger Holes',
    detail: 'Precision-spaced tone holes for pure intonation',
  },
  node: {
    title: 'Bamboo Node',
    detail: 'Natural internode ridge providing structural strength',
  },
  surface: {
    title: 'Seasoned Bamboo Surface',
    detail: 'Organic vascular grain finished with natural oils',
  },
};

const BAMBOO_TINTS: Record<BambooType, { color: string; roughness: number; accent: string }> = {
  'Assam Bamboo': { color: '#dfc498', roughness: 0.42, accent: '#14251d' },
  'Fry Bamboo': { color: '#c88d4b', roughness: 0.34, accent: '#2b190d' },
  'Natural Bamboo': { color: '#e8d7b4', roughness: 0.5, accent: '#3d4f3f' },
};

/**
 * Builds an organic bamboo culm geometry with subtle natural taper,
 * slight organic cross-section variation, and gentle internode swelling.
 */
function createOrganicCulmGeometry(): THREE.CylinderGeometry {
  const geo = new THREE.CylinderGeometry(
    BASE_RADIUS * 0.96,
    BASE_RADIUS,
    CULM_LENGTH,
    64,
    48,
    true,
  );
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const angle = Math.atan2(z, x);

    // Subtle organic asymmetry and longitudinal waviness
    const organicWave =
      1 +
      0.012 * Math.sin(y * 2.4 + angle * 2) +
      0.006 * Math.cos(y * 5.2);

    // Slight swelling near the two natural bamboo nodes
    let nodeSwell = 1;
    for (const nodeX of NODE_POSITIONS) {
      const dist = Math.abs(y - nodeX);
      if (dist < 0.14) {
        nodeSwell += 0.045 * Math.cos((dist / 0.14) * (Math.PI / 2));
      }
    }

    const scale = organicWave * nodeSwell;
    pos.setX(i, x * scale);
    pos.setZ(i, z * scale);
  }
  geo.computeVertexNormals();
  return geo;
}

interface BansuriViewerModelProps {
  bambooType: BambooType;
  activePreset: CameraPreset;
  resetSignal: number;
  reducedMotion: boolean;
  onHotspotChange: (hotspot: HotspotId) => void;
}

/**
 * Detailed interactive 3D Bansuri with organic culm geometry,
 * hoverable hotspots (blowing hole, finger holes, bamboo nodes, surface),
 * and smooth camera preset transitions.
 */
export function BansuriViewerModel({
  bambooType,
  activePreset,
  resetSignal,
  reducedMotion,
  onHotspotChange,
}: BansuriViewerModelProps) {
  const [hovered, setHovered] = useState<HotspotId>(null);
  const fluteGroupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const textures = useMemo(() => createBambooTextures(), []);
  const culmGeometry = useMemo(() => createOrganicCulmGeometry(), []);

  useEffect(() => {
    return () => {
      textures.map.dispose();
      textures.bumpMap.dispose();
      textures.roughnessMap.dispose();
      culmGeometry.dispose();
    };
  }, [textures, culmGeometry]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    onHotspotChange(hovered);
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, onHotspotChange]);

  // Smooth camera transition when preset or reset changes
  const targetCamPos = useRef(new THREE.Vector3(...activePreset.position));
  const animatingCam = useRef(false);

  useEffect(() => {
    targetCamPos.current.set(...activePreset.position);
    animatingCam.current = true;
    const timer = window.setTimeout(() => {
      animatingCam.current = false;
    }, 950);
    return () => window.clearTimeout(timer);
  }, [activePreset, resetSignal]);

  useFrame((_, delta) => {
    if (animatingCam.current) {
      camera.position.lerp(targetCamPos.current, 0.08);
      if (camera.position.distanceTo(targetCamPos.current) < 0.02) {
        animatingCam.current = false;
      }
    }

    if (fluteGroupRef.current && !reducedMotion && !hovered) {
      fluteGroupRef.current.rotation.x += delta * 0.08;
    }
  });

  const finish = BAMBOO_TINTS[bambooType];

  const handleOver = (id: Exclude<HotspotId, null>) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setHovered(id);
  };

  const handleOut = () => {
    setHovered(null);
  };

  return (
    <>
      <Float
        speed={reducedMotion ? 0 : 1.1}
        rotationIntensity={reducedMotion ? 0 : 0.06}
        floatIntensity={reducedMotion ? 0 : 0.18}
      >
        <group rotation={[0.18, -0.22, -0.18]}>
          <group ref={fluteGroupRef}>
            {/* Organic Sculpted Bamboo Culm */}
            <mesh
              geometry={culmGeometry}
              rotation={[0, 0, Math.PI / 2]}
              castShadow
              receiveShadow
              onPointerOver={handleOver('surface')}
              onPointerOut={handleOut}
            >
              <meshStandardMaterial
                map={textures.map}
                bumpMap={textures.bumpMap}
                bumpScale={0.01}
                roughnessMap={textures.roughnessMap}
                color={finish.color}
                roughness={finish.roughness}
                metalness={0.05}
                emissive={hovered === 'surface' ? '#c5a46d' : '#000000'}
                emissiveIntensity={hovered === 'surface' ? 0.08 : 0}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Dark Seasoned Inner Bore */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry
                args={[INNER_RADIUS * 0.96, INNER_RADIUS, CULM_LENGTH - 0.02, 48, 1, true]}
              />
              <meshStandardMaterial
                color="#18120c"
                roughness={0.88}
                side={THREE.BackSide}
              />
            </mesh>

            {/* Open Foot End Wall */}
            <mesh position={[CULM_LENGTH / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <ringGeometry args={[INNER_RADIUS, BASE_RADIUS * 0.96, 48]} />
              <meshStandardMaterial color={finish.color} roughness={0.5} side={THREE.DoubleSide} />
            </mesh>

            {/* Corked Crown & Gold Ferrule */}
            <mesh
              position={[-CULM_LENGTH / 2 - 0.02, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              castShadow
            >
              <cylinderGeometry args={[BASE_RADIUS * 1.01, BASE_RADIUS * 1.01, 0.09, 48]} />
              <meshStandardMaterial color={finish.accent} roughness={0.35} metalness={0.2} />
            </mesh>
            <mesh
              position={[-CULM_LENGTH / 2 - 0.07, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[BASE_RADIUS * 0.72, BASE_RADIUS * 0.96, 0.04, 48]} />
              <meshStandardMaterial color="#c5a46d" roughness={0.25} metalness={0.78} />
            </mesh>

            {/* Interactive Bamboo Nodes */}
            {NODE_POSITIONS.map((xPos) => (
              <mesh
                key={xPos}
                position={[xPos, 0, 0]}
                rotation={[0, Math.PI / 2, 0]}
                castShadow
                onPointerOver={handleOver('node')}
                onPointerOut={handleOut}
              >
                <torusGeometry args={[BASE_RADIUS * 1.02, 0.013, 16, 48]} />
                <meshStandardMaterial
                  color="#9b7542"
                  roughness={0.48}
                  emissive={hovered === 'node' ? '#c5a46d' : '#000000'}
                  emissiveIntensity={hovered === 'node' ? 0.55 : 0}
                />
              </mesh>
            ))}

            {/* Multi-Coil Silk Bindings */}
            {SILK_BINDINGS.map((band) => {
              const coils = 5;
              const step = band.width / coils;
              return (
                <group key={band.x} position={[band.x, 0, 0]}>
                  {Array.from({ length: coils }).map((_, idx) => (
                    <mesh
                      key={idx}
                      position={[(idx - (coils - 1) / 2) * step, 0, 0]}
                      rotation={[0, Math.PI / 2, 0]}
                      castShadow
                    >
                      <torusGeometry args={[BASE_RADIUS * 1.01, 0.0085, 12, 48]} />
                      <meshStandardMaterial
                        color={band.primary ? '#c5a46d' : finish.accent}
                        roughness={0.32}
                        metalness={band.primary ? 0.6 : 0.16}
                      />
                    </mesh>
                  ))}
                </group>
              );
            })}

            {/* Interactive Blowing Hole (Embouchure) */}
            <group
              position={[EMB_X, BASE_RADIUS * 0.94, 0]}
              onPointerOver={handleOver('blowing')}
              onPointerOut={handleOut}
            >
              <mesh>
                <cylinderGeometry args={[0.054, 0.048, 0.045, 32]} />
                <meshStandardMaterial color="#0b0907" roughness={0.95} />
              </mesh>
              <mesh position={[0, 0.012, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.052, 0.007, 12, 32]} />
                <meshStandardMaterial
                  color="#8c6434"
                  roughness={0.42}
                  emissive={hovered === 'blowing' ? '#c5a46d' : '#000000'}
                  emissiveIntensity={hovered === 'blowing' ? 0.85 : 0}
                />
              </mesh>
              {hovered === 'blowing' && (
                <Html position={[0, 0.28, 0]} center distanceFactor={6}>
                  <div className="pointer-events-none w-52 rounded-xl border border-gold/45 bg-charcoal/90 px-3 py-2 text-center shadow-xl backdrop-blur-md">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                      {HOTSPOT_INFO.blowing.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-ivory-muted">
                      {HOTSPOT_INFO.blowing.detail}
                    </p>
                  </div>
                </Html>
              )}
            </group>

            {/* Interactive Finger Holes */}
            {FINGER_HOLES.map((xPos, idx) => {
              const radius = idx === 2 || idx === 5 ? 0.041 : 0.037;
              return (
                <group
                  key={xPos}
                  position={[xPos, BASE_RADIUS * 0.93, 0]}
                  onPointerOver={handleOver('finger')}
                  onPointerOut={handleOut}
                >
                  <mesh>
                    <cylinderGeometry args={[radius, radius * 0.88, 0.045, 28]} />
                    <meshStandardMaterial color="#0b0907" roughness={0.95} />
                  </mesh>
                  <mesh position={[0, 0.012, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[radius, 0.006, 10, 28]} />
                    <meshStandardMaterial
                      color="#7e592d"
                      roughness={0.45}
                      emissive={hovered === 'finger' ? '#c5a46d' : '#000000'}
                      emissiveIntensity={hovered === 'finger' ? 0.8 : 0}
                    />
                  </mesh>
                </group>
              );
            })}

            {hovered === 'finger' && (
              <Html position={[0.35, 0.42, 0]} center distanceFactor={6}>
                <div className="pointer-events-none w-52 rounded-xl border border-gold/45 bg-charcoal/90 px-3 py-2 text-center shadow-xl backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                    {HOTSPOT_INFO.finger.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ivory-muted">
                    {HOTSPOT_INFO.finger.detail}
                  </p>
                </div>
              </Html>
            )}

            {hovered === 'node' && (
              <Html position={[-0.95, 0.42, 0]} center distanceFactor={6}>
                <div className="pointer-events-none w-52 rounded-xl border border-gold/45 bg-charcoal/90 px-3 py-2 text-center shadow-xl backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                    {HOTSPOT_INFO.node.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ivory-muted">
                    {HOTSPOT_INFO.node.detail}
                  </p>
                </div>
              </Html>
            )}

            {/* Foot Tuning Vent */}
            <mesh position={[VENT_X, BASE_RADIUS * 0.92, 0]}>
              <cylinderGeometry args={[0.034, 0.03, 0.04, 24]} />
              <meshStandardMaterial color="#0b0907" roughness={0.95} />
            </mesh>
          </group>
        </group>
      </Float>

      {/* Sparing Golden Dust Particles */}
      {!reducedMotion && (
        <Sparkles
          count={40}
          scale={[6, 3.2, 3]}
          size={1.6}
          speed={0.2}
          opacity={0.45}
          color="#d8bc8e"
        />
      )}

      {/* Grounded Studio Shadow */}
      <ContactShadows
        position={[0, -1.25, 0]}
        opacity={0.55}
        scale={7.5}
        blur={2.5}
        far={3.5}
        color="#050806"
      />

      {/* Dark Forest-Green Studio Lighting */}
      <ambientLight intensity={0.4} color="#f4efe5" />
      <spotLight
        position={[4.5, 6, 4.5]}
        angle={0.35}
        penumbra={0.85}
        intensity={2.6}
        color="#f4e2be"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight
        position={[-5, 2.5, -3.5]}
        angle={0.45}
        penumbra={1}
        intensity={1.6}
        color="#c5a46d"
      />
      <pointLight position={[0, -2, 3]} intensity={0.6} color="#14251d" />
      <Environment preset="studio" environmentIntensity={0.45} />
    </>
  );
}
