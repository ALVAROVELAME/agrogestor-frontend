import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/auth.service';

function Probe() {
  const auth = useAuth();
  return <><p>{auth.carregando ? 'validando' : auth.erroSessao ? 'erro' : auth.usuario?.email ?? 'desconectado'}</p>
    <button onClick={auth.tentarNovamente}>repetir</button>
    <button onClick={() => { void auth.logout(false); }}>sair</button></>;
}
afterEach(() => vi.restoreAllMocks());

describe('integridade da sessão', () => {
  it('preserva token após falha de rede e permite validar novamente', async () => {
    localStorage.setItem('token', 'valido');
    vi.spyOn(authService, 'me').mockRejectedValueOnce(new Error('rede')).mockResolvedValueOnce({ nome: 'Ana', email: 'ana@example.com' });
    render(<AuthProvider><Probe /></AuthProvider>);
    await screen.findByText('erro');
    expect(localStorage.getItem('token')).toBe('valido');
    act(() => screen.getByText('repetir').click());
    await screen.findByText('ana@example.com');
  });
  it('ignora validação pendente depois de sair', async () => {
    localStorage.setItem('token', 'valido');
    let resolver!: (u: {nome: string; email: string}) => void;
    vi.spyOn(authService, 'me').mockImplementation(() => new Promise(r => { resolver = r; }));
    render(<AuthProvider><Probe /></AuthProvider>);
    await waitFor(() => expect(resolver).toBeTypeOf('function'));
    await act(async () => { screen.getByText('sair').click(); });
    await act(async () => resolver({ nome: 'Ana', email: 'ana@example.com' }));
    expect(screen.getByText('desconectado')).toBeInTheDocument();
    expect(localStorage.getItem('token')).toBeNull();
  });
  it('desconecta ao remover o token em outra aba', async () => {
    localStorage.setItem('token', 'valido');
    vi.spyOn(authService, 'me').mockResolvedValue({ nome: 'Ana', email: 'ana@example.com' });
    render(<AuthProvider><Probe /></AuthProvider>);
    await screen.findByText('ana@example.com');
    act(() => { localStorage.removeItem('token'); window.dispatchEvent(new StorageEvent('storage', { key: 'token', oldValue: 'valido', newValue: null })); });
    await screen.findByText('desconectado');
  });
  it('valida a nova conta e descarta o usuário anterior ao trocar de aba', async () => {
    localStorage.setItem('token', 'primeiro');
    vi.spyOn(authService, 'me').mockResolvedValueOnce({ nome: 'Ana', email: 'ana@example.com' }).mockResolvedValueOnce({ nome: 'Bia', email: 'bia@example.com' });
    render(<AuthProvider><Probe /></AuthProvider>);
    await screen.findByText('ana@example.com');
    act(() => { localStorage.setItem('token', 'segundo'); window.dispatchEvent(new StorageEvent('storage', { key: 'token', oldValue: 'primeiro', newValue: 'segundo' })); });
    await waitFor(() => expect(screen.getByText('bia@example.com')).toBeInTheDocument());
    expect(screen.queryByText('ana@example.com')).toBeNull();
  });
});
