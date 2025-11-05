
import { useState } from 'react'
import { DanhMuc, Product } from '@/types'
import { validateProduct, FormErrors } from '@/utils/validators'

type Props = {
  initial?: Partial<Product>
  onSubmit: (data: Omit<Product, 'id'>) => void
  submitText?: string
}

const CATES: DanhMuc[] = ['Điện tử','Quần áo','Đồ ăn','Sách','Khác']

export default function ProductForm({ initial, onSubmit, submitText='Lưu' }: Props) {
  const [ten, setTen] = useState(initial?.ten ?? '')
  const [danhMuc, setDanhMuc] = useState<DanhMuc | ''>((initial?.danhMuc as DanhMuc) ?? '')
  const [gia, setGia] = useState<number | ''>(initial?.gia ?? '')
  const [soLuong, setSoLuong] = useState<number | ''>(initial?.soLuong ?? '')
  const [moTa, setMoTa] = useState(initial?.moTa ?? '')
  const [anh, setAnh] = useState(initial?.anh ?? '')
  const [errors, setErrors] = useState<FormErrors>({})

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload: Omit<Product, 'id'> = {
      ten: String(ten).trim(),
      danhMuc: danhMuc as DanhMuc,
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa: String(moTa).trim(),
      anh: anh || '/images/1.svg'
    }
    const v = validateProduct(payload)
    setErrors(v)
    if (Object.keys(v).length === 0) onSubmit(payload)
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="row wrap" style={{gap:12}}>
        <div>
          <div>Tên sản phẩm *</div>
          <input className="input" value={ten} onChange={(e)=>setTen(e.target.value)} />
          {errors.ten && <div className="error">{errors.ten}</div>}
        </div>
        <div>
          <div>Danh mục *</div>
          <select className="select" value={danhMuc} onChange={(e)=>setDanhMuc(e.target.value as any)}>
            <option value="">-- Chọn --</option>
            {CATES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.danhMuc && <div className="error">{errors.danhMuc}</div>}
        </div>
        <div>
          <div>Giá *</div>
          <input className="input" type="number" value={gia} onChange={(e)=>setGia(e.target.value===''? '' : Number(e.target.value))} />
          {errors.gia && <div className="error">{errors.gia}</div>}
        </div>
        <div>
          <div>Số lượng *</div>
          <input className="input" type="number" value={soLuong} onChange={(e)=>setSoLuong(e.target.value===''? '' : Number(e.target.value))} />
          {errors.soLuong && <div className="error">{errors.soLuong}</div>}
        </div>
        <div style={{flexBasis:'100%'}}>
          <div>Mô tả *</div>
          <textarea className="input" rows={3} value={moTa} onChange={(e)=>setMoTa(e.target.value)} />
          {errors.moTa && <div className="error">{errors.moTa}</div>}
        </div>
        <div style={{flexBasis:'100%'}}>
          <div>Ảnh (URL hoặc để trống để dùng placeholder)</div>
          <input className="input" placeholder="/images/1.svg hoặc https://..." value={anh} onChange={(e)=>setAnh(e.target.value)} />
          <div style={{marginTop:8, display:'flex', gap:8, alignItems:'center'}}>
            <img src={anh || '/images/1.svg'} alt="preview" style={{width:220, height:140, objectFit:'cover', border:'1px solid #e2e8f0', borderRadius:8}} />
            <span className="muted">Xem thử</span>
          </div>
        </div>
      </div>
      <div className="row" style={{marginTop:8, gap:8}}>
        <button className="btn primary" type="submit">{submitText}</button>
      </div>
    </form>
  )
}
