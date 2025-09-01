import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main style={{ padding: '2rem', textAlign: 'center' }}>
      <Image
        src="/next.svg"
        alt="Profile Picture"
        width={150}
        height={150}
        style={{ borderRadius: '50%', marginBottom: '1rem' }}
      />
      <h1>Portofolio Zidan</h1>
      <p>Portofolio Sederhana</p>
      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
        <Link href="/tentang" style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>About</Link>
        <Link href="/project" style={{ padding: '0.5rem 1rem', backgroundColor: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>Projects</Link>
      </div>
    </main>
  );
}
