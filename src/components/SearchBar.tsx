
type Props = { q: string; onChange: (v:string)=>void }
export default function SearchBar({ q, onChange }: Props) {
  return (
    <input
      className="input"
      placeholder="Tìm theo tên (real-time) ..."
      value={q}
      onChange={(e)=>onChange(e.target.value)}
    />
  )
}
