export default function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
        Netra
      </h1>
      <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: 0.8 }}>
        Your Vedic astrology (Jyotish) birth chart, calculated with precision.
      </p>
      <a href="/chart" className="btn">
        Generate Your Chart
      </a>
      <p style={{ marginTop: '3rem', fontSize: '0.9rem', opacity: 0.6 }}>
        Sign in with Google or Facebook to save your charts.
      </p>
    </div>
  );
}
