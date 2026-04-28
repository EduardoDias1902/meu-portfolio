import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Meu Portfólio",
  description: "Portfólio de Desenvolvedor",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <div className="glow-bg"></div>
        <div className="container">
          <nav className="navbar animate-fade-in">
            <h1 style={{ fontWeight: 'bold', fontSize: '1.5rem', letterSpacing: '-0.05em' }}>
              Port<span style={{ color: 'var(--accent-color)' }}>fólio</span>
            </h1>
            <div className="nav-links">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/projetos" className="nav-link">Projetos</Link>
            </div>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}
