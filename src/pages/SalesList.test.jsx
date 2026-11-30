import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { mockFetch } from '../test/mockFetch';
import SalesList from './SalesList';

vi.mock('/src/components/SalesCharts.jsx', () => ({
    default: ({ salesByCategory }) => (
        <div data-testid="charts">{JSON.stringify(salesByCategory)}</div>
    ),
}));

const now = new Date();
const thisMonth = new Date(now.getFullYear(), now.getMonth(), 15, 12).toISOString();
const lastYear = new Date(now.getFullYear() - 1, now.getMonth(), 15, 12).toISOString();

const API = {
    'GET /products': [
        { id: 'p1', name: 'Furadeira', price: '200.00', categoryId: 'c1', stock: 20 },
        { id: 'p2', name: 'Martelo', price: '50.00', categoryId: 'c2', stock: 100 },
    ],
    'GET /categories': [
        { id: 'c1', name: 'Elétricas' },
        { id: 'c2', name: 'Manuais' },
    ],
    'GET /users': [{ id: 'u1', name: 'Tiago' }],
    'GET /sales': [
        { id: 's1', productId: 'p1', quantity: '2', price: 400, dateSale: thisMonth, userId: 'u1' },
        { id: 's2', productId: 'p2', quantity: '1', price: 50, dateSale: thisMonth, userId: 'u1' },
        { id: 's3', productId: 'p1', quantity: '1', price: 200, dateSale: lastYear, userId: 'u1' },
    ],
};

describe('SalesList', () => {
    it('soma só as vendas do mês atual', async () => {
        mockFetch(API);
        render(<SalesList />);

        expect(await screen.findByText('Total Vendido: R$450.00')).toBeInTheDocument();
    });

    it('lista as vendas do período com produto e usuário', async () => {
        mockFetch(API);
        render(<SalesList />);

        expect(await screen.findByText('Martelo')).toBeInTheDocument();
        expect(screen.getAllByRole('row')).toHaveLength(3);
        expect(screen.getAllByText('Tiago')).toHaveLength(2);
    });

    it('preenche os gráficos por categoria já na primeira carga (B2)', async () => {
        mockFetch(API);
        render(<SalesList />);

        await screen.findByText('Total Vendido: R$450.00');
        expect(JSON.parse(screen.getByTestId('charts').textContent)).toEqual([
            { category: 'Elétricas', totalQuantity: 2, totalValue: 400 },
            { category: 'Manuais', totalQuantity: 1, totalValue: 50 },
        ]);
    });
});
