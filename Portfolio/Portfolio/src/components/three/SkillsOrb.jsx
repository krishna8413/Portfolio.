import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// ─── Main torus knot ─────────────────────────────────────────────────────────
function TorusKnot() {
  const mesh = useRef()
  const wire = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    mesh.current.rotation.x = t * 0.22
    mesh.current.rotation.y = t * 0.35
    wire.current.rotation.x = t * 0.22
    wire.current.rotation.y = t * 0.35
  })

  return (
    <Float speed={1.4} floatIntensity={0.5}>
      {/* Solid glassy core */}
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1, 0.35, 128, 16, 2, 3]} />
        <meshStandardMaterial
          color="#6c63ff"
          emissive="#6c63ff"
          emissiveIntensity={0.25}
          metalness={0.7}
          roughness={0.15}
          transparent
          opacity={0.82}
        />
      </mesh>
      {/* Wireframe overlay */}
      <mesh ref={wire}>
        <torusKnotGeometry args={[1.02, 0.36, 64, 8, 2, 3]} />
        <meshStandardMaterial
          color="#a29bfe"
          emissive="#a29bfe"
          emissiveIntensity={0.8}
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>
    </Float>
  )
}

// ─── Orbiting glow rings ──────────────────────────────────────────────────────
function GlowRing({ radius, tilt, speed, color }) {
  const mesh = useRef()

  useFrame(({ clock }) => {
    mesh.current.rotation.z = clock.getElapsedTime() * speed
  })

  return (
    <mesh rotation={[tilt, 0, 0]}>
      <mesh ref={mesh}>
        <torusGeometry args={[radius, 0.015, 4, 80]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.2}
          transparent
          opacity={0.6}
        />
      </mesh>
    </mesh>
  )
}

// ─── Particle burst ──────────────────────────────────────────────────────────
function Particles() {
  const ref = useRef()
  const { positions } = useMemo(() => {
    const count = 120
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.2 + Math.random() * 1.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
    }
    return { positions: pos }
  }, [])

  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.getElapsedTime() * 0.08
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.055} color="#a29bfe" transparent opacity={0.7} sizeAttenuation />
    </points>
  )
}

// ─── Public export ────────────────────────────────────────────────────────────
export default function SkillsOrb() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 45 }}
      style={{ width: '100%', height: '100%' }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[4, 4, 4]}   intensity={2.5} color="#6c63ff" />
      <pointLight position={[-3, -3, 3]} intensity={1.5} color="#48cae4" />
      <pointLight position={[0, -4, -2]} intensity={1.0} color="#a29bfe" />

      <TorusKnot />

      <GlowRing radius={2.2} tilt={0}          speed={0.4}  color="#6c63ff" />
      <GlowRing radius={2.5} tilt={Math.PI/3}  speed={-0.3} color="#a29bfe" />
      <GlowRing radius={2.8} tilt={Math.PI/1.5} speed={0.5} color="#48cae4" />

      <Particles />
    </Canvas>
  )
}
