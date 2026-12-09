import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import CarregamentoPagina from '../CarregamentoPagina';

/**
 * Rota para quem NÃO está logado (Landing, Login, Signup).
 * Se o usuário já estiver autenticado, redireciona direto pro Dashboard.
 */
export default function RotaPublica({ children }: { children: ReactNode }) {
  const { autenticado, carregando, erroSessao, tentarNovamente } = useAuth();

  if (carregando) {
    return <CarregamentoPagina />;
  }

  if (erroSessao) return <div role="alert"><p>Não foi possível validar sua sessão. Verifique sua conexão.</p><button type="button" onClick={tentarNovamente}>Tentar novamente</button></div>;

  if (autenticado) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
