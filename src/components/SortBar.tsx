
export type SortKey = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc'
export default function SortBar({ value, onChange }: { value: SortKey; onChange: (v: SortKey)=>void }) {
  return (
    <select className="select" value={value} onChange={(e)=>onChange(e.target.value as SortKey)}>
      <option value="name-asc">Tên A → Z</option>
      <option value="name-desc">Tên Z → A</option>
      <option value="price-asc">Giá thấp → cao</option>
      <option value="price-desc">Giá cao → thấp</option>
    </select>
  )
}
