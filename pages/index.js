import Link from 'next/link'
export default function Home(){
  return (
    <div style={{fontFamily:'sans-serif', padding:20}}>
      <h1>Welcome to SoulPass - Wedding Invitations</h1>
      <p>Create romantic Apple Wallet invitations for your wedding.</p>
      <p><Link href='/templates'>Choose a Template</Link></p>
      <p><Link href='/admin'>Admin (demo)</Link></p>
    </div>
  )
}
