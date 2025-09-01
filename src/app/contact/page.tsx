"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Form submitted! Check console for data.");
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh', color: 'white' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '1rem' }}>Contact Me</h1>
      <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '2rem' }}>Anda bisa menghubungi saya melalui kontak/platform dibawah ini</p>
      <div style={{ marginTop: '2rem', textAlign: 'center', background: 'rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}>
        <p><strong>Email:</strong> muchtizidane@gmail.com</p>
        <p><strong>Phone:</strong> 085719036469</p>
        <div style={{ marginTop: '1rem' }}>
          <a href="https://www.instagram.com/zidanbukannjidan/?next=%2F" target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'none', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.2)', borderRadius: '5px', marginRight: '1rem' }}>Instagram</a>
        </div>
      </div>

      <div style={{ marginTop: '2rem', background: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', color: '#333' }}>
        <h2 style={{ marginBottom: '1rem' }}>Send a Message</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '5px', fontSize: '1rem' }}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '5px', fontSize: '1rem' }}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            style={{ padding: '0.75rem', border: '1px solid #ccc', borderRadius: '5px', fontSize: '1rem', resize: 'vertical' }}
            required
          />
          <button type="submit" style={{ padding: '0.75rem', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '5px', fontSize: '1rem', cursor: 'pointer', transition: 'background-color 0.3s ease' }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#0056b3'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#0070f3'}
          >Send Message</button>
        </form>
      </div>
    </main>
  );
}
