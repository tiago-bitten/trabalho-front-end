import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AuthProvider } from '../contexts/AuthContext';
import { callsTo, mockFetch } from '../test/mockFetch';
import SalesForm from './SalesForm';

const DRILL = { id: 'p1', name: 'Furadeira', price: '200.00', categoryId: 'c1', stock: 20 };

const renderForm = async (onClose = vi.fn()) => {
    sessionStorage.setItem('authenticated', 'true');
    sessionStorage.setItem('userId', 'u1');
    render(
        <AuthProvider>
            <SalesForm onClose={onClose} />
        </AuthProvider>,
    );
    await screen.findByText('Furadeira - Estoque: 20');
    return onClose;
};

const sell = async (quantity) => {
    await userEvent.selectOptions(screen.getByRole('combobox'), 'p1');
    await userEvent.type(screen.getByPlaceholderText('Quantidade'), quantity);
    await userEvent.click(screen.getByRole('button', { name: 'Registrar Venda' }));
};

describe('SalesForm', () => {
    it('com estoque suficiente, grava a venda e baixa o estoque', async () => {
        const fetchMock = mockFetch({ 'GET /products': [DRILL] });
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
        const onClose = await renderForm();

        await sell('2');

        const [sale] = callsTo(fetchMock, 'POST /sales');
        expect(sale.body).toMatchObject({
            productId: 'p1',
            quantity: '2',
            price: 400,
            userId: 'u1',
        });
        const [stockUpdate] = callsTo(fetchMock, 'PUT /products/p1');
        expect(stockUpdate.body.stock).toBe(18);
        expect(alertSpy).toHaveBeenCalledWith('Venda registrada e estoque atualizado');
        expect(onClose).toHaveBeenCalled();
    });

    it('sem estoque suficiente, avisa e não grava a venda', async () => {
        const fetchMock = mockFetch({ 'GET /products': [DRILL] });
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
        await renderForm();

        await sell('25');

        expect(alertSpy).toHaveBeenCalledWith(
            'Quantidade indisponível em estoque. Estoque atual: 20, quantidade solicitada: 25',
        );
        expect(callsTo(fetchMock, 'POST /sales')).toHaveLength(0);
    });

    it('sem produto escolhido, avisa em vez de quebrar (B3)', async () => {
        const fetchMock = mockFetch({ 'GET /products': [DRILL] });
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
        await renderForm();

        await userEvent.type(screen.getByPlaceholderText('Quantidade'), '1');
        await userEvent.click(screen.getByRole('button', { name: 'Registrar Venda' }));

        expect(alertSpy).toHaveBeenCalledWith('Escolha um produto para registrar a venda');
        expect(callsTo(fetchMock, 'POST /sales')).toHaveLength(0);
    });

    it('não altera o produto da lista ao baixar o estoque', async () => {
        const fetchMock = mockFetch({ 'GET /products': [DRILL] });
        vi.spyOn(window, 'alert').mockImplementation(() => {});
        await renderForm();

        await sell('2');

        const [stockUpdate] = callsTo(fetchMock, 'PUT /products/p1');
        expect(stockUpdate.body.stock).toBe(18);
        expect(screen.getByText('Furadeira - Estoque: 20')).toBeInTheDocument();
    });

    it('quando a API recusa a venda, avisa e não baixa o estoque', async () => {
        const fetchMock = mockFetch({ 'GET /products': [DRILL], 'POST /sales': { ok: false } });
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
        await renderForm();

        await sell('1');

        expect(alertSpy).toHaveBeenCalledWith('Erro ao registrar a venda');
        expect(callsTo(fetchMock, 'PUT /products/p1')).toHaveLength(0);
    });
});
