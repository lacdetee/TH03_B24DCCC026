
import { Link } from 'react-router-dom'
import { Product } from '@/types'

export default function ProductCard({ p }: { p: Product }) {
  return (
    <div className="card" style={{display:'flex', flexDirection:'column', gap:8}}>
      <div style={{aspectRatio:'3/2', overflow:'hidden', borderRadius:10, border:'1px solid #e2e7f0'}}>
        <img src={p.anh} alt={p.ten} style={{width:'100%', height:'100%', objectFit:'cover'}} />
      </div>
      <div className="row between">
        <strong>{p.ten}</strong>
        <span className="badge">{p.danhMuc}</span>
      </div>
      <p className="muted" style={{minHeight:36}}>{p.moTa}</p>
      <div className="row between">
        <span style={{fontWeight:700}}>{p.gia.toLocaleString()}đ</span>
        <span className="muted">Tồn: {p.soLuong}</span>
      </div>
      <div className="row" style={{marginTop:8}}>
        <Link className="btn" to={`/products/${p.id}`}>Chi tiết</Link>
        <Link className="btn" to={`/edit/${p.id}`}>Sửa</Link>
      </div>
    </div>
  )
}
