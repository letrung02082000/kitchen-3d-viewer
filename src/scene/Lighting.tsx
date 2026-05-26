import { M } from './materials'

// Lighting theo spec:
// - AmbientLight 0xFFF8E7 i=0.5
// - DirectionalLight 0xFFE4B5 i=0.8 từ (2.5, 4, 8)
// - 4 PointLight trần ở (1.5,2.7,1.5), (3.5,2.7,1.5), (1.5,2.7,4), (3.5,2.7,4)
// - 1 PointLight thả trên bàn ăn (2.5, 2, 2.5)
export default function Lighting({ nightMode = false }: { nightMode?: boolean }) {
  const ceilingY = 2.7
  const ceilingLights: [number, number][] = [
    [1.5, 1.5],
    [3.5, 1.5],
    [1.5, 4.0],
    [3.5, 4.0],
  ]

  return (
    <group name="lighting">
      <ambientLight intensity={nightMode ? 0.12 : 0.5} color="#FFF8E7" />

      {!nightMode && (
        <directionalLight
          castShadow
          position={[2.5, 4, 8]}
          intensity={0.8}
          color="#FFE4B5"
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-2}
          shadow-camera-right={7}
          shadow-camera-top={6}
          shadow-camera-bottom={-2}
          shadow-camera-near={0.1}
          shadow-camera-far={30}
          shadow-bias={-0.0002}
          shadow-normalBias={0.02}
        />
      )}

      {ceilingLights.map(([x, z], i) => (
        <group key={i} position={[x, ceilingY, z]}>
          <pointLight
            intensity={nightMode ? 0.55 : 0.3}
            color="#FFE4B5"
            distance={5.5}
            decay={1.7}
            castShadow={nightMode}
          />
          <mesh material={M.bulb} position={[0, -0.01, 0]}>
            <sphereGeometry args={[0.045, 16, 12]} />
          </mesh>
          <mesh material={M.cabinet} position={[0, 0.005, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.02, 24]} />
          </mesh>
        </group>
      ))}

      {/* Pendant trên bàn ăn (2.5, 2, 2.5) */}
      <Pendant nightMode={nightMode} />
    </group>
  )
}

function Pendant({ nightMode }: { nightMode: boolean }) {
  const ceilingY = 3
  const shadeY = 1.7
  return (
    <group position={[2.5, 0, 2.5]}>
      <mesh position={[0, (ceilingY + shadeY) / 2, 0]} material={M.gap}>
        <cylinderGeometry args={[0.005, 0.005, ceilingY - shadeY, 8]} />
      </mesh>
      <mesh
        castShadow
        position={[0, shadeY, 0]}
        rotation={[Math.PI, 0, 0]}
        material={M.pendantWood}
      >
        <cylinderGeometry args={[0.18, 0.05, 0.22, 24, 1, true]} />
      </mesh>
      <mesh position={[0, shadeY - 0.08, 0]} material={M.bulb}>
        <sphereGeometry args={[0.05, 16, 12]} />
      </mesh>
      <pointLight
        position={[0, shadeY - 0.05, 0]}
        intensity={nightMode ? 1.4 : 0.6}
        color="#FFD89A"
        distance={4}
        decay={1.4}
        castShadow
      />
    </group>
  )
}
