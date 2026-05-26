# Bếp Hàn Quốc — 3D Viewer

Web 3D viewer của một căn bếp phong cách Hàn Quốc tối giản, dựng hoàn toàn từ primitive geometry. Xoay 360°, zoom, đổi góc nhìn kiến trúc, bật/tắt chế độ ban đêm, wireframe và xem tooltip thông tin vật liệu.

## Stack

- React 19 + TypeScript + Vite
- Three.js qua `@react-three/fiber`
- Helpers `@react-three/drei` (OrbitControls, ContactShadows, SoftShadows, Grid)
- Post-processing `@react-three/postprocessing` (SMAA + Vignette)
- Camera tween: GSAP

> Không cần model 3D bên ngoài (`.glb`, `.obj`). Toàn bộ scene tạo bằng `BoxGeometry`, `CylinderGeometry`, `ConeGeometry`…

## Chạy

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # bundle production vào dist/
npm run preview  # preview bundle
```

## Cấu trúc

```
src/
├── App.tsx                # UI overlay (header, panels, tooltip, loading)
├── App.css                # styling overlay
├── index.css              # reset + font Inter
├── main.tsx               # React entry
└── scene/
    ├── KitchenScene.tsx   # <Canvas>, lighting, raycaster click, wireframe toggle, GSAP camera driver
    ├── constants.ts       # kích thước phòng & bếp (mét)
    ├── materials.ts       # bộ PBR materials (gỗ sồi, đá nung kết, inox, kính mờ, linen, vải sofa…)
    ├── CameraPresets.ts   # 5 góc nhìn định sẵn
    ├── Room.tsx           # sàn 5×6 m, 3 tường, trần, plinth
    ├── KitchenU.tsx       # bếp chữ U: tủ dưới, mặt đá, backsplash, bếp từ, hood, chậu+vòi, pantry, lò, kệ gỗ + decor
    ├── DiningSet.tsx      # bàn ăn 1.8×0.9 m + 6 ghế gỗ sồi đệm linen
    ├── Stairs.tsx         # 8 bậc gỗ + lan can kính mờ + tay vịn inox
    ├── Sofa.tsx           # sofa nhỏ 1.4 m + 2 gối cam đất
    ├── Decor.tsx          # monstera + decor giữa bàn ăn
    └── Lighting.tsx       # ambient + directional + 6 spot trần + pendant gỗ
```

## Bố cục (gốc tọa độ ở tâm sàn)

- Phòng 5 m (X) × 6 m (Z) × 3 m (Y)
- Bếp chữ U ở góc (+X, −Z): cánh ngang 3.2 m dọc tường sau, cánh ngắn 1.8 m dọc tường phải
- Bàn ăn ở giữa phòng, lệch +Z 0.3 m
- Cầu thang ở góc (−X, −Z): bậc thấp ra giữa phòng, bậc cao tựa tường sau
- Sofa ở góc (−X, +Z), lưng quay vào tường trái

Đơn vị: 1 unit = 1 mét.

## Tính năng UI

| Vị trí        | Tính năng                                                          |
| ------------- | ------------------------------------------------------------------ |
| Panel trái    | 5 camera preset: Tổng quan / Khu bếp / Bàn ăn / Cầu thang / Mắt người (1.6 m) |
| Panel phải    | Toggle ban ngày ↔ ban đêm · ẩn/hiện đồ trang trí · wireframe       |
| Click vật thể | Tooltip thông tin vật liệu (raycaster)                             |
| OrbitControls | Drag trái = xoay · scroll = zoom · drag phải = pan                 |

## Tùy chỉnh

- **Đổi kích thước phòng**: sửa `ROOM` trong `src/scene/constants.ts`. Mọi module tự bám theo.
- **Đổi vật liệu**: sửa `M.*` trong `src/scene/materials.ts`. Ví dụ chuyển mặt bếp sang đá đen: đổi `stoneTop.color = '#1a1a1a'` và `roughness = 0.15`.
- **Thêm vật thể**: tạo component trong `src/scene/`, đặt `name="..."` ở `<group>` ngoài cùng, thêm entry vào `OBJECT_INFO` trong `KitchenScene.tsx` để có tooltip.
- **Đổi camera preset**: chỉnh `position` / `target` / `fov` trong `src/scene/CameraPresets.ts`.

## Lưu ý kỹ thuật

- Dùng `hemisphereLight` thay HDR `Environment` → chạy hoàn toàn **offline**, không phụ thuộc CDN HDR.
- ContactShadows + SoftShadows + directional shadow map 2048 → bóng mềm, không acne.
- Tone mapping ACES Filmic + Vignette nhẹ → cảm giác render kiến trúc.
- Wireframe áp dụng bằng cách `traverse` scene và set `material.wireframe` runtime.

## Browser support

Mọi trình duyệt hỗ trợ WebGL 2 (Chrome / Edge / Firefox / Safari mới). Trên mobile có thể giảm `dpr` trong `<Canvas dpr={[1, 1.5]}>` để giữ FPS.

## Credits

- Bố cục + spec: brief "Bếp Hàn Quốc tối giản"
- Tone vật liệu: tham khảo Vicostone đá nung kết + gỗ sồi tự nhiên
- 2026
