
type Props = { page: number; totalPages: number; onPage: (p:number)=>void }
export default function Pagination({ page, totalPages, onPage }: Props) {
  const pages = Array.from({length: totalPages}, (_,i)=>i+1)
  return (
    <div className="pagination">
      <button className="btn" onClick={()=>onPage(Math.max(1, page-1))} disabled={page===1}>Previous</button>
      {pages.map(p => (
        <button key={p} className={`page ${p===page?'active':''}`} onClick={()=>onPage(p)}>{p}</button>
      ))}
      <button className="btn" onClick={()=>onPage(Math.min(totalPages, page+1))} disabled={page===totalPages}>Next</button>
    </div>
  )
}
