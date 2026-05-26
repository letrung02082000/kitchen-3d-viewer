import { useTexture } from '@react-three/drei'
import { useEffect } from 'react'
import * as THREE from 'three'
import { M } from './materials'

// Hook load các texture PBR và áp lên materials chia sẻ.
// Gọi 1 lần ở root scene (trong Canvas).
export function useSceneTextures() {
  const oak = useTexture({
    map: '/textures/oak/diff.jpg',
    roughnessMap: '/textures/oak/rough.jpg',
    normalMap: '/textures/oak/normal.jpg',
  })
  const marble = useTexture({
    map: '/textures/marble/diff.jpg',
    roughnessMap: '/textures/marble/rough.jpg',
    normalMap: '/textures/marble/normal.jpg',
  })

  useEffect(() => {
    // === Sàn gỗ sồi (lặp 4×5 trên 5×6m) ===
    ;[oak.map, oak.roughnessMap, oak.normalMap].forEach((t) => {
      if (!t) return
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      t.repeat.set(4, 5)
      t.anisotropy = 8
    })
    if (oak.map) oak.map.colorSpace = THREE.SRGBColorSpace
    M.floor.map = oak.map
    M.floor.roughnessMap = oak.roughnessMap
    M.floor.normalMap = oak.normalMap
    M.floor.color.set('#ffffff') // texture đã chứa màu
    M.floor.roughness = 0.85
    M.floor.needsUpdate = true

    // === Bàn ăn + kệ + chân bàn dùng cùng texture, repeat nhỏ hơn ===
    // Clone texture cho bàn ăn để không conflict tile
    const oakTable = oak.map?.clone()
    const oakTableR = oak.roughnessMap?.clone()
    const oakTableN = oak.normalMap?.clone()
    ;[oakTable, oakTableR, oakTableN].forEach((t) => {
      if (!t) return
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      t.repeat.set(2, 1)
      t.needsUpdate = true
    })
    if (oakTable) oakTable.colorSpace = THREE.SRGBColorSpace
    M.oakLight.map = oakTable ?? null
    M.oakLight.roughnessMap = oakTableR ?? null
    M.oakLight.normalMap = oakTableN ?? null
    M.oakLight.color.set('#e8c89a')
    M.oakLight.roughness = 0.7
    M.oakLight.needsUpdate = true

    // === Mặt bếp + backsplash đá nung kết ===
    ;[marble.map, marble.roughnessMap, marble.normalMap].forEach((t) => {
      if (!t) return
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      t.repeat.set(2, 1)
      t.anisotropy = 8
    })
    if (marble.map) marble.map.colorSpace = THREE.SRGBColorSpace
    M.countertop.map = marble.map
    M.countertop.roughnessMap = marble.roughnessMap
    M.countertop.normalMap = marble.normalMap
    M.countertop.color.set('#f5efe4')
    M.countertop.roughness = 0.35
    M.countertop.needsUpdate = true
  }, [oak.map, oak.roughnessMap, oak.normalMap, marble.map, marble.roughnessMap, marble.normalMap])

  return null
}
