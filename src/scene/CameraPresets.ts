export type Preset = {
  id: string
  label: string
  position: [number, number, number]
  target: [number, number, number]
  fov?: number
}

// Presets cho layout mới: cầu thang dog-leg góc trái-sau, pantry+bếp cánh ngang,
// cánh ngắn dọc tường phải, bếp nấu ở góc L (4.7, 0.3), bàn ăn ở (3.4, 3.5),
// sofa lưng tựa tường sau ở (1.9, 0.4).
export const PRESETS: Preset[] = [
  {
    id: 'overview',
    label: 'Tổng quan',
    position: [5.5, 4.5, 6.5],
    target: [2.5, 1.0, 2.5],
    fov: 45,
  },
  {
    id: 'kitchen',
    label: 'Khu bếp',
    position: [2.5, 1.6, 3.2],
    target: [4.7, 1.0, 0.5],
    fov: 55,
  },
  {
    id: 'dining',
    label: 'Bàn ăn',
    position: [4.5, 1.5, 5.5],
    target: [3.0, 0.8, 3.0],
    fov: 50,
  },
  {
    id: 'stairs',
    label: 'Cầu thang',
    position: [4.0, 2.2, 4.5],
    target: [0.8, 1.2, 1.5],
    fov: 55,
  },
  {
    id: 'sofa',
    label: 'Sofa',
    position: [2.0, 1.5, 4.5],
    target: [1.9, 0.6, 0.4],
    fov: 55,
  },
  {
    id: 'eye',
    label: 'Tầm mắt',
    position: [3.0, 1.6, 5.5],
    target: [3.0, 1.4, 1.0],
    fov: 60,
  },
]
