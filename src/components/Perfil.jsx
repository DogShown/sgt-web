import React, { useEffect, useState } from 'react';
import { perfilService } from '../services/perfilService';

export default function Perfil({ usuario, onUsuarioAtualizado, onContaExcluida }) {
  const [nome, setNome] = useState(usuario?.nome || '');
  const [turma, setTurma] = useState(usuario?.turma || '');
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [excluindo, setExcluindo] = useState(false);

  useEffect(() => {
    setNome(usuario?.nome || '');
    setTurma(usuario?.turma || '');
  }, [usuario]);

  const salvar = async (event) => {
    event.preventDefault();
    setErro('');
    setMensagem('');
    setSalvando(true);
    try {
      const atualizado = await perfilService.atualizar({ nome: nome.trim(), turma: turma.trim() });
      localStorage.setItem('sgt_user', JSON.stringify(atualizado));
      onUsuarioAtualizado?.(atualizado);
      setMensagem('Suas informações foram atualizadas.');
    } catch (error) {
      setErro(error.response?.data?.message || 'Não foi possível atualizar seu perfil. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  };

  const excluirConta = async () => {
    const confirmado = window.confirm(
      'Tem certeza de que deseja excluir sua conta? Essa ação é permanente e também removerá suas tarefas e inscrições de notificações.'
    );
    if (!confirmado) return;

    setErro('');
    setMensagem('');
    setExcluindo(true);
    try {
      await perfilService.excluir();
      onContaExcluida?.();
    } catch (error) {
      setErro(error.response?.data?.message || 'Não foi possível excluir sua conta. Verifique sua conexão e tente novamente.');
    } finally {
      setExcluindo(false);
    }
  };

  const iniciais = (nome || 'Usuário')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
    .toUpperCase();

  return (
    <div className="profile-page">
      <header className="profile-heading">
        <span className="profile-eyebrow">Conta / Meu perfil</span>
        <h1>Meu perfil</h1>
        <p>Gerencie suas informações pessoais e mantenha seus dados atualizados.</p>
      </header>

      {mensagem && <div className="profile-message success" role="status">{mensagem}</div>}
      {erro && <div className="profile-message error" role="alert">{erro}</div>}

      <div className="profile-layout">
        <aside className="profile-summary" aria-label="Resumo da conta">
          <div className="profile-avatar" aria-hidden="true">{iniciais}</div>
          <h2>{nome || 'Usuário'}</h2>
          <p className="profile-email">{usuario?.email || 'E-mail não disponível'}</p>
          <span className="profile-chip">{turma || 'Turma não definida'}</span>
        </aside>

        <div className="profile-main">
          <section className="profile-panel">
            <span className="profile-eyebrow">Informações pessoais</span>
            <h2>Dados da conta</h2>
            <p>Atualize seu nome e sua turma. Seu e-mail é utilizado para acessar o SGT.</p>

            <form className="profile-form" onSubmit={salvar}>
              <div className="profile-form-grid">
                <label className="profile-field">
                  Nome completo
                  <input
                    type="text"
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                    autoComplete="name"
                    maxLength={100}
                    required
                    placeholder="Como devemos chamar você?"
                  />
                </label>
                <label className="profile-field">
                  E-mail
                  <input type="email" value={usuario?.email || ''} disabled readOnly />
                </label>
              </div>

              <label className="profile-field">
                Turma
                <input
                  type="text"
                  value={turma}
                  onChange={(event) => setTurma(event.target.value.toUpperCase())}
                  autoComplete="off"
                  maxLength={50}
                  required
                  placeholder="Ex.: INF3BM"
                />
              </label>

              <div className="profile-form-actions">
                <button className="btn-primary profile-save" type="submit" disabled={salvando}>
                  {salvando ? 'Salvando alterações...' : 'Salvar alterações'}
                </button>
              </div>
            </form>
          </section>

          <section className="profile-danger">
            <div className="danger-label">Zona de perigo</div>
            <h2>Excluir minha conta</h2>
            <p>A exclusão é permanente. Suas tarefas e inscrições de notificações vinculadas à conta também serão removidas.</p>
            <button className="profile-delete" type="button" onClick={excluirConta} disabled={excluindo}>
              {excluindo ? 'Excluindo conta...' : 'Excluir minha conta'}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
