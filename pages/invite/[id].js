import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
export default function Invite(){
  const router = useRouter()
  const {id} = router.query
  const [data, setData] = useState(null)
  useEffect(()=>{
    if(!id) return
    fetch('/api/invite/'+id).then(r=>r.json()).then(setData)
  },[id])
  if(!data) return <div style={{padding:20}}>Loading...</div>
  return (
    <div style={{fontFamily:'sans-serif', padding:20}}>
      <h1>{data.groom} &amp; {data.bride}</h1>
      <p>{data.date} {data.time}</p>
      <p>{data.venue}</p>
      <p>{data.message}</p>
      <a href={'/api/invite/'+id+'/pass'}>Add to Apple Wallet (download .pkpass)</a>
    </div>
  )
}
