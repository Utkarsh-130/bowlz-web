import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main style={{ padding: '4rem 2rem', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', margin: '0 0 1rem 0' }}>Welcome to 🥣 Bowlz</h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>Your favorite meals, delivered fresh and fast.</p>
      </header>

      <section style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
        <div className="glass-card" style={{ border: '1px solid #eaeaea', padding: '2rem', borderRadius: '12px', width: '300px' }}>
          <h2>For Foodies</h2>
          <p style={{ marginBottom: '1.5rem', color: '#555' }}>Order from the best restaurants in town.</p>
          <Link to="/user-login" className="btn-primary" style={{ display: 'block', textDecoration: 'none', padding: '0.75rem', background: '#ff4757', color: 'white', borderRadius: '8px' }}>
            Order Now
          </Link>
        </div>
        
        <div className="glass-card" style={{ border: '1px solid #eaeaea', padding: '2rem', borderRadius: '12px', width: '300px' }}>
          <h2>For Partners</h2>
          <p style={{ marginBottom: '1.5rem', color: '#555' }}>Grow your business with our delivery network.</p>
          <Link to="/partner-login" className="btn-primary" style={{ display: 'block', textDecoration: 'none', padding: '0.75rem', background: '#2f3542', color: 'white', borderRadius: '8px' }}>
            Partner Dashboard
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Home