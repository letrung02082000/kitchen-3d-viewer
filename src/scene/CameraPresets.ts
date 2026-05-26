export type Preset = {
  id: string
  label: string
  position: [number, number, number]
  target: [number, number, number]
  fov?: number
}

// Presets theo spec — hệ toạ độ gốc ở góc phòng (0,0,0).
export const PRESETS: Preset[] = [
  {
    id: 'overview',
    label: 'Tổng quan',
    position: [5, 4, 6],
    target: [2.5, 1, 3],
    fov: 45,
  },
  {
    id: 'kitchen',
    label: 'Khu bếp',
    position: [3.5, 1.5, 3],
    target: [3, 1, 0.5],
    fov: 50,
  },
  {
    id: 'dining',
    label: 'Bàn ăn',
    position: [2.5, 1.4, 4.5],
    target: [2.5, 0.8, 2.5],
    fov: 50,
  },
  {
    id: 'stairs',
    label: 'Cầu thang',
    position: [3, 1.5, 3],
    target: [0.5, 1.5, 1],
    fov: 55,
  },
  {
    id: 'eye',
    label: 'Tầm mắt',
    position: [3, 1.6, 5],
    target: [2.5, 1.6, 1],
    fov: 60,
  },
]
