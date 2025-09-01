import Link from "next/link";

export default function Navbar() {
  return (
    <header style={{ padding: '1rem', borderBottom: '1px solid #ccc', marginBottom: '2rem' }}>
      <nav style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
        <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</Link>
        <Link href="/tentang" style={{ textDecoration: 'none', color: 'inherit' }}>About</Link>
        <Link href="/project" style={{ textDecoration: 'none', color: 'inherit' }}>Projects</Link>
        <Link href="/skill" style={{ textDecoration: 'none', color: 'inherit' }}>Skills</Link>
        <Link href="/contact" style={{ textDecoration: 'none', color: 'inherit' }}>Contact</Link>
      </nav>
    </header>
  );
}
