import React, { useState } from 'react';
import { loginService } from '../services/loginServices';
import logo from '../assets/logocanuflada.jpg';

export default function Cadastro({ onVoltarHome, onVoltarLogin, onCadastroSucesso }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [turma, setTurma] = useState('');
  const [erro, setErro] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErro('');
    setMensagem('');
    setEnviando(true);

    try {
      await loginService.cadastrar({ nome, email, senha, turma });
      setMensagem('Cadastro realizado com sucesso! Agora você pode entrar.');
      setSenha('');
      setTimeout(() => onCadastroSucesso?.(), 700);
    } catch (err) {
      const dados = err.response?.data;
      const mensagemServidor = typeof dados === 'string' ? dados : dados?.message;

      if (mensagemServidor) {
        setErro(mensagemServidor);
      } else if (!err.response) {
        setErro(
          'Não foi possível conectar à API do SGT. Confira se o Backend está iniciado e se o endereço do sistema está acessível pela rede.'
        );
      } else {
        setErro(`O cadastro não foi concluído (HTTP ${err.response.status}). Confira os dados e tente novamente.`);
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main id="conteudo-principal" className="auth-page" aria-labelledby="cadastro-titulo">
      <button type="button" className="auth-home-link" onClick={onVoltarHome}>← Voltar para a página inicial</button>
      <section className="auth-brand-panel">
        <img className="auth-brand-logo" src={logo} alt="SGT - Sistema de Gestão de Tarefas" />

        <div className="auth-brand-copy">
          <span className="home-kicker light">Comece sua organização</span>
          <h1>Tenha sua rotina escolar em um só lugar.</h1>
          <p>Cadastre-se para acompanhar tarefas, prazos e seu desempenho acadêmico.</p>
          <ul className="auth-benefits">
            <li>Organize suas tarefas e prioridades</li>
            <li>Acompanhe seus prazos</li>
            <li>Visualize seu progresso</li>
          </ul>
        </div>
        <small>SGT • Sistema de Gestão de Tarefas</small>
      </section>

      <section className="auth-form-panel">
        <div className="auth-card">
          <button type="button" className="sgt-button sgt-button--ghost sgt-button--small cadastro-back" onClick={onVoltarLogin}>← Voltar para o login</button>
          <div className="auth-heading">
            <h2 id="cadastro-titulo">Criar sua conta</h2>
            <p>Preencha seus dados para começar.</p>
          </div>

          {mensagem && <div className="form-message success" role="status" aria-live="polite">{mensagem}</div>}
          {erro && <div className="form-message error" role="alert" aria-live="assertive">{erro}</div>}

          <form onSubmit={handleSubmit}>
            <label className="sgt-field"><span className="sgt-label">Nome completo</span><input className="sgt-control" id="cadastro-nome" name="nome" autoComplete="name" type="text" value={nome} onChange={(e) => setNome(e.target.value)} required /></label>
            <label className="sgt-field"><span className="sgt-label">E-mail</span><input className="sgt-control" id="cadastro-email" name="email" autoComplete="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
            <label className="sgt-field"><span className="sgt-label">Turma</span><input className="sgt-control" id="cadastro-turma" name="turma" type="text" value={turma} onChange={(e) => setTurma(e.target.value)} placeholder="Ex.: 3º C" required /></label>
            <label className="sgt-field"><span className="sgt-label">Senha</span><input className="sgt-control" id="cadastro-senha" name="senha" autoComplete="new-password" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} minLength={6} required /></label>
            <button className="sgt-button sgt-button--primary sgt-button--full" type="submit" disabled={enviando} aria-busy={enviando}>{enviando ? 'Criando conta...' : 'Criar conta'}</button>
          </form>

          <p className="auth-switch">Já possui uma conta? <button type="button" className="sgt-button sgt-button--ghost sgt-button--small" onClick={onVoltarLogin}>Entrar</button></p>
        </div>
      </section>
    </main>
  );
}
