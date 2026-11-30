import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AuthProvider } from '../contexts/AuthContext';
import { mockFetch } from '../test/mockFetch';
import Login from './Login';

const renderLogin = () =>
    render(
        <AuthProvider>
            <MemoryRouter initialEntries={['/login']}>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/products" element={<p>Tela de produtos</p>} />
                </Routes>
            </MemoryRouter>
        </AuthProvider>,
    );

const fillAndSubmit = async () => {
    await userEvent.type(screen.getByPlaceholderText('Email'), 'tiago@gmail.com');
    await userEvent.type(screen.getByPlaceholderText('Senha'), '123');
    await userEvent.click(screen.getByText('Entrar'));
};

describe('Login', () => {
    it('com credenciais válidas, salva a sessão e vai para produtos', async () => {
        mockFetch({ 'GET /users': [{ id: 'u1' }] });
        renderLogin();

        await fillAndSubmit();

        expect(await screen.findByText('Tela de produtos')).toBeInTheDocument();
        expect(sessionStorage.getItem('userId')).toBe('u1');
    });

    it('com credenciais inválidas, mostra alerta e continua no login', async () => {
        mockFetch({ 'GET /users': [] });
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
        renderLogin();

        await fillAndSubmit();

        expect(alertSpy).toHaveBeenCalledWith('E-mail ou senha estão incorretos');
        expect(screen.queryByText('Tela de produtos')).not.toBeInTheDocument();
    });
});
