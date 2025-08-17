import { useRef, useEffect, memo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, PresentationControls, Bounds, useGLTF } from '@react-three/drei'
import { AnimationMixer } from 'three'

// Preload the GLTF to avoid a late fetch when the canvas mounts
useGLTF.preload('/motor.glb')

// Minimal GLTF runner: plays embedded clips; applies a subtle float/tilt.
function MotorModel({ url }) {
  const gltf = useGLTF(url)
  const modelRef = useRef()
  const mixerRef = useRef()
  const animationStartTime = useRef(null)
  
  // Drive GLTF's embedded animations if present.
  useEffect(() => {
    if (gltf.animations && gltf.animations.length > 0) {
      mixerRef.current = new AnimationMixer(gltf.scene)
      gltf.animations.forEach((clip) => {
        mixerRef.current.clipAction(clip).play()
      })
    }
  }, [gltf])
  
  // Per-frame: advance mixer; apply light float/tilt with eased startup.
  useFrame((state, delta) => {
    if (mixerRef.current) mixerRef.current.update(delta)

    const node = modelRef.current
    if (!node) return

    if (animationStartTime.current === null) {
      animationStartTime.current = state.clock.elapsedTime
    }
    const t = state.clock.elapsedTime - animationStartTime.current
    if (t > 0.5) {
      const easedT = t - 0.5
      const easeIn = Math.min(easedT / 2, 1)
      node.position.y = Math.sin(easedT * 0.8) * 0.08 * easeIn
      node.rotation.x = Math.sin(easedT * 0.3) * 0.03 * easeIn
    }
  })

  return (
    <primitive 
      ref={modelRef}
      object={gltf.scene} 
      scale={[1.5, 1.5, 1.5]}
      position={[0, 0, 0]}
    />
  )
}

// R3F canvas wrapper with sensible defaults; size controlled via className.
function Motor3DScene({ className = "w-full h-[52vh] bg-white" }) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 50 }}
        style={{
          backgroundImage: "radial-gradient(rgba(1,1,1,0.2) 1px, transparent 1px)",
          backgroundSize: "15px 15px",
        }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={0.8} />
        <pointLight position={[-5, -5, -5]} intensity={0.6} />

        <Bounds fit clip margin={1.2}>
          <MotorModel url="/motor.glb" />
        </Bounds>

        <Environment preset="city" />

        <PresentationControls
          global
          rotation={[0, -Math.PI / 6, 0]}
          polar={[-Math.PI / 6, Math.PI / 6]}
          azimuth={[-Math.PI / 3, Math.PI / 3]}
        >
          <OrbitControls
            enableZoom={false}
            enablePan={true}
            enableRotate={true}
            minDistance={2}
            maxDistance={8}
          />
        </PresentationControls>
      </Canvas>
    </div>
  )
}

export default memo(Motor3DScene)
