import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { useEffect, useRef } from 'react'
import type { Group } from 'three'
import portfolio from '../../data/portfolio'
import FloatingGeometry, { type GeometryKind } from './FloatingGeometry'

/** Edit these to change the floating shapes. Colours come from `theme.sceneColors`. */
const shapes: Array<{ position: [number, number, number]; geometry: GeometryKind; scale: number }> = [
  // Kept towards the edges so they frame the text instead of sitting behind it.
  { position: [-7.6, 2.4, -4], geometry: 'sphere', scale: 0.9 },
  { position: [7.4, -2.6, -3], geometry: 'box', scale: 0.62 },
  { position: [9.6, 6.2, -9], geometry: 'torus', scale: 0.62 },
  { position: [-6.6, -3.8, -5], geometry: 'icosahedron', scale: 0.62 },
  { position: [-9.5, 6.2, -10], geometry: 'sphere', scale: 0.45 },
]

const colors = portfolio.theme.sceneColors

function Shapes() {
  const group = useRef<Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const { viewport } = useThree()

  // Pull shapes inwards on narrow (portrait) screens so they stay in frame.
  const spread = Math.min(1, Math.max(0.42, viewport.width / 13))

  // The canvas ignores pointer events (so it never blocks scrolling) —
  // listen on the window instead for a gentle parallax.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const ease = 1 - Math.exp(-delta * 2.5)
    g.rotation.y += (pointer.current.x * 0.25 + Math.sin(state.clock.elapsedTime * 0.1) * 0.15 - g.rotation.y) * ease
    g.rotation.x += (pointer.current.y * 0.15 - g.rotation.x) * ease
  })

  return (
    <group ref={group}>
      {shapes.map((shape, i) => (
        <FloatingGeometry
          key={i}
          seed={i * 1.7}
          geometry={shape.geometry}
          scale={shape.scale * (spread < 0.7 ? 0.85 : 1)}
          color={colors[i % colors.length]}
          position={[shape.position[0] * spread, shape.position[1], shape.position[2]]}
        />
      ))}
    </group>
  )
}

interface Scene3DProps {
  /** Pause rendering (e.g. when the hero is scrolled out of view). */
  paused?: boolean
  /** Render a single still frame — used for visitors who prefer reduced motion. */
  still?: boolean
}

export default function Scene3D({ paused = false, still = false }: Scene3DProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={still ? 'demand' : paused ? 'never' : 'always'}
      style={{ pointerEvents: 'none' }}
      aria-hidden
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 8, 5]} intensity={1.4} />
      <pointLight position={[-8, -6, -4]} intensity={40} color={colors[0]} />
      <pointLight position={[8, 6, 6]} intensity={40} color={colors[2 % colors.length]} />

      <Shapes />

      {/* Local studio lighting for reflections — no network request needed. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.5} position={[0, 5, -6]} scale={[12, 4, 1]} />
        <Lightformer form="circle" intensity={4} color={colors[0]} position={[-6, 0, 2]} scale={4} />
        <Lightformer form="circle" intensity={4} color={colors[1 % colors.length]} position={[6, -1, 2]} scale={4} />
        <Lightformer form="ring" intensity={2} color={colors[2 % colors.length]} position={[0, -5, 3]} scale={5} />
      </Environment>
    </Canvas>
  )
}
