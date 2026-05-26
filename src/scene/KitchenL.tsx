import { M } from './materials'

// Bố cục mới (toạ độ tuyệt đối, gốc ở góc phòng):
// - PANTRY (sát sofa): x ∈ [2.65, 2.95], z ∈ [0, 1.8], cao 2.4m
// - CÁNH NGANG (sau pantry): x ∈ [2.95, 5.0], z ∈ [0, 0.6], tủ dưới + mặt đá + backsplash
// - CÁNH NGẮN dọc tường phải: x ∈ [4.4, 5.0], z ∈ [0.6, 2.4], tủ dưới + mặt đá
// - BẾP NẤU ở GÓC L: tại (x ≈ 4.7, z ≈ 0.3) — đỉnh chữ L
// - HOOD: treo trên bếp nấu

const BH = 0.85       // base cabinet height
const BD = 0.6        // base cabinet depth
const CT = 0.04       // countertop thickness
const BSH = 1.4       // backsplash height

// === MỐC ===
const PANTRY = { x0: 2.65, x1: 2.95, z0: 0, z1: 1.8, h: 2.4 }
const LONG_RUN = { x0: 2.95, x1: 5.0, z0: 0, z1: BD }
const SHORT_RUN = { x0: 5.0 - BD, x1: 5.0, z0: BD, z1: 2.4 }
const CORNER = { x: 4.7, z: 0.3 } // góc L — đỉnh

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
      <mesh position={[0, BH - 0.08, 0]} material={M.stainless} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.2, 0.45]} />
      </mesh>
      <mesh position={[0, BH - 0.07, 0]} material={M.cooktop}>
        <boxGeometry args={[0.68, 0.18, 0.43]} />
      </mesh>
      <group position={[0, BH + CT + 0.005, -0.18]}>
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
  return (
    <group position={[x, y, z]}>
      <mesh castShadow position={[-0.8, 0.075, 0]} material={M.ceramic}>
        <cylinderGeometry args={[0.04, 0.04, 0.15, 24]} />
      </mesh>
      <mesh castShadow position={[-0.55, 0.06, 0.02]} material={M.ceramic}>
        <cylinderGeometry args={[0.05, 0.05, 0.12, 24]} />
      </mesh>
      <group position={[0, 0.12, -0.05]} rotation={[0, -0.12, 0]}>
        <mesh castShadow material={M.frame}>
          <boxGeometry args={[0.15, 0.2, 0.01]} />
        </mesh>
        <mesh position={[0, 0, 0.008]} material={M.linen}>
          <boxGeometry args={[0.12, 0.17, 0.002]} />
        </mesh>
      </group>
      <group position={[0.7, 0, 0]}>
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
  const lrCx = (LONG_RUN.x0 + LONG_RUN.x1) / 2
  const lrW = LONG_RUN.x1 - LONG_RUN.x0
  const lrCz = (LONG_RUN.z0 + LONG_RUN.z1) / 2

  const srCx = (SHORT_RUN.x0 + SHORT_RUN.x1) / 2
  const srCz = (SHORT_RUN.z0 + SHORT_RUN.z1) / 2
  const srD = SHORT_RUN.z1 - SHORT_RUN.z0

  return (
    <group name="kitchen-l">
      {/* ====== PANTRY (sát sofa) ====== */}
      <mesh
        castShadow
        receiveShadow
        position={[(PANTRY.x0 + PANTRY.x1) / 2, PANTRY.h / 2, (PANTRY.z0 + PANTRY.z1) / 2]}
        material={M.cabinet}
      >
        <boxGeometry args={[PANTRY.x1 - PANTRY.x0, PANTRY.h, PANTRY.z1 - PANTRY.z0]} />
      </mesh>
      {/* 2 line ngang chia 3 ngăn pantry — trên mặt +Z (về giữa phòng) */}
      {[PANTRY.h / 3, (2 * PANTRY.h) / 3].map((y, i) => (
        <mesh
          key={i}
          position={[(PANTRY.x0 + PANTRY.x1) / 2, y, PANTRY.z1 + 0.001]}
          material={M.gap}
        >
          <boxGeometry args={[PANTRY.x1 - PANTRY.x0 - 0.02, 0.008, 0.005]} />
        </mesh>
      ))}

      {/* ====== CÁNH NGANG: tủ dưới ====== */}
      <mesh
        castShadow
        receiveShadow
        position={[lrCx, BH / 2, lrCz]}
        material={M.cabinet}
      >
        <boxGeometry args={[lrW, BH, BD]} />
      </mesh>
      {/* Line dọc chia module */}
      {Array.from({ length: 3 }).map((_, i) => {
        const x = LONG_RUN.x0 + (i + 1) * (lrW / 4)
        return (
          <mesh key={i} position={[x, BH / 2, BD + 0.001]} material={M.gap}>
            <boxGeometry args={[0.006, BH - 0.04, 0.005]} />
          </mesh>
        )
      })}

      {/* Mặt đá cánh ngang */}
      <mesh
        castShadow
        receiveShadow
        position={[lrCx, BH + CT / 2, lrCz]}
        material={M.countertop}
      >
        <boxGeometry args={[lrW, CT, BD + 0.02]} />
      </mesh>

      {/* Backsplash cánh ngang */}
      <mesh
        position={[lrCx, BH + CT + BSH / 2, 0.008]}
        material={M.countertop}
        receiveShadow
      >
        <boxGeometry args={[lrW, BSH, 0.015]} />
      </mesh>

      {/* ====== CÁNH NGẮN: tủ dưới dọc tường phải ====== */}
      <mesh
        castShadow
        receiveShadow
        position={[srCx, BH / 2, srCz]}
        material={M.cabinet}
      >
        <boxGeometry args={[BD, BH, srD]} />
      </mesh>
      {/* Line dọc */}
      {Array.from({ length: 2 }).map((_, i) => {
        const z = SHORT_RUN.z0 + (i + 1) * (srD / 3)
        return (
          <mesh key={i} position={[SHORT_RUN.x0 - 0.001, BH / 2, z]} material={M.gap}>
            <boxGeometry args={[0.005, BH - 0.04, 0.006]} />
          </mesh>
        )
      })}

      {/* Mặt đá cánh ngắn */}
      <mesh
        castShadow
        receiveShadow
        position={[srCx, BH + CT / 2, srCz]}
        material={M.countertop}
      >
        <boxGeometry args={[BD + 0.02, CT, srD]} />
      </mesh>

      {/* Backsplash cánh ngắn — dán tường phải (x=5) */}
      <mesh
        position={[5 - 0.008, BH + CT + BSH / 2, srCz]}
        rotation={[0, Math.PI / 2, 0]}
        material={M.countertop}
        receiveShadow
      >
        <boxGeometry args={[srD, BSH, 0.015]} />
      </mesh>

      {/* ====== BẾP NẤU ở GÓC L ====== */}
      <Cooktop x={CORNER.x} y={BH + CT + 0.011} z={CORNER.z} />

      {/* HOOD — treo trên bếp nấu */}
      <mesh
        castShadow
        position={[CORNER.x, 1.6, CORNER.z]}
        material={M.cabinet}
      >
        <boxGeometry args={[0.9, 0.4, 0.5]} />
      </mesh>
      {/* Ống chimney lên trần */}
      <mesh position={[CORNER.x, 2.15, CORNER.z - 0.1]} material={M.cabinet}>
        <boxGeometry args={[0.4, 0.7, 0.3]} />
      </mesh>

      {/* CHẬU RỬA — đặt trên cánh ngắn (z=1.0) hoặc cánh ngang (x=3.5)
          Chọn cánh ngang phía cuối, gần phòng khách dễ rửa: x=3.5, z=0.3 */}
      <Sink x={3.5} z={0.3} />

      {/* ====== KỆ GỖ TRÊN ====== */}
      {/* Sát tường sau, trên cánh ngang */}
      <mesh
        castShadow
        receiveShadow
        position={[lrCx, 1.75, 0.125]}
        material={M.oakLight}
      >
        <boxGeometry args={[lrW - 0.1, 0.03, 0.25]} />
      </mesh>
      <ShelfDecor x={lrCx} y={1.77} z={0.125} />

      {/* Kệ gỗ trên cánh ngắn (sát tường phải) */}
      <mesh
        castShadow
        receiveShadow
        position={[5 - 0.125, 1.75, srCz]}
        rotation={[0, Math.PI / 2, 0]}
        material={M.oakLight}
      >
        <boxGeometry args={[srD - 0.4, 0.03, 0.25]} />
      </mesh>
    </group>
  )
}
