import { ContactShadows, Environment, Float, Sparkles } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { createBambooTextures } from './bambooTexture';

/**
 * Authentic Indian Bansuri hole positions along a 4.6-unit culm:
 * - Embouchure (blowing) hole near crown
 * - 6 classical finger holes with natural spacing
 * - 1 tuning/vent hole near the open foot end
 */
const EMB_POSITION = -1.62;
const FINGER_HOLES = [-0.52, -0.18, 0.18, 0.62, 0.96, 1.32] as const;
const VENT_HOLE = 1.88;

const NODE_POSITIONS = [-0.95, 1.56] as const;

const SILK_BINDINGS = [
  { x: -2.08, width: 0.13, color: '#c5a46d' },
  { x: -1.32, width: 0.08, color: '#14251d' },
  { x: -0.95, width: 0.075, color: '#c5a46d' },
  { x: 0.4, width: 0.065, color: '#14251d' },
  { x: 1.56, width: 0.075, color: '#c5a46d' },
  { x: 2.12, width: 0.11, color: '#c5a46d' },
] as const;

const CULM_LENGTH = 4.6;
const OUTER_RADIUS = 0.132;
const INNER_RADIUS = 0.104;

/**
 * Detailed procedural 3D Indian Bamboo Bansuri with:
 * - Procedural Assam bamboo fiber & bump textures
 * - Hollow bore geometry, corked crown, and open chamfered foot
 * - Sculpted internode bamboo ridges
 * - Accurately spaced embouchure, 6 playing holes, and tuning vent
 * - Multi-coil silk thread bindings in Antique Gold & Deep Forest Green
 * - Slow rotation + smooth mouse-tracking parallax
 */
export function HeroBansuriModel() {
  const rootRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const textures = useMemo(() => createBambooTextures(), []);

  useEffect(() => {
    return () => {
      textures.map.dispose();
      textures.bumpMap.dispose();
      textures.roughnessMap.dispose();
    };
  }, [textures]);

  useFrame((state, delta) => {
    const group = rootRef.current;
    if (!group) return;

    // Slow, dignified continuous rotation + scroll-based 3D tilt + mouse parallax
    const t = state.clock.elapsedTime;
    const scrollProgress =
      typeof window !== 'undefined'
        ? Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1)
        : 0;
    const targetRotX = 0.22 + pointer.y * 0.14 + scrollProgress * 0.18;
    const targetRotY =
      -0.32 + Math.sin(t * 0.32) * 0.22 + pointer.x * 0.24 + scrollProgress * 0.35;
    const targetRotZ = -0.24 + pointer.y * 0.05 - scrollProgress * 0.08;

    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, 0.05);
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, 0.05);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetRotZ, 0.05);

    // Subtle axial roll so the user sees the grain & bindings catch the light
    group.children[0].rotation.x += delta * 0.22;
  });

  return (
    <>
      <Float
        speed={1.35}
        rotationIntensity={0.08}
        floatIntensity={0.28}
        floatingRange={[-0.08, 0.08]}
      >
        <group ref={rootRef} position={[0, 0.08, 0]} scale={1.06}>
          <group>
            {/* Outer Seasoned Assam Bamboo Culm */}
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
              <cylinderGeometry
                args={[OUTER_RADIUS * 0.96, OUTER_RADIUS, CULM_LENGTH, 64, 1, true]}
              />
              <meshStandardMaterial
                map={textures.map}
                bumpMap={textures.bumpMap}
                bumpScale={0.008}
                roughnessMap={textures.roughnessMap}
                roughness={0.42}
                metalness={0.06}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Dark Seasoned Inner Bore Wall */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry
                args={[INNER_RADIUS * 0.96, INNER_RADIUS, CULM_LENGTH - 0.02, 48, 1, true]}
              />
              <meshStandardMaterial
                color="#1c1610"
                roughness={0.85}
                side={THREE.BackSide}
              />
            </mesh>

            {/* Open Foot End Wall Ring (shows real bamboo wall thickness) */}
            <mesh
              position={[CULM_LENGTH / 2, 0, 0]}
              rotation={[0, Math.PI / 2, 0]}
            >
              <ringGeometry args={[INNER_RADIUS, OUTER_RADIUS * 0.96, 48]} />
              <meshStandardMaterial
                color="#c7a56e"
                roughness={0.5}
                side={THREE.DoubleSide}
              />
            </mesh>

            {/* Crown End Cork & Turned Ebony/Forest Cap */}
            <mesh
              position={[-CULM_LENGTH / 2 - 0.02, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              castShadow
            >
              <cylinderGeometry args={[OUTER_RADIUS * 1.01, OUTER_RADIUS * 1.01, 0.09, 48]} />
              <meshStandardMaterial
                color="#14251d"
                roughness={0.35}
                metalness={0.22}
              />
            </mesh>
            <mesh
              position={[-CULM_LENGTH / 2 - 0.07, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[OUTER_RADIUS * 0.72, OUTER_RADIUS * 0.96, 0.04, 48]} />
              <meshStandardMaterial
                color="#c5a46d"
                roughness={0.24}
                metalness={0.78}
              />
            </mesh>

            {/* Natural Bamboo Internode Ridges */}
            {NODE_POSITIONS.map((xPos) => (
              <group key={xPos} position={[xPos, 0, 0]}>
                <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
                  <torusGeometry args={[OUTER_RADIUS * 0.99, 0.011, 16, 48]} />
                  <meshStandardMaterial
                    color="#9e7a47"
                    roughness={0.52}
                    metalness={0.05}
                  />
                </mesh>
              </group>
            ))}

            {/* Silk Thread Bindings (multi-coil bands) */}
            {SILK_BINDINGS.map((band) => {
              const coils = 5;
              const step = band.width / coils;
              return (
                <group key={band.x} position={[band.x, 0, 0]}>
                  {Array.from({ length: coils }).map((_, idx) => {
                    const offset = (idx - (coils - 1) / 2) * step;
                    return (
                      <mesh
                        key={idx}
                        position={[offset, 0, 0]}
                        rotation={[0, Math.PI / 2, 0]}
                        castShadow
                      >
                        <torusGeometry args={[OUTER_RADIUS * 0.995, 0.0085, 12, 48]} />
                        <meshStandardMaterial
                          color={band.color}
                          roughness={0.32}
                          metalness={band.color === '#c5a46d' ? 0.58 : 0.15}
                        />
                      </mesh>
                    );
                  })}
                </group>
              );
            })}

            {/* Embouchure (Blowing) Hole with dark bore & beveled rim */}
            <group position={[EMB_POSITION, OUTER_RADIUS * 0.94, 0]}>
              <mesh>
                <cylinderGeometry args={[0.052, 0.046, 0.04, 32]} />
                <meshStandardMaterial color="#0d0b09" roughness={0.95} />
              </mesh>
              <mesh position={[0, 0.012, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.05, 0.006, 12, 32]} />
                <meshStandardMaterial color="#8c6434" roughness={0.48} />
              </mesh>
            </group>

            {/* Six Classical Playing Finger Holes */}
            {FINGER_HOLES.map((xPos, index) => {
              const radius = index === 2 || index === 5 ? 0.041 : 0.037;
              return (
                <group key={xPos} position={[xPos, OUTER_RADIUS * 0.93, 0]}>
                  <mesh>
                    <cylinderGeometry args={[radius, radius * 0.88, 0.04, 28]} />
                    <meshStandardMaterial color="#0d0b09" roughness={0.95} />
                  </mesh>
                  <mesh position={[0, 0.012, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[radius, 0.005, 10, 28]} />
                    <meshStandardMaterial color="#7e592d" roughness={0.5} />
                  </mesh>
                </group>
              );
            })}

            {/* Tuning / Vent Hole near foot */}
            <group position={[VENT_HOLE, OUTER_RADIUS * 0.92, 0]}>
              <mesh>
                <cylinderGeometry args={[0.034, 0.03, 0.04, 24]} />
                <meshStandardMaterial color="#0d0b09" roughness={0.95} />
              </mesh>
            </group>
          </group>
        </group>
      </Float>

      {/* Subtle Floating Golden Dust & Bamboo Motes */}
      <Sparkles
        count={65}
        scale={[6.5, 3.6, 3.5]}
        size={1.9}
        speed={0.28}
        opacity={0.55}
        color="#d8bc8e"
      />
      <Sparkles
        count={30}
        scale={[5.5, 3.2, 3]}
        size={2.6}
        speed={0.18}
        opacity={0.4}
        color="#c5a46d"
      />

      {/* Realistic Grounded Soft Shadow */}
      <ContactShadows
        position={[0, -1.35, 0]}
        opacity={0.52}
        scale={7.5}
        blur={2.4}
        far={3.5}
        color="#080c0a"
      />

      {/* Cinematic Studio Lighting Rig */}
      <ambientLight intensity={0.35} color="#f4efe5" />
      <spotLight
        position={[4.5, 6, 4.5]}
        angle={0.34}
        penumbra={0.85}
        intensity={2.8}
        color="#f4e2be"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight
        position={[-5, 2.5, -3.5]}
        angle={0.45}
        penumbra={1}
        intensity={1.7}
        color="#c5a46d"
      />
      <pointLight position={[0, -2.5, 3]} intensity={0.65} color="#14251d" />
      <Environment preset="studio" environmentIntensity={0.45} />
    </>
  );
}
