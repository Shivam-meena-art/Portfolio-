// components/Navbar.js
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem'
    }}>
      <div>
        <Link href="/"><b>T.</b></Link>
      </div>
      <div>
        <Link href="/projects" style={{marginRight: "1rem"}}>Articles</Link>
        <Link href="/contact">Contact me</Link>
      </div>
    </nav>
  );
}
