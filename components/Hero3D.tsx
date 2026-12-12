"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { MeshDistortMaterial, OrbitControls } from "@react-three/drei"
import { useReducedMotion } from "framer-motion"
import * as THREE from "three"

function FloatingOrb() {
  const mesh = useRef<THREE.Mesh>(null)
  const shouldReduce = useReducedMotion()

  useFrame(({ clock }) => {
    if (!mesh.current || shouldReduce) return
    mesh.current.rotation.x = clock.elapsedTime * 0.15
    mesh.current.rotation.y = clock.elapsedTime * 0.2
    mesh.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.15
  })

  return (
    <mesh ref={mesh} scale={2.4}>
      <sphereGeometry args={[1, 100, 100]} />
      <MeshDistortMaterial
        color="#2E7D32"
        distort={0.25}
        speed={1.2}
        roughness={0.3}
        metalness={0.6}
      />
    </mesh>
  )
}

export function Hero3D() {
  return (
    <div className="w-full h-full" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[8, 8, 4]} intensity={1.2} />
        <pointLight position={[-6, -4, -6]} intensity={0.4} color="#F59E0B" />
        <FloatingOrb />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
        />
      </Canvas>
    </div>
  )
}
