import { M } from './materials'

// Bàn ăn: dịch về giữa giữa cầu thang và bếp.
// Cầu thang nhịp 2 chiếm x ≈ 1.0..2.0. Bếp cánh ngang bắt đầu x=2.95.
// Bàn 1.8m theo X → đặt ở x=3.4 (lệch +X), z=3.0 để khỏi đụng pantry (z ≤ 1.8).
const TABLE_CX = 3.4
const TABLE_CZ = 3.5
const TABLE_W = 1.6  // hơi gọn lại
const TABLE_D = 0.85
const TABLE_H = 0.74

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
  return (
    <group position={[TABLE_CX, TABLE_H + 0.04, TABLE_CZ]}>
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
  // Hợp lý cho bàn 1.6m × 0.85m → 2 ghế mỗi bên dài + 1 đầu = 4-5 ghế
  // Vì phòng nhỏ và bị cầu thang chắn 1 bên, tôi để 4 ghế (2 bên dài).
  const halfW = TABLE_W / 2
  const halfD = TABLE_D / 2
  return (
    <group name="dining">
      {/* Mặt bàn */}
      <mesh
        castShadow
        receiveShadow
        position={[TABLE_CX, TABLE_H, TABLE_CZ]}
        material={M.oakLight}
      >
        <boxGeometry args={[TABLE_W, 0.04, TABLE_D]} />
      </mesh>

      {/* 4 chân bàn */}
      {[
        [TABLE_CX - halfW + 0.06, (TABLE_H - 0.04) / 2, TABLE_CZ - halfD + 0.06],
        [TABLE_CX + halfW - 0.06, (TABLE_H - 0.04) / 2, TABLE_CZ - halfD + 0.06],
        [TABLE_CX - halfW + 0.06, (TABLE_H - 0.04) / 2, TABLE_CZ + halfD - 0.06],
        [TABLE_CX + halfW - 0.06, (TABLE_H - 0.04) / 2, TABLE_CZ + halfD - 0.06],
      ].map((p, i) => (
        <mesh
          key={i}
          castShadow
          position={p as [number, number, number]}
          material={M.oakDark}
        >
          <boxGeometry args={[0.08, TABLE_H - 0.04, 0.08]} />
        </mesh>
      ))}

      {/* 4 ghế: 2 mỗi bên dài */}
      {[-0.4, 0.4].map((dx) => (
        <Chair key={`a-${dx}`} x={TABLE_CX + dx} z={TABLE_CZ - halfD - 0.27} rotationY={0} />
      ))}
      {[-0.4, 0.4].map((dx) => (
        <Chair key={`b-${dx}`} x={TABLE_CX + dx} z={TABLE_CZ + halfD + 0.27} rotationY={Math.PI} />
      ))}

      <Centerpiece />
    </group>
  )
}
