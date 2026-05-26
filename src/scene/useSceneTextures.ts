import { useEffect } from 'react'
import * as THREE from 'three'
import { M } from './materials'

// Load PBR textures async (không suspend) bằng TextureLoader.
// Apply vào shared materials khi load xong — scene render trước với màu flat.
let loaded = false

export function useSceneTextures() {
  useEffect(() => {
    if (loaded) return
    loaded = true
    const loader = new THREE.TextureLoader()

    const load = (url: string, opts: { srgb?: boolean; repeat?: [number, number] }) =>
      new Promise<THREE.Texture>((resolve) =>
        loader.load(url, (t) => {
          if (opts.srgb) t.colorSpace = THREE.SRGBColorSpace
          t.wrapS = t.wrapT = THREE.RepeatWrapping
          if (opts.repeat) t.repeat.set(opts.repeat[0], opts.repeat[1])
          t.anisotropy = 8
          resolve(t)
        }),
      )

    Promise.all([
      load('/textures/oak/diff.jpg', { srgb: true, repeat: [4, 5] }),
      load('/textures/oak/rough.jpg', { repeat: [4, 5] }),
      load('/textures/oak/normal.jpg', { repeat: [4, 5] }),
      load('/textures/marble/diff.jpg', { srgb: true, repeat: [2, 1] }),
      load('/textures/marble/rough.jpg', { repeat: [2, 1] }),
      load('/textures/marble/normal.jpg', { repeat: [2, 1] }),
    ]).then(([oakD, oakR, oakN, mD, mR, mN]) => {
      // Sàn
      M.floor.map = oakD
      M.floor.roughnessMap = oakR
      M.floor.normalMap = oakN
      M.floor.color.set('#ffffff')
      M.floor.roughness = 0.85
      M.floor.needsUpdate = true

      // Bàn ăn + kệ — clone texture repeat khác
      const dT = oakD.clone()
      const rT = oakR.clone()
      const nT = oakN.clone()
      ;[dT, rT, nT].forEach((t) => {
        t.repeat.set(2, 1)
        t.needsUpdate = true
      })
      dT.colorSpace = THREE.SRGBColorSpace
      M.oakLight.map = dT
      M.oakLight.roughnessMap = rT
      M.oakLight.normalMap = nT
      M.oakLight.color.set('#e8c89a')
      M.oakLight.roughness = 0.7
      M.oakLight.needsUpdate = true

      // Mặt đá
      M.countertop.map = mD
      M.countertop.roughnessMap = mR
      M.countertop.normalMap = mN
      M.countertop.color.set('#f5efe4')
      M.countertop.roughness = 0.35
      M.countertop.needsUpdate = true
    })
  }, [])

  return null
}
