import { createContext, useContext, useEffect, useState, useCallback, useRef, type ReactNode } from 'react';
import axios from 'axios';
import { authService } from '../services/auth.service';
import type { Usuario } from '../types';

interface AuthContextType {
  usuario: Usuario | null;
  carregando: boolean;
  autenticado: boolean;
  erroSessao: boolean;
  tentarNovamente: () => void;
  login: (usuario: Usuario, token: string) => void;
  logout: (revogar?: boolean) => Promise<void>;
}
const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erroSessao, setErroSessao] = useState(false);
  const geracao = useRef(0);

  const validar = useCallback(async () => {
    const atual = ++geracao.current;
    const token = authService.getToken();
    setUsuario(null);
    setErroSessao(false);
    if (!token) { setCarregando(false); return; }
    setCarregando(true);
    try {
      const dados = await authService.me();
      if (atual !== geracao.current || authService.getToken() !== token) return;
      localStorage.setItem('usuario', JSON.stringify(dados));
      setUsuario(dados);
    } catch (erro) {
      if (atual !== geracao.current || authService.getToken() !== token) return;
      if (axios.isAxiosError(erro) && erro.response?.status === 401) authService.logout();
      else setErroSessao(true);
    } finally {
      if (atual === geracao.current && authService.getToken() === token) setCarregando(false);
      else if (atual === geracao.current && !authService.getToken()) setCarregando(false);
    }
  }, []);

  useEffect(() => {
    let ativo = true;
    const contador = geracao;
    Promise.resolve().then(() => { if (ativo) void validar(); });
    const sincronizar = (evento: StorageEvent) => {
      if (evento.key === 'token' || evento.key === null) void validar();
    };
    window.addEventListener('storage', sincronizar);
    return () => { ativo = false; contador.current++; window.removeEventListener('storage', sincronizar); };
  }, [validar]);

  const login = useCallback((user: Usuario, token: string) => {
    geracao.current++;
    localStorage.setItem('usuario', JSON.stringify(user));
    localStorage.setItem('token', token);
    setErroSessao(false); setCarregando(false); setUsuario(user);
  }, []);

  const logout = useCallback(async (revogar = true) => {
    const token = authService.getToken();
    if (revogar && token) await authService.revogarSessao(token);
    if (authService.getToken() !== token) return;
    geracao.current++;
    authService.logout();
    setUsuario(null); setErroSessao(false); setCarregando(false);
  }, []);

  return <AuthContext.Provider value={{ usuario, carregando, autenticado: !!usuario, erroSessao, tentarNovamente: () => { void validar(); }, login, logout }}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  return ctx;
}
