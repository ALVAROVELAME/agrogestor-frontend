import { useAuth } from '../../contexts/AuthContext';
import { useState, type CSSProperties } from 'react';
import ModalConfirmacao from '../ModalConfirmacao';
import { useNavigate } from 'react-router-dom';

interface Props {
  estilo?: CSSProperties;
  confirmar?: boolean;
  /** Para onde redirecionar após logout. */
  redirecionarPara?: string;
}

export default function LogoutButton({
  estilo,
  confirmar = true,
  redirecionarPara = '/login',
}: Props) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [confirmacaoAberta, setConfirmacaoAberta] = useState(false);

  const [erro, setErro] = useState(false);
  const [saindo, setSaindo] = useState(false);

  const handleLogout = async () => {
    // 1. Limpa o token/usuário do localStorage + state
    setSaindo(true); setErro(false);
    try {
      await logout();
      navigate(redirecionarPara, { replace: true });
    } catch { setErro(true); } finally { setSaindo(false); }
  };

  return (
    <>
    <button
      type="button"
      disabled={saindo}
      onClick={() => confirmar ? setConfirmacaoAberta(true) : handleLogout()}
      style={{
        padding: '8px 16px',
        background: 'transparent',
        color: '#a03030',
        border: '1px solid #f5c6c6',
        borderRadius: 8,
        fontSize: 13,
        fontWeight: 600,
        cursor: 'pointer',
        fontFamily: 'inherit',
        transition: 'background 0.15s',
        ...estilo,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = '#fdecec')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
    >
      Sair
    </button>
    {erro && <p role="alert">Não foi possível encerrar a sessão. Verifique sua conexão e tente novamente.</p>}
    {confirmacaoAberta && <ModalConfirmacao titulo="Sair da conta?" mensagem="Deseja realmente sair da sua conta?" confirmar="Sair" aoCancelar={() => setConfirmacaoAberta(false)} aoConfirmar={() => { setConfirmacaoAberta(false); void handleLogout(); }} />}
    </>
  );
}
