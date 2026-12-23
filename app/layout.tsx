import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Netra — Jyotish Birth Charts',
  description: 'Generate your Vedic astrology (Jyotish) birth chart',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header style={{ borderBottom: '1px solid #222', padding: '1rem 0' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <a href="/" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent)' }}>
              Netra
            </a>
            <nav>
              <a href="/chart" style={{ marginLeft: '1rem' }}>Create Chart</a>
              <a href="/api/auth/signin" style={{ marginLeft: '1rem' }}>Sign In</a>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
