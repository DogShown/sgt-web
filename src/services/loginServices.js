import api from './api';

export const loginService = {
  // POST em /api/auth/login
  login: async (email, senha, lembrarDeMim = false) => {
    const response = await api.post('/auth/login', { email, senha, lembrarDeMim });
    return response.data;
  },

  solicitarRecuperacao: async (email) => {
    const response = await api.post('/auth/recuperar-senha', { email });
    return response.data;
  },

  redefinirSenha: async (token, novaSenha) => {
    const response = await api.post('/auth/redefinir-senha', { token, novaSenha });
    return response.data;
  },

  // POST em /api/auth/cadastrar
  cadastrar: async (dadosUsuario) => {
    // dadosUsuario: { nome, email, senha, turma }
    const response = await api.post('/auth/cadastrar', dadosUsuario);
    return response.data;
  }
};
