import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useContext } from 'react';
import { describe, expect, it } from 'vitest';
import { AuthContext, AuthProvider } from './AuthContext';

const SessionProbe = () => {
    const { isAuthenticated, userId, login, logout } = useContext(AuthContext);

    return (
        <div>
            <span>{isAuthenticated ? `logado:${userId}` : 'deslogado'}</span>
            <button onClick={() => login('u1')}>entrar</button>
            <button onClick={logout}>sair</button>
        </div>
    );
};

const renderWithProvider = () =>
    render(
        <AuthProvider>
            <SessionProbe />
        </AuthProvider>,
    );

describe('AuthContext', () => {
    it('começa deslogado quando não há sessão salva', () => {
        renderWithProvider();

        expect(screen.getByText('deslogado')).toBeInTheDocument();
    });

    it('recupera a sessão salva no sessionStorage', () => {
        sessionStorage.setItem('authenticated', 'true');
        sessionStorage.setItem('userId', 'u9');

        renderWithProvider();

        expect(screen.getByText('logado:u9')).toBeInTheDocument();
    });

    it('já no primeiro render está logado quando há sessão (F5 não manda para o login)', () => {
        sessionStorage.setItem('authenticated', 'true');
        sessionStorage.setItem('userId', 'u9');
        const firstRender = [];
        const FirstRenderProbe = () => {
            const { isAuthenticated } = useContext(AuthContext);
            firstRender.push(isAuthenticated);
            return null;
        };

        render(
            <AuthProvider>
                <FirstRenderProbe />
            </AuthProvider>,
        );

        expect(firstRender[0]).toBe(true);
    });

    it('login grava a sessão e logout limpa', async () => {
        renderWithProvider();

        await userEvent.click(screen.getByText('entrar'));
        expect(screen.getByText('logado:u1')).toBeInTheDocument();
        expect(sessionStorage.getItem('userId')).toBe('u1');

        await userEvent.click(screen.getByText('sair'));
        expect(screen.getByText('deslogado')).toBeInTheDocument();
        expect(sessionStorage.getItem('authenticated')).toBeNull();
    });
});
