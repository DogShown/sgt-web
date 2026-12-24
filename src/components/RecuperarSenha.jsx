import React, { useState } from 'react';
import { loginService } from '../services/loginServices';
import logo from '../assets/logocanuflada.jpg';

export default function RecuperarSenha({ onVoltarLogin, onVoltarHome }) {
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErro('');
    setMensagem('');
    setEnviando(true);
    try {
      const response = await loginService.solicitarRecuperacao(email);
      setMensagem(response.message || 'Se existir uma conta ativa associada a esse e-mail, enviaremos as instruções de recuperação.');
    } catch {
      setErro('Não foi possível processar a solicitação agora. Tente novamente mais tarde.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main id="conteudo-principal" className="auth-page" aria-labelledby="recuperar-titulo">
      <button type="button" className="auth-home-link" onClick={onVoltarHome}>← Voltar para a página inicial</button>
      <section className="auth-brand-panel">
        <img className="auth-brand-logo" src={logo} alt="SGT - Sistema de Gestão de Tarefas" />
        <div className="auth-brand-copy">
          <span className="home-kicker light">Acesso à sua conta</span>
          <h1>Vamos recuperar seu acesso.</h1>
          <p>Informe o e-mail cadastrado e enviaremos as instruções para criar uma nova senha.</p>
        </div>
        <small>SGT • Sistema de Gestão de Tarefas</small>
      </section>
      <section className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-heading">
            <h2 id="recuperar-titulo">Esqueceu sua senha?</h2>
            <p>Digite o e-mail associado à sua conta SGT.</p>
          </div>
          {erro && <div className="form-message error" role="alert">{erro}</div>}
          {mensagem ? (
            <div className="form-message success" role="status" aria-live="polite">{mensagem}</div>
          ) : (
            <form onSubmit={handleSubmit} aria-busy={enviando}>
              <label className="form-field">
                <span>E-mail</span>
                <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
              </label>
              <button className="btn-primary btn-full" type="submit" disabled={enviando}>
                {enviando ? 'Enviando...' : 'Enviar instruções'}
              </button>
            </form>
          )}
          <p className="auth-switch">
            Lembrou sua senha? <button type="button" onClick={onVoltarLogin}>Voltar para entrar</button>
          </p>
        </div>
      </section>
    </main>
  );
}
