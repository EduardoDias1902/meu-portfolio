import Link from "next/link";

export default function Home() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', textAlign: 'center' }}>
      
      <div className="animate-fade-in delay-100" style={{ maxWidth: '800px' }}>
        <p style={{ color: 'var(--accent-color)', fontWeight: '600', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.9rem' }}>
          Bem-vindo ao meu espaço criativo
        </p>
        
        <h1 style={{ fontSize: '4rem', fontWeight: '800', lineHeight: '1.1', marginBottom: '24px', letterSpacing: '-0.02em' }}>
          Construindo experiências digitais <span style={{ color: 'transparent', WebkitTextStroke: '1px var(--text-color)' }}>memoráveis.</span>
        </h1>
        
        <p style={{ fontSize: '1.2rem', color: '#a1a1aa', marginBottom: '40px', lineHeight: '1.6', maxWidth: '600px', margin: '0 auto 40px auto' }}>
          Sou um desenvolvedor focado em criar interfaces modernas, rápidas e acessíveis usando as melhores tecnologias do mercado.
        </p>
        
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link href="/projetos" className="btn-primary">
            Ver Meus Projetos
          </Link>
          <a href="mailto:[EMAIL_ADDRESS]" className="btn-secondary">
            Entrar em Contato
          </a>
        </div>
      </div>
    </main>
  );
}
