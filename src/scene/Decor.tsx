import { M } from './materials'

// Monstera ở chân cầu thang (spec: x=0.3, y=0.2, z=1.5).
// Đặt ngay đầu cầu thang.
export default function Decor({ visible = true }: { visible?: boolean }) {
  if (!visible) return null
  return (
    <group name="decor">
      <Monstera />
    </group>
  )
}

function Monstera() {
  return (
    <group position={[1.4, 0, 1.5]}>
      {/* Chậu — chuyển ra phía trước cầu thang chút để không xuyên cầu thang */}
      <mesh castShadow receiveShadow position={[0, 0.2, 0]} material={M.oakLight}>
        <cylinderGeometry args={[0.2, 0.18, 0.4, 24]} />
      </mesh>
      <mesh position={[0, 0.39, 0]} material={M.frame}>
        <cylinderGeometry args={[0.19, 0.19, 0.02, 24]} />
      </mesh>
      {/* Lá monstera 5 cone, phối 2 sắc xanh */}
      {[
        { p: [0, 0.85, 0], r: [0, 0, 0], s: 1.0, m: M.leafDark },
        { p: [0.15, 0.7, 0.05], r: [0, 0, 0.4], s: 0.85, m: M.leafLight },
        { p: [-0.18, 0.75, 0.0], r: [0, 0, -0.4], s: 0.9, m: M.leafDark },
        { p: [0.0, 0.6, 0.18], r: [0.4, 0, 0], s: 0.8, m: M.leafLight },
        { p: [0.05, 0.9, -0.12], r: [-0.3, 0, 0.15], s: 0.95, m: M.leafDark },
      ].map((leaf, i) => (
        <mesh
          key={i}
          castShadow
          position={leaf.p as [number, number, number]}
          rotation={leaf.r as [number, number, number]}
          scale={leaf.s}
          material={leaf.m}
        >
          <coneGeometry args={[0.18, 0.5, 12]} />
        </mesh>
      ))}
    </group>
  )
}
