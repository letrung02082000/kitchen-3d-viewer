import { M } from './materials'

// Bàn ăn theo spec: x=2.5, y=0.74, z=2.5, dài 1.8m theo X.
// 6 ghế: 3 mỗi bên dài bàn.

function Chair({
  x,
  z,
  rotationY,
}: {
  x: number
  z: number
  rotationY: number
}) {
  return (
    <group position={[x, 0, z]} rotation={[0, rotationY, 0]}>
      {/* 4 chân ghế */}
      {[
        [-0.18, 0.225, -0.18],
        [0.18, 0.225, -0.18],
        [-0.18, 0.225, 0.18],
        [0.18, 0.225, 0.18],
      ].map((p, i) => (
        <mesh
          key={i}
          castShadow
          position={p as [number, number, number]}
          material={M.oakDark}
        >
          <boxGeometry args={[0.04, 0.45, 0.04]} />
        </mesh>
      ))}
      {/* Đế ngồi */}
      <mesh castShadow position={[0, 0.45, 0]} material={M.oakLight}>
        <boxGeometry args={[0.4, 0.04, 0.4]} />
      </mesh>
      {/* Đệm linen */}
      <mesh castShadow position={[0, 0.49, 0]} material={M.linen}>
        <boxGeometry args={[0.38, 0.05, 0.38]} />
      </mesh>
      {/* Tựa lưng nghiêng nhẹ */}
      <mesh
        castShadow
        position={[0, 0.7, -0.18]}
        rotation={[-0.18, 0, 0]}
        material={M.oakLight}
      >
        <boxGeometry args={[0.4, 0.5, 0.04]} />
      </mesh>
    </group>
  )
}

function Centerpiece() {
  // Lọ hoa giữa bàn (x=2.5, y=0.8, z=2.5)
  return (
    <group position={[2.5, 0.78, 2.5]}>
      <mesh castShadow position={[0, 0.1, 0]} material={M.ceramic}>
        <cylinderGeometry args={[0.04, 0.05, 0.2, 20]} />
      </mesh>
      {/* Cành lá */}
      <mesh castShadow position={[0, 0.25, 0]} material={M.leafDark}>
        <coneGeometry args={[0.05, 0.1, 8]} />
      </mesh>
      <mesh castShadow position={[0.02, 0.27, 0.02]} material={M.leafLight}>
        <coneGeometry args={[0.04, 0.08, 8]} />
      </mesh>
    </group>
  )
}

export default function DiningSet() {
  return (
    <group name="dining">
      {/* Mặt bàn */}
      <mesh
        castShadow
        receiveShadow
        position={[2.5, 0.74, 2.5]}
        material={M.oakLight}
      >
        <boxGeometry args={[1.8, 0.04, 0.9]} />
      </mesh>

      {/* 4 chân bàn */}
      {[
        [2.5 - 0.85, 0.36, 2.5 - 0.4],
        [2.5 + 0.85, 0.36, 2.5 - 0.4],
        [2.5 - 0.85, 0.36, 2.5 + 0.4],
        [2.5 + 0.85, 0.36, 2.5 + 0.4],
      ].map((p, i) => (
        <mesh
          key={i}
          castShadow
          position={p as [number, number, number]}
          material={M.oakDark}
        >
          <boxGeometry args={[0.08, 0.72, 0.08]} />
        </mesh>
      ))}

      {/* 3 ghế phía z=1.95 — quay 0° (lưng ở phía -z, nhìn vào +z, vào bàn) */}
      {[1.9, 2.5, 3.1].map((x) => (
        <Chair key={`a-${x}`} x={x} z={1.95} rotationY={0} />
      ))}

      {/* 3 ghế phía z=3.05 — quay 180° */}
      {[1.9, 2.5, 3.1].map((x) => (
        <Chair key={`b-${x}`} x={x} z={3.05} rotationY={Math.PI} />
      ))}

      <Centerpiece />
    </group>
  )
}
