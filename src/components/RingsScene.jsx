import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const GOLD = { color: '#ffcf6e', metalness: 1, roughness: 0.14, envMapIntensity: 2.4 }

function Diamond(props) {
  const geo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, -0.26),
      new THREE.Vector2(0.24, 0),
      new THREE.Vector2(0.17, 0.09),
      new THREE.Vector2(0.0001, 0.1),
    ]
    const g = new THREE.LatheGeometry(pts, 10)
    g.computeVertexNormals()
    return g
  }, [])
  const ref = useRef()
  useFrame((_, dt) => (ref.current.rotation.y += dt * 0.8))
  return (
    <group {...props}>
      <mesh ref={ref} geometry={geo}>
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={1}
          thickness={0.6}
          roughness={0}
          ior={2.4}
          iridescence={1}
          iridescenceIOR={1.6}
          envMapIntensity={4}
          flatShading
        />
      </mesh>
      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4
        return (
          <mesh key={i} position={[Math.cos(a) * 0.2, -0.08, Math.sin(a) * 0.2]} rotation={[0, 0, 0]}>
            <cylinderGeometry args={[0.022, 0.03, 0.22, 8]} />
            <meshStandardMaterial {...GOLD} />
          </mesh>
        )
      })}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.16, 0.1, 0.1, 16]} />
        <meshStandardMaterial {...GOLD} />
      </mesh>
    </group>
  )
}

function Rings() {
  const group = useRef()
  const spacer = useRef(null)

  useFrame((state, dt) => {
    const g = group.current
    // Fit the rings inside the empty gap (.hero-spacer) between the hero texts
    spacer.current ??= document.querySelector('.hero-spacer')
    if (spacer.current) {
      const r = spacer.current.getBoundingClientRect()
      const c = state.gl.domElement.getBoundingClientRect()
      const vh = state.viewport.height
      const cy = r.top + r.height / 2 - (c.top + c.height / 2)
      g.position.y = (-cy / c.height) * vh
      g.scale.setScalar(Math.min(state.viewport.width / 4.4, ((r.height / c.height) * vh) / 2.9))
    }
    const scrollY = typeof window !== 'undefined' ? window.scrollY : 0
    g.rotation.y += dt * 0.35
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.25 + state.pointer.y * 0.25 + scrollY * 0.0008, 0.05)
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -state.pointer.x * 0.2, 0.05)
  })

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={group} scale={0.6}>
        {/* Engagement ring with diamond */}
        <group position={[-0.35, -0.25, 0]}>
          <mesh>
            <torusGeometry args={[1, 0.1, 48, 160]} />
            <meshStandardMaterial {...GOLD} />
          </mesh>
          <Diamond position={[0, 1.33, 0]} />
        </group>
        {/* Band, interlocked */}
        <mesh position={[0.35, 0.35, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.85, 0.12, 48, 160]} />
          <meshStandardMaterial {...GOLD} color="#f6d49a" roughness={0.22} />
        </mesh>
      </group>
    </Float>
  )
}

function Petals({ count = 60 }) {
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const geo = useMemo(() => {
    const sh = new THREE.Shape()
    sh.moveTo(0, -0.12)
    sh.bezierCurveTo(0.12, -0.06, 0.1, 0.1, 0, 0.14)
    sh.bezierCurveTo(-0.1, 0.1, -0.12, -0.06, 0, -0.12)
    return new THREE.ShapeGeometry(sh, 10)
  }, [])
  const data = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 10,
        y: Math.random() * 8 - 4,
        z: (Math.random() - 0.5) * 5 - 1,
        speed: 0.25 + Math.random() * 0.35,
        spin: (Math.random() - 0.5) * 2,
        sway: Math.random() * Math.PI * 2,
        scale: 0.6 + Math.random() * 0.9,
      })),
    [count]
  )
  const colors = useMemo(() => {
    const palette = ['#f4a7b9', '#f7c6cf', '#e8798f', '#fbe1e6', '#c9405e']
    const arr = new Float32Array(count * 3)
    const c = new THREE.Color()
    for (let i = 0; i < count; i++) {
      c.set(palette[i % palette.length])
      c.toArray(arr, i * 3)
    }
    return arr
  }, [count])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    data.forEach((p, i) => {
      p.y -= p.speed * dt
      if (p.y < -4.5) p.y = 4.5
      dummy.position.set(p.x + Math.sin(t * 0.6 + p.sway) * 0.4, p.y, p.z)
      dummy.rotation.set(t * p.spin, t * p.spin * 0.7, p.sway + t * 0.3)
      dummy.scale.setScalar(p.scale)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[geo, undefined, count]}>
      <instancedBufferAttribute attach="instanceColor" args={[colors, 3]} />
      <meshStandardMaterial side={THREE.DoubleSide} roughness={0.6} transparent opacity={0.9} />
    </instancedMesh>
  )
}

export default function RingsScene() {
  return (
    <Canvas
      className="rings-canvas"
      camera={{ position: [0, 0, 5.2], fov: 40 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#fff1d6" />
      <pointLight position={[-3, -2, 2]} intensity={8} color="#ff9fb0" />
      <Rings />
      <Petals />
      <Sparkles count={90} scale={[9, 6, 4]} size={3.2} speed={0.35} color="#f5d27a" />
      <Environment resolution={256}>
        <mesh scale={50}>
          <sphereGeometry args={[1, 32, 16]} />
          <meshBasicMaterial color="#7a3a22" side={THREE.BackSide} />
        </mesh>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
          <Lightformer form="ring" color="#ffcf8a" intensity={6} rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={4} />
          <Lightformer form="rect" intensity={3} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[20, 2, 1]} />
          <Lightformer form="rect" color="#ffb7c5" intensity={2} rotation-y={Math.PI / 2} position={[-10, 0, 3]} scale={[10, 3, 1]} />
        </group>
      </Environment>
    </Canvas>
  )
}
