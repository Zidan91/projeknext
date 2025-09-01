import Image from "next/image";

export default function TentangPage() {
  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#333', fontSize: '2.5rem', marginBottom: '2rem' }}>Tentang Saya</h1>

      {/* Foto Profil */}
      <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
        <Image
          src="/profil.jpg"
          alt="Foto Profil"
          width={180}
          height={180}
          style={{
            borderRadius: '50%',
            objectFit: 'cover',
            border: '5px solid white',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
          }}
        />
      </div>

     
     

      <div style={{ marginTop: '2rem', textAlign: 'left', background: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: 'black', marginBottom: '1rem' }}>Biodata</h2>
        <p style={{ color: 'black' }}><strong>Nama:</strong> Aulia Muchti Zidan</p>
        <p style={{ color: 'black' }}><strong>Sekolah:</strong> SMKN 8 MALANG</p>
        <p style={{ color: 'black' }}><strong>Jurusan:</strong> RPL</p>
      </div>

 
 

      <div style={{ marginTop: '2rem', textAlign: 'left', background: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: 'black', marginBottom: '1rem' }}>Motivasi Belajar Coding</h2>
        <p style={{ color: 'black' }}>
          Saya ingin mencoba hal baru dalam hidup saya,dan juga sekalian belajar 
          bagaimana dunia pemograman berjalan.
        </p>
      </div>
    </main>
  );
}
