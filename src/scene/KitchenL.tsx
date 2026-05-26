import { M } from './materials'

// Bếp chữ L theo spec (toạ độ tuyệt đối, gốc ở góc phòng):
// - Cánh ngang: tủ dưới + mặt bếp + backsplash, x = 1.5..4.7, z = 0..0.6
// - Pantry cao: x = 4.7..5.0 (sát tường phải), z = 0.6..2.4 (cao 2.4m)
// - Kệ gỗ trên: dài 3.0m, sát tường sau, y = 1.7m

const BASE_H = 0.85
const BASE_D = 0.6
const COUNTER_T = 0.04
const BACKSPLASH_H = 1.4

function Cooktop({ x, y, z }: { x: number; y: number; z: number }) {
  return (
    <group position={[x, y, z]}>
      <mesh castShadow receiveShadow material={M.cooktop}>
        <boxGeometry args={[0.6, 0.02, 0.5]} />
      </mesh>
      {[
        [-0.15, 0.011, -0.12],
        [0.15, 0.011, -0.12],
        [-0.15, 0.011, 0.12],
        [0.15, 0.011, 0.12],
      ].map((p, i) => (
        <mesh
          key={i}
          position={p as [number, number, number]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={M.cooktopRing}
        >
          <ringGeometry args={[0.07, 0.085, 32]} />
        </mesh>
      ))}
    </group>
  )
}

function Sink({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      {/* Khoang inox chìm xuống */}
      <mesh position={[0, BASE_H - 0.08, 0]} material={M.stainless} castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.2, 0.5]} />
      </mesh>
      {/* Khoét đen */}
      <mesh position={[0, BASE_H - 0.07, 0]} material={M.cooktop}>
        <boxGeometry args={[0.78, 0.18, 0.48]} />
      </mesh>
      {/* Vòi inox */}
      <group position={[0, BASE_H + COUNTER_T + 0.005, -0.2]}>
        <mesh material={M.stainless} castShadow>
          <cylinderGeometry args={[0.02, 0.025, 0.05, 16]} />
        </mesh>
        <mesh position={[0, 0.2, 0]} material={M.stainless} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.36, 16]} />
        </mesh>
        <mesh
          position={[0, 0.38, 0.08]}
          rotation={[Math.PI / 2.3, 0, 0]}
          material={M.stainless}
          castShadow
        >
          <cylinderGeometry args={[0.015, 0.015, 0.18, 16]} />
        </mesh>
      </group>
    </group>
  )
}

function ShelfDecor({ x, y, z }: { x: number; y: number; z: number }) {
  // 2 lọ gốm + khung tranh + chậu cây nhỏ
  return (
    <group position={[x, y, z]}>
      {/* 2 lọ gốm trắng */}
      <mesh castShadow position={[-1.0, 0.075, 0]} material={M.ceramic}>
        <cylinderGeometry args={[0.04, 0.04, 0.15, 24]} />
      </mesh>
      <mesh castShadow position={[-0.75, 0.06, 0.02]} material={M.ceramic}>
        <cylinderGeometry args={[0.05, 0.05, 0.12, 24]} />
      </mesh>
      {/* Khung tranh */}
      <group position={[0, 0.12, -0.05]} rotation={[0, -0.12, 0]}>
        <mesh castShadow material={M.frame}>
          <boxGeometry args={[0.15, 0.2, 0.01]} />
        </mesh>
        <mesh position={[0, 0, 0.008]} material={M.linen}>
          <boxGeometry args={[0.12, 0.17, 0.002]} />
        </mesh>
      </group>
      {/* Chậu cây */}
      <group position={[1.0, 0, 0]}>
        <mesh castShadow position={[0, 0.06, 0]} material={M.oakDark}>
          <boxGeometry args={[0.12, 0.12, 0.12]} />
        </mesh>
        <mesh castShadow position={[0, 0.2, 0]} material={M.leafDark}>
          <coneGeometry args={[0.08, 0.18, 12]} />
        </mesh>
        <mesh castShadow position={[0.04, 0.24, 0.02]} material={M.leafLight}>
          <coneGeometry args={[0.05, 0.12, 12]} />
        </mesh>
      </group>
    </group>
  )
}

export default function KitchenL() {
  // === CÁNH NGANG (tủ dưới + mặt bếp + backsplash) ===
  // x ∈ [1.5, 4.7], z ∈ [0, 0.6]
  const longRunCx = (1.5 + 4.7) / 2  // 3.1
  const longRunCz = BASE_D / 2        // 0.3
  const longRunW = 4.7 - 1.5          // 3.2

  return (
    <group name="kitchen-l">
      {/* Tủ dưới cánh ngang */}
      <mesh
        castShadow
        receiveShadow
        position={[longRunCx, BASE_H / 2, longRunCz]}
        material={M.cabinet}
      >
        <boxGeometry args={[longRunW, BASE_H, BASE_D]} />
      </mesh>

      {/* Đường line chia 4 module */}
      {[1.5 + 0.8, 1.5 + 1.6, 1.5 + 2.4].map((x, i) => (
        <mesh key={i} position={[x, BASE_H / 2, BASE_D + 0.001]} material={M.gap}>
          <boxGeometry args={[0.006, BASE_H - 0.04, 0.005]} />
        </mesh>
      ))}

      {/* Mặt bếp đá nung kết — phủ cánh ngang */}
      <mesh
        castShadow
        receiveShadow
        position={[longRunCx, BASE_H + COUNTER_T / 2, longRunCz]}
        material={M.countertop}
      >
        <boxGeometry args={[longRunW, COUNTER_T, BASE_D + 0.02]} />
      </mesh>

      {/* Backsplash — dán lên tường sau, cao 1.4m từ mặt bếp */}
      <mesh
        position={[longRunCx, BASE_H + COUNTER_T + BACKSPLASH_H / 2, 0.008]}
        material={M.countertop}
        receiveShadow
      >
        <boxGeometry args={[longRunW, BACKSPLASH_H, 0.015]} />
      </mesh>

      {/* Bếp nấu — giữa cánh ngang (x=2.8, theo spec) */}
      <Cooktop x={2.8} y={BASE_H + COUNTER_T + 0.011} z={0.3} />

      {/* Máy hút mùi — treo y=1.6, ngay trên bếp */}
      <mesh
        castShadow
        position={[2.8, 1.6, 0.3]}
        material={M.cabinet}
      >
        <boxGeometry args={[0.9, 0.4, 0.5]} />
      </mesh>

      {/* Chậu rửa — x=3.8, z=0.3 theo spec */}
      <Sink x={3.8} z={0.3} />

      {/* === PANTRY tủ cao (cánh ngắn của chữ L) === */}
      {/* x ∈ [4.7, 5.0], z ∈ [0.6, 2.4], cao 2.4m */}
      <mesh
        castShadow
        receiveShadow
        position={[(4.7 + 5.0) / 2, 2.4 / 2, (0.6 + 2.4) / 2]}
        material={M.cabinet}
      >
        <boxGeometry args={[0.3, 2.4, 1.8]} />
      </mesh>
      {/* 2 đường ngang chia 3 ngăn pantry */}
      {[0.8, 1.6].map((y, i) => (
        <mesh
          key={i}
          position={[4.7 - 0.002, y, (0.6 + 2.4) / 2]}
          material={M.gap}
        >
          <boxGeometry args={[0.005, 0.008, 1.7]} />
        </mesh>
      ))}

      {/* === KỆ GỖ TRÊN (thay tủ bếp trên) === */}
      {/* Dài 3.0m, sát tường sau, y=1.7m */}
      <mesh
        castShadow
        receiveShadow
        position={[longRunCx, 1.7, 0.125]}
        material={M.oakLight}
      >
        <boxGeometry args={[3.0, 0.03, 0.25]} />
      </mesh>

      {/* Decor trên kệ */}
      <ShelfDecor x={longRunCx} y={1.72} z={0.125} />
    </group>
  )
}
