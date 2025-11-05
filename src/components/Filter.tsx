
import { DanhMuc } from '@/types'

type Props = {
  danhMuc: '' | DanhMuc
  onDanhMuc: (v: '' | DanhMuc)=>void
  min: string
  max: string
  onMin: (v:string)=>void
  onMax: (v:string)=>void
  onClear: ()=>void
}
const CATES: DanhMuc[] = ['Điện tử','Quần áo','Đồ ăn','Sách','Khác']

export default function Filter({ danhMuc, onDanhMuc, min, max, onMin, onMax, onClear }: Props) {
  return (
    <div className="row wrap" style={{gap:8}}>
      <select className="select" value={danhMuc} onChange={(e)=>onDanhMuc(e.target.value as any)}>
        <option value="">Tất cả danh mục</option>
        {CATES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <input className="input" type="number" placeholder="Giá min" value={min} onChange={(e)=>onMin(e.target.value)} />
      <input className="input" type="number" placeholder="Giá max" value={max} onChange={(e)=>onMax(e.target.value)} />
      <button className="btn" onClick={onClear}>Xóa lọc</button>
    </div>
  )
}
