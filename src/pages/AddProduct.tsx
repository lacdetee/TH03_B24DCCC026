
import { useNavigate } from 'react-router-dom'
import ProductForm from '@/components/ProductForm'
import { useProducts } from '@/context/ProductContext'
import { Product } from '@/types'

export default function AddProduct() {
  const { addProduct } = useProducts()
  const navigate = useNavigate()
  function handleSubmit(data: Omit<Product, 'id'>) {
    const newId = addProduct(data)
    navigate(`/products/${newId}`)
  }
  return (
    <div className="container">
      <h2>Thêm sản phẩm</h2>
      <ProductForm onSubmit={handleSubmit} submitText="Thêm mới" />
    </div>
  )
}
