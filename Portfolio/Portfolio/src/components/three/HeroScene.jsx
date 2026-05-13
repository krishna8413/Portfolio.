import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars, Float, Trail } from '@react-three/drei'
import * as THREE from 'three'

// ─── Core icosahedron with two layers: wireframe shell + translucent fill ───
function CoreSphere() {
  const outerRef = useRef()
  const innerRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    outerRef.current.rotation.x = t * 0.18
    outerRef.current.rotation.y = t * 0.28
    innerRef.current.rotation.x = -t * 0.12
    innerRef.current.rotation.y = -t * 0.22
  })

  return (
    <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.6}>
      {/* Wireframe shell */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshStandardMaterial
          color="#6c63ff"
          wireframe
          emissive="#6c63ff"
          emissiveIntensity={0.6}
        />
      </mesh>
      {/* Glassy inner surface */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshStandardMaterial
          color="#a29bfe"
          transparent
          opacity={0.12}
          side={THREE.DoubleSide}
          emissive="#a29bfe"
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  )
}

// ─── Small orbiting shapes ────────────────────────────────────────────────────
function OrbitingShape({ startAngle, orbitRadius, speed, verticalAmplitude, color, shape }) {
  const mesh = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + startAngle
    mesh.current.position.x = Math.cos(t) * orbitRadius
    mesh.current.position.y = Math.sin(t * 0.65) * verticalAmplitude
    mesh.current.position.z = Math.sin(t) * orbitRadius
    mesh.current.rotation.x += 0.012
    mesh.current.rotation.y += 0.018
  })

  return (
    <mesh ref={mesh}>
      {shape === 'torus'      && <torusGeometry args={[0.28, 0.09, 8, 20]} />}
      {shape === 'octa'       && <octahedronGeometry args={[0.28]} />}
      {shape === 'tetra'      && <tetrahedronGeometry args={[0.3]} />}
      {shape === 'box'        && <boxGeometry args={[0.3, 0.3, 0.3]} />}
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        roughness={0.3}
        metalness={0.6}
      />
    </mesh>
  )
}

// ─── Floating particle cloud around the core ──────────────────────────────────
function ParticleCloud() {
  const points = useRef()

  const { positions, colors } = useMemo(() => {
    const count = 180
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#6c63ff'),
      new THREE.Color('#a29bfe'),
      new THREE.Color('#48cae4'),
    ]
    for (let i = 0; i < count; i++) {
      const r = 2.5 + Math.random() * 2.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
      const c = palette[Math.floor(Math.random() * palette.length)]
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [])

  useFrame(({ clock }) => {
    points.current.rotation.y = clock.getElapsedTime() * 0.06
    points.current.rotation.x = clock.getElapsedTime() * 0.03
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
      />
    </points>
  )
}

// ─── Mouse-reactive camera rig ────────────────────────────────────────────────
function CameraRig() {
  const { camera, mouse } = useThree()
  useFrame(() => {
    camera.position.x += (mouse.x * 0.8 - camera.position.x) * 0.05
    camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)
  })
  return null
}

// ─── Public export ────────────────────────────────────────────────────────────
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.25} />
      <pointLight position={[4, 4, 4]}   intensity={2.5} color="#6c63ff" />
      <pointLight position={[-4, -3, -4]} intensity={1.2} color="#a29bfe" />
      <pointLight position={[0, 5, -2]}   intensity={0.8} color="#48cae4" />

      {/* Deep starfield */}
      <Stars radius={80} depth={60} count={4000} factor={3.5} saturation={0} fade speed={0.8} />

      {/* Core geometry */}
      <CoreSphere />

      {/* Orbiting accent shapes */}
      <OrbitingShape startAngle={0}    orbitRadius={3.0} speed={0.45} verticalAmplitude={1.2} color="#6c63ff" shape="torus" />
      <OrbitingShape startAngle={2.1}  orbitRadius={2.6} speed={0.30} verticalAmplitude={0.9} color="#a29bfe" shape="octa" />
      <OrbitingShape startAngle={4.2}  orbitRadius={3.4} speed={0.55} verticalAmplitude={1.4} color="#48cae4" shape="tetra" />
      <OrbitingShape startAngle={1.05} orbitRadius={2.8} speed={0.38} verticalAmplitude={1.0} color="#f5576c" shape="box" />

      {/* Particle cloud */}
      <ParticleCloud />

      {/* Mouse-driven camera parallax */}
      <CameraRig />
    </Canvas>
  )
}
