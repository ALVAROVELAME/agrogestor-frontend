import { Navigate, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import CarregamentoPagina from '../CarregamentoPagina';

export default function RotaProtegida({ children }: { children: ReactNode }) {
  const { autenticado, carregando, erroSessao, tentarNovamente } = useAuth();
  const location = useLocation();

  if (carregando) {
    return <CarregamentoPagina />;
  }

  if (erroSessao) return <div role="alert"><p>Não foi possível validar sua sessão. Verifique sua conexão.</p><button type="button" onClick={tentarNovamente}>Tentar novamente</button></div>;

  if (!autenticado) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
