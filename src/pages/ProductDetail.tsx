
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useProducts } from '@/context/ProductContext'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, deleteProduct } = useProducts()
  const pid = Number(id)
  const p = state.products.find(x => x.id === pid)

  if (!p) {
    return <div className="container"><p>Không tìm thấy sản phẩm.</p><Link to="/">← Về trang chủ</Link></div>
  }

  function onDelete() {
    const ok = confirm(`Xóa sản phẩm "${p.ten}"?`)
    if (ok) { deleteProduct(p.id); navigate('/') }
  }

  return (
    <div className="container">
      <div className="card" style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
        <div style={{border:'1px solid #e5e7eb', borderRadius:12, overflow:'hidden'}}>
          <img src={p.anh} alt={p.ten} style={{width:'100%', height:'100%', objectFit:'cover'}}/>
        </div>
        <div style={{display:'flex', flexDirection:'column', gap:8}}>
          <h2 style={{margin:'4px 0'}}>{p.ten}</h2>
          <p className="muted">{p.danhMuc}</p>
          <p>{p.moTa}</p>
          <p>Giá: <b>{p.gia.toLocaleString()}đ</b></p>
          <p>Tồn kho: <b>{p.soLuong}</b></p>
          <div className="row" style={{gap:8, marginTop:8}}>
            <Link className="btn" to={`/edit/${p.id}`}>Sửa</Link>
            <button className="btn danger" onClick={onDelete}>Xóa</button>
            <Link className="btn" to="/">Về danh sách</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
