
import { useMemo, useState } from 'react'
import { useProducts } from '@/context/ProductContext'
import ProductCard from '@/components/ProductCard'
import SearchBar from '@/components/SearchBar'
import Filter from '@/components/Filter'
import Pagination from '@/components/Pagination'
import SortBar, { SortKey } from '@/components/SortBar'
import { DanhMuc } from '@/types'

const PAGE_SIZE = 6

export default function Home() {
  const { state } = useProducts()
  const [q, setQ] = useState('')
  const [danhMuc, setDanhMuc] = useState<'' | DanhMuc>('')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState<SortKey>('name-asc')

  const filtered = useMemo(() => {
    let arr = state.products.slice()
    if (q.trim()) {
      const s = q.trim().toLowerCase()
      arr = arr.filter(p => p.ten.toLowerCase().includes(s))
    }
    if (danhMuc) arr = arr.filter(p => p.danhMuc === danhMuc)
    const minV = min ? Number(min) : undefined
    const maxV = max ? Number(max) : undefined
    if (minV !== undefined) arr = arr.filter(p => p.gia >= minV)
    if (maxV !== undefined) arr = arr.filter(p => p.gia <= maxV)

    switch (sort) {
      case 'name-asc': arr.sort((a,b)=>a.ten.localeCompare(b.ten)); break
      case 'name-desc': arr.sort((a,b)=>b.ten.localeCompare(a.ten)); break
      case 'price-asc': arr.sort((a,b)=>a.gia - b.gia); break
      case 'price-desc': arr.sort((a,b)=>b.gia - a.gia); break
    }
    return arr
  }, [state.products, q, danhMuc, min, max, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * PAGE_SIZE
  const pageItems = filtered.slice(start, start + PAGE_SIZE)

  function clearFilters() { setDanhMuc(''); setMin(''); setMax('') }

  return (
    <div className="container">
      <div className="row between" style={{marginBottom:12}}>
        <h2 style={{margin:0}}>Danh sách sản phẩm</h2>
        <div className="muted">Tổng: <b>{filtered.length}</b> • Trang <b>{currentPage}</b>/<b>{totalPages}</b></div>
      </div>

      <div className="row wrap" style={{gap:12, marginBottom:12}}>
        <SearchBar q={q} onChange={(v)=>{ setQ(v); setPage(1) }} />
        <Filter
          danhMuc={danhMuc} onDanhMuc={(v)=>{ setDanhMuc(v); setPage(1) }}
          min={min} max={max} onMin={(v)=>{ setMin(v); setPage(1) }} onMax={(v)=>{ setMax(v); setPage(1) }}
          onClear={clearFilters}
        />
        <SortBar value={sort} onChange={(v)=>{ setSort(v); setPage(1) }} />
      </div>

      {pageItems.length === 0 ? (
        <div className="card">Không có sản phẩm phù hợp bộ lọc.</div>
      ) : (
        <div className="grid">
          {pageItems.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      )}

      <Pagination page={currentPage} totalPages={totalPages} onPage={setPage} />
    </div>
  )
}
