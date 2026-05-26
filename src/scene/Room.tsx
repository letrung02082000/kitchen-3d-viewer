import { M } from './materials'
import { ROOM } from './constants'

// Phòng 5×6×3 m, gốc tại góc (0, 0, 0), tường sau ở z=0, mặt mở ở z=6.
// Tường trái ở x=0, tường phải ở x=5.
export default function Room() {
  const { width: W, depth: D, height: H } = ROOM
  const t = 0.05

  return (
    <group name="room">
      {/* Sàn gỗ sồi */}
      <mesh
        receiveShadow
        rotation={[-Math.PI / 2, 0, 0]}
        position={[W / 2, 0, D / 2]}
        material={M.floor}
      >
        <planeGeometry args={[W, D]} />
      </mesh>

      {/* Trần */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[W / 2, H, D / 2]}
        material={M.ceiling}
        receiveShadow
      >
        <planeGeometry args={[W, D]} />
      </mesh>

      {/* Tường sau (z=0) */}
      <mesh
        position={[W / 2, H / 2, -t / 2]}
        material={M.wall}
        receiveShadow
      >
        <boxGeometry args={[W + t * 2, H, t]} />
      </mesh>

      {/* Tường trái (x=0) */}
      <mesh
        position={[-t / 2, H / 2, D / 2]}
        material={M.wall}
        receiveShadow
      >
        <boxGeometry args={[t, H, D]} />
      </mesh>

      {/* Tường phải (x=W) */}
      <mesh
        position={[W + t / 2, H / 2, D / 2]}
        material={M.wall}
        receiveShadow
      >
        <boxGeometry args={[t, H, D]} />
      </mesh>
    </group>
  )
}
