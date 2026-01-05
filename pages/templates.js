import Link from 'next/link'
export default function Templates(){
  return (
    <div style={{fontFamily:'sans-serif', padding:20}}>
      <h2>Choose a template</h2>
      <ul>
        <li><Link href='/create?template=elegant'>Elegant Gold</Link></li>
        <li><Link href='/create?template=modern'>Modern Minimal</Link></li>
        <li><Link href='/create?template=boarding'>Boarding Love Pass</Link></li>
      </ul>
    </div>
  )
}
