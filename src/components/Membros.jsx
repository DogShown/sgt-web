const members = [
  { number: '01', name: 'Antônio Nunes da Silva', rm: '99080', role: 'Desenvolvimento' },
  { number: '04', name: 'Deryk Henry dos Santos Silva', rm: '99760', role: 'Desenvolvimento' },
  { number: '05', name: 'Eloá Raquel Pereira Silva', rm: '95281', role: 'Desenvolvimento' },
  { number: '06', name: 'Ester Beserra dos Santos', rm: '99877', role: 'Desenvolvimento' },
  { number: '07', name: 'Ewerton Vagner da Silva', rm: '99750', role: 'Product Owner' },
  { number: '28', name: 'Stephany dos Santos Bandeira', rm: '100423', role: 'Scrum Master' },
];

export default function Membros({ onVoltar }) {
  return (
    <main className="members-page">
      <header className="members-page-header">
        <button type="button" className="members-back" onClick={onVoltar}>← Voltar à página inicial</button>
        <span className="members-brand">SGT</span>
      </header>
      <section className="members-page-content" aria-labelledby="members-page-title">
        <span className="landing-section-eyebrow">QUEM ESTÁ POR TRÁS DO PROJETO</span>
        <h1 id="members-page-title">Conheça nossos membros.</h1>
        <p className="members-page-description">O SGT foi desenvolvido em equipe, reunindo diferentes responsabilidades para transformar uma ideia em uma ferramenta de organização acadêmica.</p>
        <div className="members-project-meta"><span>Projeto SGT — Sistema de Gerenciamento de Tarefas</span><span>Turma INF2GM <i /> Grupo 2</span></div>
        <div className="members-page-grid">
          {members.map((member, index) => (
            <article className="landing-member" key={member.rm} style={{ "--member-index": index }}>
              <span className="landing-member-number">{member.number}</span>
              <div className="landing-member-avatar" aria-hidden="true">{member.name.split(" ").slice(0, 2).map(part => part[0]).join("")}</div>
              <div className="landing-member-info"><h2>{member.name}</h2><span>RM: {member.rm}</span></div>
              <span className={member.role === "Desenvolvimento" ? "landing-member-role" : "landing-member-role is-special"}>{member.role}</span>
            </article>
          ))}
        </div>
      </section>
      <footer className="members-page-footer">SGT <span>Organize sua rotina de estudos.</span></footer>
    </main>
  );
}
