import { M } from './materials'

// Sofa NẰM DƯỚI CHÂN CẦU THANG — tận dụng khoảng trống dưới đoạn cao của cầu thang.
// Cầu thang bậc cao nhất ở (x=0.5, y=1.35, z=2.10) — phần trên là dầm chéo.
// Sofa đặt sát tường trái, lưng quay vào tường trái, mặt nhìn ra +X.
// Đầu sofa hơi ngả vào trong (z ≈ 2.5), nằm gọn dưới khoảng chéo.

export default function Sofa() {
  // Center của sofa
  const cx = 0.8  // sát tường trái, sâu 0.7m → mép sofa ở x=0.45..1.15
  const cy = 0
  const cz = 2.8
  return (
    <group name="sofa" position={[cx, cy, cz]} rotation={[0, Math.PI / 2, 0]}>
      {/* Đế sofa 1.4 x 0.4 x 0.7m */}
      <mesh castShadow receiveShadow position={[0, 0.2, 0]} material={M.sofa}>
        <boxGeometry args={[1.4, 0.4, 0.7]} />
      </mesh>

      {/* Tựa lưng — sát tường (về phía rotation đã quay) */}
      <mesh
        castShadow
        position={[0, 0.65, -0.275]}
        material={M.sofa}
      >
        <boxGeometry args={[1.4, 0.5, 0.15]} />
      </mesh>

      {/* 2 tựa tay 2 bên */}
      <mesh castShadow position={[-0.7 + 0.075, 0.4, 0]} material={M.sofa}>
        <boxGeometry args={[0.15, 0.4, 0.7]} />
      </mesh>
      <mesh castShadow position={[0.7 - 0.075, 0.4, 0]} material={M.sofa}>
        <boxGeometry args={[0.15, 0.4, 0.7]} />
      </mesh>

      {/* 2 gối cam đất */}
      <mesh
        castShadow
        position={[-0.35, 0.43, 0.05]}
        rotation={[0, 0.2, 0.1]}
        material={M.pillow}
      >
        <boxGeometry args={[0.35, 0.1, 0.35]} />
      </mesh>
      <mesh
        castShadow
        position={[0.35, 0.43, 0.05]}
        rotation={[0, -0.2, -0.1]}
        material={M.pillow}
      >
        <boxGeometry args={[0.35, 0.1, 0.35]} />
      </mesh>
    </group>
  )
}
