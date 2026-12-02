import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import type { Mesh } from 'three'
import { Float, MeshDistortMaterial } from '@react-three/drei'

export type GeometryKind = 'sphere' | 'box' | 'torus' | 'icosahedron'

interface FloatingGeometryProps {
  position: [number, number, number]
  geometry: GeometryKind
  color: string
  scale?: number
  /** Offsets the idle animation so shapes don't move in sync. */
  seed?: number
}

export default function FloatingGeometry({
  position,
  geometry,
  color,
  scale = 1,
  seed = 0,
}: FloatingGeometryProps) {
  const meshRef = useRef<Mesh>(null)

  useFrame((state) => {
    const mesh = meshRef.current
    if (!mesh) return
    const t = state.clock.elapsedTime + seed
    mesh.rotation.x = Math.sin(t * 0.3) * 0.3
    mesh.rotation.y = Math.sin(t * 0.2) * 0.4 + t * 0.05
  })

  return (
    <Float speed={1.6} rotationIntensity={0.8} floatIntensity={0.9}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry === 'box' && <boxGeometry args={[1.4, 1.4, 1.4, 8, 8, 8]} />}
        {geometry === 'torus' && <torusGeometry args={[1, 0.38, 32, 96]} />}
        {geometry === 'icosahedron' && <icosahedronGeometry args={[1.1, 6]} />}
        {geometry === 'sphere' && <sphereGeometry args={[1, 64, 64]} />}
        <MeshDistortMaterial
          color={color}
          distort={0.3}
          speed={1.6}
          roughness={0.18}
          metalness={0.55}
          envMapIntensity={1.1}
        />
      </mesh>
    </Float>
  )
}
