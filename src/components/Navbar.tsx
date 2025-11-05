
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header>
      <nav>
        <div className="row">
          <Link to="/" className="logo">🛒 Shop Đức Anh</Link>
          <NavLink to="/" className={({isActive}) => isActive ? 'muted' : ''}>Trang chủ</NavLink>
          <NavLink to="/add" className={({isActive}) => isActive ? 'muted' : ''}>Thêm sản phẩm</NavLink>
        </div>
        <div className="row">
          <a className="btn" href="https://ptit.edu.vn" target="_blank" rel="noreferrer">PTIT</a>
        </div>
      </nav>
    </header>
  )
}
