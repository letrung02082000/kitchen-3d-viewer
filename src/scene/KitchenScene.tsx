import { Canvas, useThree } from '@react-three/fiber'
import {
  OrbitControls,
  ContactShadows,
  SoftShadows,
  Grid,
  Environment,
} from '@react-three/drei'
import {
  EffectComposer,
  SMAA,
  Vignette,
  N8AO,
  Bloom,
} from '@react-three/postprocessing'
import { useSceneTextures } from './useSceneTextures'
import { useEffect, useImperativeHandle, forwardRef, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

import Room from './Room'
import KitchenL from './KitchenL'
import DiningSet from './DiningSet'
import Stairs from './Stairs'
import Sofa from './Sofa'
import Decor from './Decor'
import Lighting from './Lighting'
import { type Preset } from './CameraPresets'

export type SceneHandle = {
  applyPreset: (p: Preset) => void
}

type Props = {
  nightMode: boolean
  showDecor: boolean
  wireframe: boolean
  onObjectClick: (label: string, screen: { x: number; y: number }) => void
}

// Subcomponent chạy bên trong <Canvas> để có quyền truy cập camera/controls.
const CameraDriver = forwardRef<SceneHandle>(function CameraDriver(_, ref) {
  const { camera } = useThree()
  const controlsRef = useRef<any>(null)

  useImperativeHandle(ref, () => ({
    applyPreset: (p: Preset) => {
      const ctrl = controlsRef.current
      if (!ctrl) return
      const cam = camera as THREE.PerspectiveCamera
      gsap.to(cam.position, {
        x: p.position[0],
        y: p.position[1],
        z: p.position[2],
        duration: 1.1,
        ease: 'power2.inOut',
      })
      gsap.to(ctrl.target, {
        x: p.target[0],
        y: p.target[1],
        z: p.target[2],
        duration: 1.1,
        ease: 'power2.inOut',
        onUpdate: () => ctrl.update(),
      })
      if (p.fov && cam.isPerspectiveCamera) {
        gsap.to(cam, {
          fov: p.fov,
          duration: 1.1,
          ease: 'power2.inOut',
          onUpdate: () => cam.updateProjectionMatrix(),
        })
      }
    },
  }))

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={[2.5, 1, 3]}
      enableDamping
      dampingFactor={0.08}
      minDistance={1.5}
      maxDistance={15}
      maxPolarAngle={Math.PI / 2 - 0.1}
      minPolarAngle={0.05}
    />
  )
})

// Wrapper component để hook chạy bên trong <Canvas>
function TextureBinder() {
  useSceneTextures()
  return null
}

// Áp wireframe toàn scene
function WireframeApplier({ enabled }: { enabled: boolean }) {
  const { scene } = useThree()
  useEffect(() => {
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.isMesh) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
        mats.forEach((m: any) => {
          if (m && 'wireframe' in m) m.wireframe = enabled
        })
      }
    })
  }, [enabled, scene])
  return null
}

// Raycaster click → tooltip
const OBJECT_INFO: Record<string, string> = {
  'kitchen-l': 'Bếp chữ L — Đá nung kết trắng + tủ trắng kem + pantry cao 2.4m',
  dining: 'Bàn ăn — Gỗ sồi 1.8 × 0.9 m, 6 ghế đệm linen',
  stairs: 'Cầu thang — 8 bậc gỗ sồi + lan can kính mờ',
  sofa: 'Sofa — Đặt dưới chân cầu thang, gối cam đất',
  decor: 'Cây monstera ở chân cầu thang',
  lighting: '4 đèn rọi trần + pendant trên bàn ăn',
  room: 'Phòng 5 × 6 × 3 m — Sàn gỗ sồi sáng',
}

function ClickPicker({
  onObjectClick,
}: {
  onObjectClick: Props['onObjectClick']
}) {
  const { camera, gl, scene } = useThree()

  useEffect(() => {
    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    const handle = (e: PointerEvent) => {
      if (e.button !== 0) return
      const rect = (e.target as HTMLElement).getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(scene.children, true)
      if (!hits.length) {
        onObjectClick('', { x: e.clientX, y: e.clientY })
        return
      }
      // Đi ngược lên tìm named ancestor
      let o: THREE.Object3D | null = hits[0].object
      while (o) {
        if (o.name && OBJECT_INFO[o.name]) {
          onObjectClick(OBJECT_INFO[o.name], { x: e.clientX, y: e.clientY })
          return
        }
        o = o.parent
      }
      onObjectClick('', { x: e.clientX, y: e.clientY })
    }
    const canvas = gl.domElement
    canvas.addEventListener('pointerdown', handle)
    return () => canvas.removeEventListener('pointerdown', handle)
  }, [camera, gl, scene, onObjectClick])

  return null
}

const KitchenScene = forwardRef<SceneHandle, Props>(function KitchenScene(
  { nightMode, showDecor, wireframe, onObjectClick },
  ref,
) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: nightMode ? 1.1 : 1.0,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      camera={{ position: [5, 4, 6], fov: 45, near: 0.05, far: 100 }}
    >
      <color attach="background" args={[nightMode ? '#0c0f14' : '#e9ecef']} />
      <fog attach="fog" args={[nightMode ? '#0c0f14' : '#e9ecef', 18, 40]} />

      <SoftShadows size={28} samples={16} focus={0.4} />

      {/* HDR environment local — chỉ dùng làm IBL, không hiển thị background */}
      <Environment
        files="/hdr/studio_small.hdr"
        background={false}
        environmentIntensity={nightMode ? 0.18 : 0.55}
      />
      <hemisphereLight
        args={[
          nightMode ? '#3a4a66' : '#fff4e0',
          nightMode ? '#0a0c10' : '#a89888',
          nightMode ? 0.15 : 0.25,
        ]}
      />

      <TextureBinder />
      <Lighting nightMode={nightMode} />

      <ContactShadows
        position={[2.5, 0.002, 3]}
        opacity={0.45}
        blur={2.2}
        scale={14}
        far={4}
        resolution={1024}
      />

      <Room />
      <KitchenL />
      <DiningSet />
      <Stairs />
      <Sofa />
      <Decor visible={showDecor} />

      {/* Grid kiến trúc mờ, chỉ hiện bên ngoài phòng để giữ cảm giác "kiến trúc" */}
      <Grid
        position={[2.5, 0.001, 3]}
        args={[30, 30]}
        cellSize={0.5}
        cellThickness={0.3}
        cellColor={nightMode ? '#1a1d22' : '#c8b89a'}
        sectionSize={1}
        sectionThickness={0.6}
        sectionColor={nightMode ? '#2a2d33' : '#8e7c5e'}
        fadeDistance={14}
        fadeStrength={1.5}
        infiniteGrid
      />

      <CameraDriver ref={ref} />
      <WireframeApplier enabled={wireframe} />
      <ClickPicker onObjectClick={onObjectClick} />

      <EffectComposer multisampling={0}>
        <N8AO aoRadius={0.5} intensity={1.2} distanceFalloff={0.4} />
        <Bloom intensity={0.18} luminanceThreshold={0.85} luminanceSmoothing={0.4} mipmapBlur />
        <SMAA />
        <Vignette eskil={false} offset={0.2} darkness={nightMode ? 0.7 : 0.45} />
      </EffectComposer>
    </Canvas>
  )
})

export default KitchenScene
