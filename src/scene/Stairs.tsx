import { M } from './materials'

// Cầu thang dog-leg (2 chiều) ở góc trái-sau.
// NHỊP 1: 7 bậc đi lên về +Z, sát tường trái (x = 0.5)
// CHIẾU NGHỈ: hình vuông ở đỉnh nhịp 1
// NHỊP 2: 5 bậc đi tiếp về -Z (ngược lại), lệch sang phải, lên tầng trên
// KHOẢNG TRỐNG DƯỚI NHỊP 2 (phía -Z, đầu sát tường sau) chính là nơi đặt sofa.

const FLIGHT1_STEPS = 7
const FLIGHT2_STEPS = 5
const STEP_W = 1.0
const STEP_H = 0.18
const STEP_D = 0.28

// Tham số bố cục (export để Sofa/Pantry căn theo)
export const STAIRS = {
  flight1: {
    x: 0.5,            // tâm bậc nhịp 1 (sát tường trái)
    z0: 0.14,          // z của bậc đầu tiên (gần tường sau)
    steps: FLIGHT1_STEPS,
  },
  landing: {
    // Chiếu nghỉ ngay sau bậc cuối nhịp 1
    x: 0.5,            // bám tường trái + lệch sang phải để đón nhịp 2
    z: 0.14 + FLIGHT1_STEPS * STEP_D + STEP_W / 2 - STEP_D / 2,
    y: FLIGHT1_STEPS * STEP_H,
    w: STEP_W,         // theo X
    d: STEP_W,         // hình vuông
  },
  flight2: {
    // Nhịp 2 lệch phải (x lớn hơn nhịp 1 1 bậc rộng) và đi ngược về -Z
    x: 0.5 + STEP_W,
    steps: FLIGHT2_STEPS,
  },
  stepH: STEP_H,
  stepD: STEP_D,
  stepW: STEP_W,
}

export default function Stairs() {
  const f1 = STAIRS.flight1
  const lnd = STAIRS.landing
  const f2 = STAIRS.flight2

  // Z của bậc đầu nhịp 2 (ngay sau chiếu nghỉ, đi ngược về -Z)
  const f2_z0 = lnd.z - STEP_W / 2 + STEP_D / 2

  return (
    <group name="stairs">
      {/* === NHỊP 1 — đi về +Z === */}
      {Array.from({ length: f1.steps }).map((_, i) => (
        <mesh
          key={`f1-${i}`}
          castShadow
          receiveShadow
          position={[f1.x, STEP_H / 2 + i * STEP_H, f1.z0 + i * STEP_D]}
          material={M.oakLight}
        >
          <boxGeometry args={[STEP_W, STEP_H, STEP_D]} />
        </mesh>
      ))}

      {/* === CHIẾU NGHỈ === */}
      <mesh
        castShadow
        receiveShadow
        position={[lnd.x + STEP_W / 2, lnd.y + STEP_H / 2 - 0.001, lnd.z]}
        material={M.oakLight}
      >
        <boxGeometry args={[STEP_W * 2, STEP_H, STEP_W]} />
      </mesh>

      {/* === NHỊP 2 — đi ngược về -Z, cao hơn chiếu nghỉ === */}
      {Array.from({ length: f2.steps }).map((_, i) => (
        <mesh
          key={`f2-${i}`}
          castShadow
          receiveShadow
          position={[
            f2.x,
            lnd.y + STEP_H + STEP_H / 2 + i * STEP_H,
            f2_z0 - i * STEP_D,
          ]}
          material={M.oakLight}
        >
          <boxGeometry args={[STEP_W, STEP_H, STEP_D]} />
        </mesh>
      ))}

      {/* === LAN CAN KÍNH MỜ === */}
      {/* Lan can nhịp 1 — bên phải nhịp 1 (x = f1.x + 0.5) */}
      <FlightRail
        x={f1.x + STEP_W / 2 + 0.012}
        z_center={f1.z0 + (f1.steps * STEP_D) / 2 - STEP_D / 2}
        slopeLen={Math.sqrt((f1.steps * STEP_D) ** 2 + (f1.steps * STEP_H) ** 2)}
        slopeAngle={Math.atan2(f1.steps * STEP_H, f1.steps * STEP_D)}
        y_center={(f1.steps * STEP_H) / 2 + 0.5}
        direction="forward"
      />
      {/* Lan can nhịp 2 — bên trái nhịp 2 (x = f2.x - 0.5) */}
      <FlightRail
        x={f2.x - STEP_W / 2 - 0.012}
        z_center={f2_z0 - (f2.steps * STEP_D) / 2 + STEP_D / 2}
        slopeLen={Math.sqrt((f2.steps * STEP_D) ** 2 + (f2.steps * STEP_H) ** 2)}
        slopeAngle={Math.atan2(f2.steps * STEP_H, f2.steps * STEP_D)}
        y_center={lnd.y + STEP_H + (f2.steps * STEP_H) / 2 + 0.5}
        direction="backward"
      />
      {/* Lan can chiếu nghỉ — đứng thẳng, ở mặt +Z của chiếu nghỉ */}
      <mesh
        position={[lnd.x + STEP_W / 2, lnd.y + 0.5, lnd.z + STEP_W / 2 - 0.01]}
        material={M.frostedGlass}
      >
        <boxGeometry args={[STEP_W * 2 - 0.02, 1.0, 0.02]} />
      </mesh>
    </group>
  )
}

function FlightRail({
  x,
  z_center,
  slopeLen,
  slopeAngle,
  y_center,
  direction,
}: {
  x: number
  z_center: number
  slopeLen: number
  slopeAngle: number
  y_center: number
  direction: 'forward' | 'backward'
}) {
  const angleX = direction === 'forward' ? slopeAngle : -slopeAngle
  return (
    <>
      <mesh
        position={[x, y_center, z_center]}
        rotation={[angleX, 0, 0]}
        material={M.frostedGlass}
      >
        <boxGeometry args={[0.02, 1.0, slopeLen]} />
      </mesh>
      {/* Tay vịn inox đỉnh kính */}
      <mesh
        position={[x, y_center + 0.5, z_center]}
        rotation={[angleX, 0, Math.PI / 2]}
        material={M.stainless}
        castShadow
      >
        <cylinderGeometry args={[0.02, 0.02, slopeLen, 16]} />
      </mesh>
    </>
  )
}
