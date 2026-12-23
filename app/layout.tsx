import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Netra — Jyotish Birth Charts',
  description: 'Generate precise Vedic astrology (Jyotish) birth charts from your birth details.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container header-inner">
            <a href="/" className="logo-link">
              <img src="/logo.svg" alt="Netra" className="logo-icon" />
              Netra
            </a>
            <nav>
              <a href="/chart">Create Chart</a>
              <a href="/api/auth/signin">Sign In</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
