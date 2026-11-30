import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { callsTo, mockFetch } from '../test/mockFetch';
import CategoryList from './CategoryList';

const CATEGORIES = [
    { id: 'c1', name: 'Elétricas' },
    { id: 'c2', name: 'Manuais' },
];

describe('CategoryList', () => {
    it('lista as categorias da API', async () => {
        mockFetch({ 'GET /categories': CATEGORIES });
        render(<CategoryList />);

        expect(await screen.findByText('Elétricas')).toBeInTheDocument();
        expect(screen.getByText('Manuais')).toBeInTheDocument();
    });

    it('exclui a categoria e tira da tela', async () => {
        const fetchMock = mockFetch({ 'GET /categories': CATEGORIES });
        render(<CategoryList />);
        await screen.findByText('Elétricas');

        await userEvent.click(screen.getAllByRole('button', { name: 'Excluir' })[0]);

        expect(callsTo(fetchMock, 'DELETE /categories/c1')).toHaveLength(1);
        expect(screen.queryByText('Elétricas')).not.toBeInTheDocument();
    });

    it('abre o formulário vazio em "Nova categoria"', async () => {
        mockFetch({ 'GET /categories': CATEGORIES });
        render(<CategoryList />);

        await userEvent.click(screen.getByRole('button', { name: 'Nova categoria' }));

        expect(screen.getByText('Adicionar Categoria')).toBeInTheDocument();
    });
});
