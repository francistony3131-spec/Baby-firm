import Link from 'next/link';
export default function Home(){ return (
  <div style={{maxWidth:800, margin:'40px auto', fontFamily:'Arial'}}>
    <h1>Baby firm</h1>
    <p>AI trading signals — payment required (OPAY / Bank transfer)</p>
    <p><Link href="/register">Register</Link> • <Link href="/login">Login</Link> • <Link href="/subscribe">Subscribe</Link></p>
  </div>
) }
