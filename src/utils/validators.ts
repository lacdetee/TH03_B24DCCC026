
import { Product } from '@/types'

export type FormErrors = Partial<Record<keyof Omit<Product, 'id'>, string>>

export function validateProduct(input: Omit<Product, 'id'>): FormErrors {
  const errors: FormErrors = {}
  if (!input.ten || input.ten.trim().length < 3) errors.ten = 'Tên bắt buộc, tối thiểu 3 ký tự'
  if (input.gia === undefined || input.gia === null || Number.isNaN(input.gia) || input.gia <= 0)
    errors.gia = 'Giá bắt buộc và phải là số dương'
  if (!Number.isInteger(input.soLuong) || input.soLuong <= 0)
    errors.soLuong = 'Số lượng bắt buộc và phải là số nguyên dương'
  if (!input.danhMuc) errors.danhMuc = 'Vui lòng chọn danh mục'
  if (!input.moTa || input.moTa.trim().length === 0) errors.moTa = 'Vui lòng nhập mô tả'
  return errors
}
