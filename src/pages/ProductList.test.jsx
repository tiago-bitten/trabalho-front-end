import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { callsTo, mockFetch } from '../test/mockFetch';
import ProductList from './ProductList';

const API = {
    'GET /products': [
        { id: 'p1', name: 'Furadeira', description: 'Elétrica', price: '200.00', categoryId: 'c1' },
        { id: 'p2', name: 'Serra', description: 'Bancada', price: '500.00', categoryId: null },
    ],
    'GET /categories': [{ id: 'c1', name: 'Elétricas' }],
};

describe('ProductList', () => {
    it('mostra os produtos com o nome da categoria', async () => {
        mockFetch(API);
        render(<ProductList />);

        expect(await screen.findByText('Furadeira')).toBeInTheDocument();
        expect(await screen.findByText('Elétricas')).toBeInTheDocument();
        expect(screen.getByText('Sem categoria')).toBeInTheDocument();
    });

    it('exclui o produto depois da confirmação', async () => {
        const fetchMock = mockFetch(API);
        render(<ProductList />);
        await screen.findByText('Furadeira');

        await userEvent.click(screen.getAllByRole('button', { name: 'Excluir' })[0]);
        await userEvent.click(screen.getByRole('button', { name: 'Sim' }));

        expect(callsTo(fetchMock, 'DELETE /products/p1')).toHaveLength(1);
        expect(screen.queryByText('Furadeira')).not.toBeInTheDocument();
    });

    it('"Novo produto" abre o formulário vazio depois de uma edição (B4)', async () => {
        mockFetch({ ...API, 'GET /products/p1': API['GET /products'][0] });
        render(<ProductList />);
        await screen.findByText('Furadeira');

        await userEvent.click(screen.getAllByRole('button', { name: 'Editar' })[0]);
        expect(await screen.findByDisplayValue('Furadeira')).toBeInTheDocument();
        await userEvent.click(screen.getByRole('button', { name: 'X' }));

        await userEvent.click(screen.getByRole('button', { name: 'Novo produto' }));

        expect(screen.getByRole('button', { name: 'Adicionar' })).toBeInTheDocument();
        expect(screen.queryByDisplayValue('Furadeira')).not.toBeInTheDocument();
    });

    it('recarrega os produtos depois de salvar (B5)', async () => {
        const fetchMock = mockFetch(API);
        vi.spyOn(window, 'alert').mockImplementation(() => {});
        render(<ProductList />);
        await screen.findByText('Furadeira');

        await userEvent.click(screen.getByRole('button', { name: 'Novo produto' }));
        await userEvent.click(screen.getByRole('button', { name: 'Adicionar' }));

        await waitFor(() => expect(callsTo(fetchMock, 'GET /products')).toHaveLength(2));
    });
});
