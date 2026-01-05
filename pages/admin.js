import { useEffect, useState } from 'react'
export default function Admin(){
  const [list, setList] = useState([])
  useEffect(()=>{ fetch('/api/orders').then(r=>r.json()).then(setList) },[])
  return (
    <div style={{fontFamily:'sans-serif', padding:20}}>
      <h2>Admin - Invitations</h2>
      <ul>
        {list.map(it=>(
          <li key={it.id}>{it.id} - {it.groom} &amp; {it.bride} - <a href={'/invite/'+it.id}>View</a></li>
        ))}
      </ul>
    </div>
  )
}
