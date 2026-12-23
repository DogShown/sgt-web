import React, { useEffect, useMemo, useState } from 'react';

const FUSO_BRASILIA = 'America/Sao_Paulo';

const dataAtualBrasilia = () => {
  const agora = new Date();
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: FUSO_BRASILIA,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(agora);
  const valores = Object.fromEntries(partes.map(({ type, value }) => [type, value]));
  return {
    iso: valores.year + '-' + valores.month + '-' + valores.day,
    texto: new Intl.DateTimeFormat('pt-BR', {
      timeZone: FUSO_BRASILIA,
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    }).format(agora)
  };
};
import { tarefaService } from '../services/tarefaService';

const STATUS_CONCLUIDOS = ['CONCLUIDA', 'CONCLUIDA_NO_PRAZO', 'CONCLUIDA_COM_ATRASO'];
const STATUS_ABERTOS = ['PENDENTE', 'NAO_INICIADO', 'NAO_INICIADA', 'EM_ANDAMENTO', 'ANDAMENTO'];

const inicioDoDia = () => {
  const data = new Date();
  data.setHours(0, 0, 0, 0);
  return data;
};

const dataLocal = (valor) => {
  if (!valor) return null;
  const [ano, mes, dia] = valor.split('-').map(Number);
  if (!ano || !mes || !dia) return null;
  return new Date(ano, mes - 1, dia);
};

const formatarData = (valor) => {
  const data = dataLocal(valor);
  return data
    ? data.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '')
    : 'Sem prazo';
};

const diferencaEmDias = (data, hoje) => Math.round((data - hoje) / 86400000);

const textoPrazo = (valor, hoje) => {
  const data = dataLocal(valor);
  if (!data) return 'Sem prazo';
  const diferenca = diferencaEmDias(data, hoje);
  if (diferenca < 0) return 'Atrasada há ' + Math.abs(diferenca) + ' ' + (Math.abs(diferenca) === 1 ? 'dia' : 'dias');
  if (diferenca === 0) return 'Vence hoje';
  if (diferenca === 1) return 'Vence amanhã';
  if (diferenca <= 7) return 'Em ' + diferenca + ' dias';
  return formatarData(valor);
};

const saudacaoAtual = () => {
  const hora = new Date().getHours();
  if (hora < 12) return 'Bom dia';
  if (hora < 18) return 'Boa tarde';
  return 'Boa noite';
};

const nomeCurto = (nome) => (nome || '').trim().split(/\s+/)[0];

export default function Dashboard({ onNavigateTasks }) {
  const usuario = JSON.parse(localStorage.getItem('sgt_user') || '{}');
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [dataBrasilia, setDataBrasilia] = useState(dataAtualBrasilia);

  const carregarTarefas = async () => {
    try {
      setErro('');
      setCarregando(true);
      const dados = await tarefaService.listarPorUsuario();
      setTarefas(Array.isArray(dados) ? dados : []);
    } catch {
      setErro('Não foi possível carregar suas tarefas. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarTarefas();
  }, []);

  useEffect(() => {
    const atualizarData = () => setDataBrasilia(dataAtualBrasilia());
    const intervalo = window.setInterval(atualizarData, 60 * 1000);
    return () => window.clearInterval(intervalo);
  }, []);

  const resumo = useMemo(() => {
    const hoje = inicioDoDia();
    const concluidas = tarefas.filter((tarefa) => STATUS_CONCLUIDOS.includes((tarefa.status || '').toUpperCase()));
    const abertas = tarefas.filter((tarefa) => STATUS_ABERTOS.includes((tarefa.status || '').toUpperCase()));
    const atrasadas = abertas.filter((tarefa) => {
      const data = dataLocal(tarefa.dataEntrega);
      return data && data < hoje;
    });

    const ordenadas = abertas
      .filter((tarefa) => tarefa.dataEntrega && dataLocal(tarefa.dataEntrega))
      .sort((a, b) => {
        const dataA = dataLocal(a.dataEntrega);
        const dataB = dataLocal(b.dataEntrega);
        const atrasoA = dataA < hoje ? 0 : 1;
        const atrasoB = dataB < hoje ? 0 : 1;
        return atrasoA - atrasoB || dataA - dataB;
      });

    const emAtencao = ordenadas.filter((tarefa) => {
      const data = dataLocal(tarefa.dataEntrega);
      return data < hoje || diferencaEmDias(data, hoje) <= 7;
    });
    const destaques = (emAtencao.length ? emAtencao : ordenadas).slice(0, 4);

    return {
      concluidas: concluidas.length,
      abertas: abertas.length,
      atrasadas: atrasadas.length,
      destaques
    };
  }, [tarefas]);

  const primeiroNome = nomeCurto(usuario.nome);
  const saudacao = saudacaoAtual();

  return (
    <div className="dashboard-page dashboard-overview">
      <header className="dashboard-welcome">
        <div className="dashboard-welcome-copy">
          <p className="dashboard-eyebrow">SUA ROTINA ACADÊMICA</p>
          <h1>{saudacao}{primeiroNome ? ', ' + primeiroNome : ''}!</h1>
          <time className="dashboard-current-date" dateTime={dataBrasilia.iso}>
            {dataBrasilia.texto}
          </time>
          <p className="dashboard-welcome-description">Vamos deixar suas atividades em dia? Aqui está o que merece sua atenção.</p>
        </div>
      </header>

      {erro && (
        <div className="dashboard-alert" role="alert">
          <span>{erro}</span>
          <button type="button" onClick={carregarTarefas}>Tentar novamente</button>
        </div>
      )}

      <section className="dashboard-summary" aria-labelledby="dashboard-summary-title" aria-busy={carregando}>
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-section-kicker">ACOMPANHAMENTO</p>
            <h2 id="dashboard-summary-title">Como está sua organização?</h2>
          </div>
          {!carregando && <span className="dashboard-total">{tarefas.length} {tarefas.length === 1 ? 'tarefa no total' : 'tarefas no total'}</span>}
        </div>

        <div className="dashboard-metrics">
          <article className="dashboard-metric dashboard-metric-completed">
            <span className="dashboard-metric-label">Concluídas</span>
            <strong>{carregando ? '—' : resumo.concluidas}</strong>
            <span className="dashboard-metric-note">Atividades finalizadas</span>
          </article>
          <article className="dashboard-metric">
            <span className="dashboard-metric-label">Em aberto</span>
            <strong>{carregando ? '—' : resumo.abertas}</strong>
            <span className="dashboard-metric-note">Aguardando conclusão</span>
          </article>
          <article className={'dashboard-metric ' + (resumo.atrasadas > 0 ? 'dashboard-metric-overdue' : '')}>
            <span className="dashboard-metric-label">Atrasadas</span>
            <strong>{carregando ? '—' : resumo.atrasadas}</strong>
            <span className="dashboard-metric-note">Precisam de atenção</span>
          </article>
        </div>
      </section>

      <section className="dashboard-priorities" aria-labelledby="dashboard-priorities-title" aria-busy={carregando}>
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-section-kicker">SEU PRÓXIMO PASSO</p>
            <h2 id="dashboard-priorities-title">Prazos que merecem atenção</h2>
            <p className="dashboard-section-description">Tarefas atrasadas e atividades com entrega nos próximos dias.</p>
          </div>
          <button className="dashboard-text-link" type="button" onClick={onNavigateTasks}>
            Ver todas as tarefas <span aria-hidden="true">→</span>
          </button>
        </div>

        {carregando ? (
          <div className="dashboard-state-message" role="status">Carregando suas tarefas...</div>
        ) : resumo.destaques.length === 0 ? (
          <div className="dashboard-state-message dashboard-state-empty">
            <span className="dashboard-empty-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18m-13 5h3" /></svg></span>
            <div>
              <strong>Nenhum prazo próximo por enquanto.</strong>
              <p>Quando você cadastrar tarefas com prazo, elas aparecerão aqui.</p>
            </div>
          </div>
        ) : (
          <ul className="dashboard-deadline-list">
            {resumo.destaques.map((tarefa) => {
              const hoje = inicioDoDia();
              const data = dataLocal(tarefa.dataEntrega);
              const atrasada = data && data < hoje;
              const prioridade = (tarefa.prioridade || 'MEDIA').toUpperCase();
              const prioridadeLabel = { ALTA: 'Prioridade alta', MEDIA: 'Prioridade média', BAIXA: 'Prioridade baixa' }[prioridade] || 'Prioridade média';

              return (
                <li className={'dashboard-deadline-item ' + (atrasada ? 'is-overdue' : '')} key={tarefa.id}>
                  <span className="dashboard-deadline-indicator" aria-hidden="true" />
                  <div className="dashboard-deadline-main">
                    <strong>{tarefa.titulo || 'Tarefa sem título'}</strong>
                    <span>{tarefa.categoria || 'Outras'} <span aria-hidden="true">·</span> {prioridadeLabel}</span>
                  </div>
                  <div className="dashboard-deadline-date">
                    <strong>{textoPrazo(tarefa.dataEntrega, hoje)}</strong>
                    <time dateTime={tarefa.dataEntrega}>{formatarData(tarefa.dataEntrega)}</time>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

    </div>
  );
}
