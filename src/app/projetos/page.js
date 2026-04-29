export const metadata = {
  title: "Projetos | Meu Portfólio",
  description: "Meus melhores trabalhos e estudos",
};

const projetos = [
  {
    id: 1,
    title: "Resonance Frontend",
    description: "Interface para o aplicativo Resonance, desenvolvida em Java e Kotlin. Fácil e acessível a todos, o Resonance chegou para inovar e ajudar as pessoas a iniciarem suas carreiras na música.",
    tags: ["Java", "Kotlin", "Android Studio"],
    link: "https://github.com/gabrielEFagundes/resonance-frontend"
  },
  {
    id: 2,
    title: "Ultimate Pygame Repository",
    description: "Coletânea de minigames em Python usando Pygame, incluindo desde clones de Wordle até um FPS estilo Doom com raycasting 2.5D. Focado em aprendizado e experimentação, o repositório reúne projetos completos para estudar mecânicas de jogo, lógica, gráficos e matemática aplicada.",
    tags: ["Python", "Pygame"],
    link: "https://github.com/EduardoDias1902/UltimatePygameRepository.git"
  },
  {
    id: 3,
    title: "Pedra, Papel e Tesoura 4K",
    description: "Um projeto simples e visualmente aprimorado do clássico jogo Pedra, Papel e Tesoura, desenvolvido com foco em interface moderna e experiência do usuário. O sistema traz uma versão interativa do jogo tradicional, possivelmente com elementos gráficos em alta resolução (4K), animações e lógica de decisão automatizada para partidas contra o computador.",
    tags: ["Kotlin", "Android Studio"],
    link: "https://github.com/Matheus089107/PedraPapelTesoura4K"
  },
  {
    id: 4,
    title: "API de Pagamentos",
    description: "Microsserviço de alta disponibilidade para processamento de transações financeiras e conciliação bancária.",
    tags: ["Node.js", "TypeScript", "PostgreSQL", "Docker"],
    link: "#"
  }
];

export default function Projetos() {
  return (
    <main style={{ paddingBottom: '100px' }}>
      <div className="animate-fade-in">
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '16px', letterSpacing: '-0.02em' }}>
          Meus Projetos
        </h1>
        <p style={{ color: '#a1a1aa', fontSize: '1.1rem', marginBottom: '48px', maxWidth: '600px' }}>
          Uma seleção dos trabalhos mais recentes e desafiadores que desenvolvi. 
          Cada projeto representa um aprendizado diferente na minha jornada.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
        gap: '24px' 
      }}>
        {projetos.map((projeto, index) => (
          <a 
            href={projeto.link}
            target="_blank"
            rel="noopener noreferrer"
            key={projeto.id} 
            className={`glass project-card animate-fade-in delay-${(index % 3 + 1) * 100}`}
            style={{ 
              padding: '32px', 
              display: 'flex', 
              flexDirection: 'column'
            }}
          >
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '8px', 
              backgroundColor: 'var(--accent-glow)', 
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '24px'
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            
            <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '12px' }}>
              {projeto.title}
            </h3>
            
            <p style={{ color: '#a1a1aa', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '24px', flexGrow: 1 }}>
              {projeto.description}
            </p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: 'auto' }}>
              {projeto.tags.map(tag => (
                <span 
                  key={tag} 
                  style={{ 
                    fontSize: '0.75rem', 
                    padding: '4px 12px', 
                    backgroundColor: 'rgba(255,255,255,0.05)', 
                    borderRadius: '20px',
                    color: '#d4d4d8',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
