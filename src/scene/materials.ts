import * as THREE from 'three'
import { COLORS } from './constants'

// PBR materials — màu lấy đúng từ bảng COLORS spec.
export const M = {
  // Sàn gỗ sồi sáng
  floor: new THREE.MeshStandardMaterial({
    color: COLORS.oakLight,
    roughness: 0.7,
    metalness: 0.0,
  }),

  // Tường
  wall: new THREE.MeshStandardMaterial({
    color: COLORS.wallCream,
    roughness: 0.92,
    metalness: 0.0,
    side: THREE.FrontSide,
  }),

  ceiling: new THREE.MeshStandardMaterial({
    color: COLORS.ceiling,
    roughness: 0.95,
    metalness: 0.0,
    side: THREE.FrontSide,
  }),

  // Tủ bếp trắng kem matte
  cabinet: new THREE.MeshStandardMaterial({
    color: COLORS.cabinetWhite,
    roughness: 0.55,
    metalness: 0.02,
  }),

  // Đá nung kết trắng — mặt bếp + backsplash
  countertop: new THREE.MeshStandardMaterial({
    color: COLORS.countertopWhite,
    roughness: 0.32,
    metalness: 0.05,
  }),

  // Gỗ sồi sáng (kệ, bàn ăn, đế ghế)
  oakLight: new THREE.MeshStandardMaterial({
    color: COLORS.oakLight,
    roughness: 0.55,
    metalness: 0.0,
  }),

  // Gỗ sồi đậm (chân bàn, chân ghế)
  oakDark: new THREE.MeshStandardMaterial({
    color: COLORS.oakDark,
    roughness: 0.6,
    metalness: 0.0,
  }),

  // Bếp từ đen
  cooktop: new THREE.MeshPhysicalMaterial({
    color: COLORS.cooktopBlack,
    roughness: 0.18,
    metalness: 0.1,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
  }),

  cooktopRing: new THREE.MeshStandardMaterial({
    color: '#2a2a2a',
    roughness: 0.35,
    metalness: 0.2,
  }),

  // Inox
  stainless: new THREE.MeshStandardMaterial({
    color: COLORS.stainless,
    roughness: 0.28,
    metalness: 0.85,
  }),

  // Khe / line trang trí
  gap: new THREE.MeshStandardMaterial({
    color: COLORS.blackFrame,
    roughness: 0.6,
    metalness: 0.0,
  }),

  // Kính mờ lan can cầu thang
  frostedGlass: new THREE.MeshPhysicalMaterial({
    color: COLORS.frostedGlass,
    roughness: 0.3,
    metalness: 0.0,
    transmission: 0.6,
    opacity: 0.5,
    transparent: true,
    thickness: 0.05,
    ior: 1.45,
  }),

  // Đệm linen
  linen: new THREE.MeshStandardMaterial({
    color: COLORS.linenCream,
    roughness: 0.88,
    metalness: 0.0,
  }),

  // Sofa xám nâu
  sofa: new THREE.MeshStandardMaterial({
    color: COLORS.sofaGray,
    roughness: 0.95,
    metalness: 0.0,
  }),

  // Gối cam đất
  pillow: new THREE.MeshStandardMaterial({
    color: COLORS.pillowTerra,
    roughness: 0.85,
    metalness: 0.0,
  }),

  // Lá xanh đậm / nhạt
  leafDark: new THREE.MeshStandardMaterial({
    color: COLORS.leafGreen,
    roughness: 0.7,
    metalness: 0.0,
    side: THREE.DoubleSide,
  }),

  leafLight: new THREE.MeshStandardMaterial({
    color: COLORS.leafLight,
    roughness: 0.7,
    metalness: 0.0,
    side: THREE.DoubleSide,
  }),

  // Gốm trắng
  ceramic: new THREE.MeshStandardMaterial({
    color: COLORS.ceramicWhite,
    roughness: 0.35,
    metalness: 0.0,
  }),

  // Khung tranh đen
  frame: new THREE.MeshStandardMaterial({
    color: COLORS.blackFrame,
    roughness: 0.7,
    metalness: 0.0,
  }),

  // Bóng đèn ấm
  bulb: new THREE.MeshStandardMaterial({
    color: '#FFE4B5',
    emissive: '#FFE4B5',
    emissiveIntensity: 1.4,
    roughness: 0.4,
  }),

  // Chao pendant gỗ
  pendantWood: new THREE.MeshStandardMaterial({
    color: COLORS.oakDark,
    roughness: 0.6,
    metalness: 0.0,
  }),
}
