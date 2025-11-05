
import { useNavigate, useParams } from 'react-router-dom'
import ProductForm from '@/components/ProductForm'
import { useProducts } from '@/context/ProductContext'
import { Product } from '@/types'

export default function EditProduct() {
  const { id } = useParams()
  const pid = Number(id)
  const navigate = useNavigate()
  const { state, updateProduct } = useProducts()
  const current = state.products.find(p => p.id === pid)

  if (!current) return <div className="container"><p>Không tìm thấy sản phẩm.</p></div>

  function handleSubmit(data: Omit<Product, 'id'>) {
    updateProduct({ id: pid, ...data })
    navigate(`/products/${pid}`)
  }

  return (
    <div className="container">
      <h2>Sửa sản phẩm</h2>
      <ProductForm initial={current} onSubmit={handleSubmit} submitText="Cập nhật" />
    </div>
  )
}
