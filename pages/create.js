import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Create(){
  const [form, setForm] = useState({groom:'',bride:'',date:'',time:'',venue:'',message:''})
  const router = useRouter()
  async function submit(e){
    e.preventDefault()
    const res = await fetch('/api/orders', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(form)
    })
    const data = await res.json()
    router.push('/invite/'+data.id)
  }
  return (
    <div style={{fontFamily:'sans-serif', padding:20}}>
      <h2>Create Invitation</h2>
      <form onSubmit={submit}>
        <input placeholder='Groom Name' value={form.groom} onChange={e=>setForm({...form,groom:e.target.value})} /><br/>
        <input placeholder='Bride Name' value={form.bride} onChange={e=>setForm({...form,bride:e.target.value})} /><br/>
        <input type='date' value={form.date} onChange={e=>setForm({...form,date:e.target.value})} /><br/>
        <input type='time' value={form.time} onChange={e=>setForm({...form,time:e.target.value})} /><br/>
        <input placeholder='Venue' value={form.venue} onChange={e=>setForm({...form,venue:e.target.value})} /><br/>
        <textarea placeholder='Custom message' value={form.message} onChange={e=>setForm({...form,message:e.target.value})} /><br/>
        <button type='submit'>Create Invitation</button>
      </form>
    </div>
  )
}
