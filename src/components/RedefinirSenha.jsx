import React, { useState } from 'react';
import { loginService } from '../services/loginServices';
import logo from '../assets/logocanuflada.jpg';

export default function RedefinirSenha({ token, onVoltarLogin, onVoltarHome }) {
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErro('');
    setMensagem('');
    if (senha !== confirmacao) {
      setErro('As senhas não coincidem.');
      return;
    }
    if (senha.length < 8 || senha.length > 72) {
      setErro('A senha deve ter entre 8 e 72 caracteres.');
      return;
    }

    setEnviando(true);
    try {
      const response = await loginService.redefinirSenha(token, senha);
      setMensagem(response.message || 'Senha redefinida com sucesso. Agora você já pode entrar.');
      window.history.replaceState({}, document.title, window.location.pathname);
    } catch (error) {
      setErro(error.response?.data?.message || 'Este link é inválido, expirou ou já foi utilizado. Solicite uma nova recuperação.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main id="conteudo-principal" className="auth-page" aria-labelledby="redefinir-titulo">
      <button type="button" className="auth-home-link" onClick={onVoltarHome}>← Voltar para a página inicial</button>
      <section className="auth-brand-panel">
        <img className="auth-brand-logo" src={logo} alt="SGT - Sistema de Gestão de Tarefas" />
        <div className="auth-brand-copy">
          <span className="home-kicker light">Proteja sua conta</span>
          <h1>Uma nova senha para continuar.</h1>
          <p>Crie uma senha segura para voltar a organizar sua rotina no SGT.</p>
        </div>
        <small>SGT • Sistema de Gestão de Tarefas</small>
      </section>
      <section className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-heading">
            <h2 id="redefinir-titulo">Criar nova senha</h2>
            <p>Escolha uma senha com pelo menos 8 caracteres.</p>
          </div>
          {erro && <div className="form-message error" role="alert">{erro}</div>}
          {mensagem ? (
            <>
              <div className="form-message success" role="status" aria-live="polite">{mensagem}</div>
              <button className="btn-primary btn-full" type="button" onClick={onVoltarLogin}>Ir para entrar</button>
            </>
          ) : !token ? (
            <>
              <div className="form-message error" role="alert">O link de recuperação não contém um token válido.</div>
              <button className="btn-primary btn-full" type="button" onClick={onVoltarLogin}>Solicitar novo link</button>
            </>
          ) : (
            <form onSubmit={handleSubmit} aria-busy={enviando}>
              <label className="form-field">
                <span>Nova senha</span>
                <input type="password" value={senha} onChange={(event) => setSenha(event.target.value)} autoComplete="new-password" minLength={8} maxLength={72} required />
              </label>
              <label className="form-field">
                <span>Confirmar nova senha</span>
                <input type="password" value={confirmacao} onChange={(event) => setConfirmacao(event.target.value)} autoComplete="new-password" minLength={8} maxLength={72} required />
              </label>
              <button className="btn-primary btn-full" type="submit" disabled={enviando}>
                {enviando ? 'Salvando...' : 'Redefinir senha'}
              </button>
            </form>
          )}
          <p className="auth-switch">Já possui acesso? <button type="button" onClick={onVoltarLogin}>Voltar para entrar</button></p>
        </div>
      </section>
    </main>
  );
}
