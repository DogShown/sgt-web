import logo from '../assets/logo.jpg';

const previewTasks = [
  { title: 'Revisar conteúdo de matemática', meta: 'Hoje · 14:30', status: 'Concluída', state: 'done' },
  { title: 'Finalizar atividade de programação', meta: 'Amanhã · 18:00', status: 'Em andamento', state: 'progress' },
  { title: 'Preparar trabalho em grupo', meta: 'Sexta-feira', status: 'Pendente', state: 'pending' },
];

const members = [
  { number: '01', name: 'Antônio Nunes da Silva', rm: '99080', role: 'Desenvolvimento' },
  { number: '04', name: 'Deryk Henry dos Santos Silva', rm: '99760', role: 'Desenvolvimento' },
  { number: '05', name: 'Eloá Raquel Pereira Silva', rm: '95281', role: 'Desenvolvimento' },
  { number: '06', name: 'Ester Beserra dos Santos', rm: '99877', role: 'Desenvolvimento' },
  { number: '07', name: 'Ewerton Vagner da Silva', rm: '99750', role: 'Product Owner' },
  { number: '28', name: 'Stephany dos Santos Bandeira', rm: '100423', role: 'Scrum Master' },
];
export default function Home({ onLogin, onCadastro, themeToggle }) {
  return (
    <main id="conteudo-principal" className="home-page landing-page">
      <section className="landing-hero">
        <header className="landing-header">
          <a className="landing-brand" href="#inicio" aria-label="SGT — página inicial">
            <img className="landing-brand-logo" src={logo} alt="" />
            <span className="landing-brand-copy"><strong>SGT</strong><small>Gestão da sua rotina acadêmica</small></span>
          </a>
          <nav className="landing-header-actions" aria-label="Navegação principal"><a className="landing-team-nav" href="#membros">Nossa equipe</a>{themeToggle}<button type="button" className="btn-outline landing-login" onClick={onLogin}>Entrar</button></nav>
        </header>
        <div className="landing-hero-layout" id="inicio">
          <div className="landing-content">
            <span className="landing-kicker"><span aria-hidden="true" /> ORGANIZAÇÃO ACADÊMICA</span>
            <h1>Sua rotina.<span>Seu ritmo. Seu controle.</span></h1>
            <p>Organize suas tarefas, acompanhe seus prazos e tenha uma visão mais clara da sua jornada acadêmica em um só lugar.</p>
            <div className="landing-actions">
              <button type="button" className="btn-primary landing-signup" onClick={onCadastro}>Criar minha conta <span aria-hidden="true">→</span></button>
              <button type="button" className="btn-outline landing-existing-account" onClick={onLogin}>Já tenho uma conta</button>
            </div>
            <div className="landing-trust-note"><span className="landing-trust-mark" aria-hidden="true">✓</span><span>Um espaço único para planejar, acompanhar e evoluir.</span></div>
          </div>
          <div className="landing-product-visual" aria-label="Prévia ilustrativa do sistema SGT">
            <div className="landing-orbit landing-orbit-one" aria-hidden="true" /><div className="landing-orbit landing-orbit-two" aria-hidden="true" />
            <div className="landing-product-window">
              <div className="landing-window-topbar"><div className="landing-window-brand"><span /> SGT <small>/ Visão geral</small></div><div className="landing-window-controls" aria-hidden="true"><i /><i /><i /></div></div>
              <div className="landing-window-body">
                <div className="landing-preview-heading"><div><small>SEU ESPAÇO DE ORGANIZAÇÃO</small><strong>Visão geral</strong></div><span className="landing-preview-date">Esta semana</span></div>
                <div className="landing-preview-stats">
                  <div className="landing-preview-stat"><span>Tarefas totais</span><strong>08</strong><small>Na sua rotina</small></div>
                  <div className="landing-preview-stat is-highlight"><span>Concluídas</span><strong>05</strong><small>Bom progresso</small></div>
                  <div className="landing-preview-stat"><span>Em andamento</span><strong>03</strong><small>Continue assim</small></div>
                </div>
                <div className="landing-preview-task-panel"><div className="landing-preview-panel-heading"><strong>Atividades recentes</strong><span>Ver todas <b>↗</b></span></div>
                  <div className="landing-preview-task-list">
                    {previewTasks.map((task, index) => <div className={"landing-preview-task task-" + (index + 1)} key={task.title}><span className={task.state === 'done' ? 'landing-task-check is-done' : 'landing-task-check'} aria-hidden="true">{task.state === 'done' ? '✓' : ''}</span><span className="landing-task-copy"><strong>{task.title}</strong><small>{task.meta}</small></span><span className={'landing-task-status status-' + task.state}>{task.status}</span></div>)}
                  </div>
                </div>
                <div className="landing-preview-progress"><div><span>Progresso semanal</span><strong>68%</strong></div><span className="landing-progress-track"><i /></span></div>
              </div>
            </div>
            <div className="landing-float-card landing-float-frequency"><span className="landing-float-icon">◷</span><span><small>Frequência</small><strong>Acompanhamento</strong></span><b>↗</b></div>
            <div className="landing-float-card landing-float-notification"><span className="landing-notification-dot" /><span><small>Notificações</small><strong>Rotina atualizada</strong></span></div>
            <span className="landing-visual-accent landing-visual-accent-one" aria-hidden="true" /><span className="landing-visual-accent landing-visual-accent-two" aria-hidden="true" />
          </div>
        </div>
        <div className="landing-bottom-line"><span>PLANEJE COM CLAREZA</span><i /><span>ACOMPANHE SEU PROGRESSO</span><i /><span>EVOLUA NO SEU RITMO</span></div>
      </section>
      <section className="landing-features" aria-label="Recursos do SGT">
        <div className="landing-features-intro"><span>UM SISTEMA, VÁRIAS POSSIBILIDADES</span><h2>O que você precisa para manter sua rotina em movimento.</h2></div>
        <div className="landing-feature-list">
          <article className="landing-feature"><span className="landing-feature-icon">▤</span><div><h3>Tarefas organizadas</h3><p>Centralize atividades, prazos e etapas em um só lugar.</p></div><span className="landing-feature-arrow">↗</span></article>
          <article className="landing-feature"><span className="landing-feature-icon is-amber">◷</span><div><h3>Acompanhamento acadêmico</h3><p>Tenha mais clareza sobre sua frequência e seu progresso.</p></div><span className="landing-feature-arrow">↗</span></article>
          <article className="landing-feature"><span className="landing-feature-icon">◉</span><div><h3>Informações em um só lugar</h3><p>Acesse atualizações e informações importantes da sua rotina.</p></div><span className="landing-feature-arrow">↗</span></article>
        </div>
      </section>
            <section className="landing-team-section" id="membros" aria-labelledby="landing-team-title">
        <div className="landing-team-heading">
          <div><span className="landing-section-eyebrow">QUEM ESTÁ POR TRÁS DO PROJETO</span><h2 id="landing-team-title">Conheça nossos membros.</h2></div>
          <p>O SGT foi desenvolvido em equipe, reunindo diferentes responsabilidades para transformar uma ideia em uma ferramenta de organização acadêmica.</p>
        </div>
        <div className="landing-team-meta"><span>Projeto SGT — Sistema de Gerenciamento de Tarefas</span><span>Turma INF2GM <i /> Grupo 2</span></div>
        <div className="landing-team-grid">
          {members.map((member, index) => <article className="landing-member" key={member.rm} style={{ "--member-index": index }}>
            <span className="landing-member-number">{member.number}</span>
            <div className="landing-member-avatar" aria-hidden="true">{member.name.split(" ").slice(0, 2).map(part => part[0]).join("")}</div>
            <div className="landing-member-info"><h3>{member.name}</h3><span>RM: {member.rm}</span></div>
            <span className={member.role === "Desenvolvimento" ? "landing-member-role" : "landing-member-role is-special"}>{member.role}</span>
          </article>)}
        </div>
      </section>
      <footer className="landing-footer landing-new-footer"><span>SGT</span><span>Organize sua rotina de estudos.</span><button type="button" onClick={onLogin}>Entrar no sistema <b>→</b></button></footer>
    </main>
  );
}