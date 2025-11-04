import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Browse Content: Horse',
  description: 'Search and explore horse-related knowledge powered by Wikipedia',
  metadataBase: new URL('https://agentic-c308a4ea.vercel.app'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <div className="brand">
              <span className="brand-badge">??</span>
              <span className="brand-title">Browse Content: Horse</span>
            </div>
            <a className="link" href="https://en.wikipedia.org/wiki/Horse" target="_blank" rel="noreferrer">About Horses ?</a>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
