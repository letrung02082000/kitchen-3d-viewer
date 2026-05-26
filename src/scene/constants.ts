// Hệ toạ độ: gốc ở góc phòng (trước-trái).
// x ∈ [0, 5], z ∈ [0, 6], y ∈ [0, 3]
// z = 0 là tường sau, z = 6 là mặt mở (không có tường).
export const ROOM = {
  width: 5,    // X
  depth: 6,    // Z
  height: 3,   // Y
}

// Bảng màu CHUẨN theo spec (giữ đúng hex)
export const COLORS = {
  cabinetWhite: '#F5F1EA',
  countertopWhite: '#F8F5EE',
  oakLight: '#D4B896',
  oakDark: '#C9A876',
  wallCream: '#FAF6EF',
  ceiling: '#FFFFFF',
  stainless: '#C0C0C0',
  cooktopBlack: '#1A1A1A',
  frostedGlass: '#F0F0E8',
  linenCream: '#E8DCC4',
  sofaGray: '#888780',
  leafGreen: '#3A4A2A',
  leafLight: '#4A5A3A',
  pillowTerra: '#D4A574',
  ceramicWhite: '#F2EFE8',
  blackFrame: '#2a2620',
}
