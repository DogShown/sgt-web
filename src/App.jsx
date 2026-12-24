import { useEffect, useState } from 'react';
import Login from './components/Login';
import RecuperarSenha from './components/RecuperarSenha';
import RedefinirSenha from './components/RedefinirSenha';
import Cadastro from './components/Cadastro';
import Home from './components/Home';
import Membros from './components/Membros';
import Dashboard from './components/Dashboard';
import GerenciadorTarefas from './components/GerenciadorTarefas';
import Notificacoes from './components/Notificacoes';
import Perfil from './components/Perfil';
import api from './services/api';
import logo from './assets/logo.jpg';

function ThemeToggle({ tema, onToggle, className = '' }) {
  const escuro = tema === 'escuro';

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={onToggle}
      aria-label={escuro ? 'Ativar tema claro' : 'Ativar tema escuro'}
      aria-pressed={escuro}
      title={escuro ? 'Tema claro' : 'Tema escuro'}
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-symbol theme-toggle-sun">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3.5" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
        </span>
        <span className="theme-toggle-symbol theme-toggle-moon">
          <svg viewBox="0 0 24 24" fill="none"><path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" /></svg>
        </span>
        <span className="theme-toggle-thumb" />
      </span>
      <span className="theme-toggle-label">{escuro ? 'Escuro' : 'Claro'}</span>
    </button>
  );
}

const titulosAbas = {
  dashboard: 'Visão geral',
  tarefas: 'Minhas tarefas',
  notificacoes: 'Central de notificações',
  perfil: 'Meu perfil'
};

export default function App() {
  const [usuarioLogado, setUsuarioLogado] = useState(null);
  const [tokenRecuperacao] = useState(() => new URLSearchParams(window.location.search).get('recuperar') || '');
  const [telaPublica, setTelaPublica] = useState(() => tokenRecuperacao ? 'redefinir-senha' : 'home');
  const [abaAtiva, setAbaAtiva] = useState('dashboard');
  const [verificandoSessao, setVerificandoSessao] = useState(true);
  const [tema, setTema] = useState(() => localStorage.getItem('sgt_theme') || 'escuro');

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    localStorage.setItem('sgt_theme', tema);
  }, [tema]);

  const alternarTema = () => {
    setTema((temaAtual) => temaAtual === 'escuro' ? 'claro' : 'escuro');
  };

  useEffect(() => {
    const verificarSessao = async () => {
      if (tokenRecuperacao) {
        setVerificandoSessao(false);
        return;
      }

      const token = sessionStorage.getItem('sgt_token') || localStorage.getItem('sgt_token');
      if (!token) {
        setVerificandoSessao(false);
        return;
      }

      try {
        const response = await api.get('/auth/me');
        const usuario = response.data;
        localStorage.setItem('sgt_user', JSON.stringify({
          id: usuario.id, nome: usuario.nome, email: usuario.email, turma: usuario.turma
        }));
        setUsuarioLogado(usuario);
      } catch {
        localStorage.removeItem('sgt_token');
        localStorage.removeItem('sgt_user');
      } finally {
        setVerificandoSessao(false);
      }
    };

    verificarSessao();
  }, []);

  const handleLoginSucesso = () => {
    const user = sessionStorage.getItem('sgt_user') || localStorage.getItem('sgt_user');
    if (user) setUsuarioLogado(JSON.parse(user));
  };

  const handleUsuarioAtualizado = (usuarioAtualizado) => {
    const armazenamento = sessionStorage.getItem('sgt_token') ? sessionStorage : localStorage;
    armazenamento.setItem('sgt_user', JSON.stringify(usuarioAtualizado));
    setUsuarioLogado(usuarioAtualizado);
  };

  const handleLogout = () => {
    localStorage.removeItem('sgt_token');
    localStorage.removeItem('sgt_user');
    sessionStorage.removeItem('sgt_token');
    sessionStorage.removeItem('sgt_user');
    setUsuarioLogado(null);
    setAbaAtiva('dashboard');
    setTelaPublica('home');
  };

  if (verificandoSessao) {
    return (
      <div className="session-loading">
        <div className="session-loader-card" role="status" aria-live="polite">
          <div className="session-loader-logo"><img src={logo} alt="" /></div>
          <strong>SGT</strong>
          <span>Preparando seu espaço...</span>
          <div className="session-loader-dots" aria-hidden="true"><i /><i /><i /></div>
        </div>
      </div>
    );
  }

  const screenKey = usuarioLogado
    ? `private-${abaAtiva}`
    : `public-${telaPublica}`;

  if (!usuarioLogado) {
    return (
      <div className="screen-transition" key={screenKey}>
        {telaPublica !== 'home' && (
          <ThemeToggle className="theme-toggle-public" tema={tema} onToggle={alternarTema} />
        )}

        {telaPublica === 'login' && (
          <Login
            onLoginSucesso={handleLoginSucesso}
            onCadastro={() => setTelaPublica('cadastro')}
            onVoltarHome={() => setTelaPublica('home')}
            onEsqueciSenha={() => setTelaPublica('recuperar-senha')}
          />
        )}

        {telaPublica === 'recuperar-senha' && (
          <RecuperarSenha
            onVoltarLogin={() => setTelaPublica('login')}
            onVoltarHome={() => setTelaPublica('home')}
          />
        )}

        {telaPublica === 'redefinir-senha' && (
          <RedefinirSenha
            token={tokenRecuperacao}
            onVoltarLogin={() => setTelaPublica('login')}
            onVoltarHome={() => setTelaPublica('home')}
          />
        )}

        {telaPublica === 'cadastro' && (
          <Cadastro
            onVoltarHome={() => setTelaPublica('home')}
            onVoltarLogin={() => setTelaPublica('login')}
            onCadastroSucesso={() => setTelaPublica('login')}
          />
        )}

        {telaPublica === 'membros' && (
          <Membros onVoltar={() => setTelaPublica('home')} />
        )}

        {telaPublica === 'home' && (
          <Home
            onLogin={() => setTelaPublica('login')}
            onCadastro={() => setTelaPublica('cadastro')}
            onMembers={() => setTelaPublica('membros')}
            themeToggle={<ThemeToggle className="landing-theme-toggle" tema={tema} onToggle={alternarTema} />}
          />
        )}
      </div>
    );
  }

  const iniciais = (usuarioLogado.nome || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
    .toUpperCase();

  return (
    <div className="screen-transition" key={screenKey}>
      <div className="app-container">
        <aside className="sidebar" aria-label="Barra lateral do SGT">
          <div>
            <div className="sidebar-header"><img className="sidebar-brand-logo" src={logo} alt="" /><span className="sidebar-brand-name">SGT</span></div>
            <nav aria-label="Navegação principal">
              <ul className="sidebar-menu">
                <li className={abaAtiva === 'dashboard' ? 'active' : ''}>
                  <button type="button" aria-current={abaAtiva === 'dashboard' ? 'page' : undefined} onClick={() => setAbaAtiva('dashboard')}><span>Visão geral</span></button>
                </li>
                <li className={abaAtiva === 'tarefas' ? 'active' : ''}>
                  <button type="button" aria-current={abaAtiva === 'tarefas' ? 'page' : undefined} onClick={() => setAbaAtiva('tarefas')}><span>Tarefas</span></button>
                </li>
                <li className={abaAtiva === 'notificacoes' ? 'active' : ''}>
                  <button type="button" aria-current={abaAtiva === 'notificacoes' ? 'page' : undefined} onClick={() => setAbaAtiva('notificacoes')}><span>Notificações</span></button>
                </li>
                <li className={abaAtiva === 'perfil' ? 'active' : ''}>
                  <button type="button" aria-current={abaAtiva === 'perfil' ? 'page' : undefined} onClick={() => setAbaAtiva('perfil')}><span>Meu perfil</span></button>
                </li>
              </ul>
            </nav>
          </div>

          <div className="sidebar-user">
            <button type="button" className="sidebar-profile-button" onClick={() => setAbaAtiva('perfil')}>
              <span className="sidebar-avatar">{iniciais}</span>
              <span><small>Conta conectada</small><strong>{usuarioLogado.nome || 'Usuário'}</strong><em>{usuarioLogado.turma || 'Turma não definida'}</em></span>
            </button>
            <button onClick={handleLogout} className="logout-button" type="button">Sair da conta</button>
          </div>
        </aside>

        <main id="conteudo-principal" className="main-content">
          <header className="app-topbar">
            <span className="app-topbar-label">{titulosAbas[abaAtiva] || 'Área do estudante'}</span>
            <ThemeToggle className="landing-theme-toggle app-theme-toggle" tema={tema} onToggle={alternarTema} />
          </header>
          {abaAtiva === 'dashboard'
            ? <Dashboard onNavigateTasks={() => setAbaAtiva('tarefas')} />
            : abaAtiva === 'tarefas'
              ? <GerenciadorTarefas />
              : abaAtiva === 'notificacoes'
                ? <Notificacoes />
                : <Perfil usuario={usuarioLogado} onUsuarioAtualizado={handleUsuarioAtualizado} onContaExcluida={handleLogout} />}
        </main>
      </div>
    </div>
  );
}
