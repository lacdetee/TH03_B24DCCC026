
export type DanhMuc = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác'

export interface Product {
  id: number
  ten: string
  danhMuc: DanhMuc
  gia: number
  soLuong: number
  moTa: string
  anh: string   // URL hoặc /images/*.svg
}
