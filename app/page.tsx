export default function Home() {
  return (
    <main style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      justifyContent: 'center', 
      alignItems: 'center',
      padding: '2rem',
      background: 'linear-gradient(to bottom, #0f172a, #1e293b)',
      color: 'white'
    }}>
      <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>
        Welcome to DataSec App
      </h1>
      <p style={{ fontSize: '1.25rem', opacity: 0.8 }}>
        Built with Next.js and TypeScript
      </p>
      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <a 
          href="https://nextjs.org/docs" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{
            padding: '0.75rem 1.5rem',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.2)'
          }}
        >
          Documentation
        </a>
      </div>
    </main>
  )
}
