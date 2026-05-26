import { M } from './materials'

// Sofa quay NGANG, LƯNG TỰA TƯỜNG SAU (z=0).
// Đặt giữa cầu thang (x<1) và pantry (x>2.6).
// Mặt sofa nhìn ra +Z (về phía giữa phòng).
export default function Sofa() {
  // Sofa dài 1.4m, sâu 0.7m. Tựa lưng sát tường sau → mép sau của sofa ở z≈0.05.
  // Vậy tâm sofa ở z = 0.7/2 + 0.05 = 0.4
  const cx = 1.9
  const cz = 0.4

  return (
    <group name="sofa" position={[cx, 0, cz]}>
      {/* Đế sofa */}
      <mesh castShadow receiveShadow position={[0, 0.2, 0]} material={M.sofa}>
        <boxGeometry args={[1.4, 0.4, 0.7]} />
      </mesh>

      {/* Tựa lưng — sát tường sau (-Z) */}
      <mesh castShadow position={[0, 0.65, -0.275]} material={M.sofa}>
        <boxGeometry args={[1.4, 0.5, 0.15]} />
      </mesh>

      {/* 2 tựa tay 2 bên */}
      <mesh castShadow position={[-0.625, 0.4, 0]} material={M.sofa}>
        <boxGeometry args={[0.15, 0.4, 0.7]} />
      </mesh>
      <mesh castShadow position={[0.625, 0.4, 0]} material={M.sofa}>
        <boxGeometry args={[0.15, 0.4, 0.7]} />
      </mesh>

      {/* 2 gối cam đất */}
      <mesh castShadow position={[-0.35, 0.43, 0.05]} rotation={[0, 0.2, 0.1]} material={M.pillow}>
        <boxGeometry args={[0.35, 0.1, 0.35]} />
      </mesh>
      <mesh castShadow position={[0.35, 0.43, 0.05]} rotation={[0, -0.2, -0.1]} material={M.pillow}>
        <boxGeometry args={[0.35, 0.1, 0.35]} />
      </mesh>
    </group>
  )
}
