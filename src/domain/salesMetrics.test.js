import { describe, expect, it } from 'vitest';
import { filterSalesByPeriod, salesByCategory, totalSold } from './salesMetrics';

const PRODUCTS = [
    { id: 'p1', categoryId: 'c1' },
    { id: 'p2', categoryId: 'c1' },
    { id: 'p3', categoryId: 'c2' },
];
const CATEGORIES = [
    { id: 'c1', name: 'Elétricas' },
    { id: 'c2', name: 'Manuais' },
    { id: 'c3', name: 'Jardinagem' },
];
const SALES = [
    {
        productId: 'p1',
        quantity: '2',
        price: 400,
        dateSale: new Date(2026, 10, 1, 8).toISOString(),
    },
    { productId: 'p2', quantity: '1', price: 100, dateSale: new Date(2026, 10, 15).toISOString() },
    {
        productId: 'p3',
        quantity: '3',
        price: 150,
        dateSale: new Date(2026, 9, 31, 22).toISOString(),
    },
];

describe('salesMetrics', () => {
    it('filtra as vendas pelo período', () => {
        const period = { startDate: '2026-11-01', endDate: '2026-11-30' };

        expect(filterSalesByPeriod(SALES, period)).toEqual([SALES[0], SALES[1]]);
    });

    it('soma o valor das vendas, tratando preço ausente como zero', () => {
        expect(totalSold([...SALES, { productId: 'p1', quantity: '1' }])).toBe(650);
    });

    it('agrupa quantidade e valor por categoria', () => {
        expect(salesByCategory(SALES, PRODUCTS, CATEGORIES)).toEqual([
            { category: 'Elétricas', totalQuantity: 3, totalValue: 500 },
            { category: 'Manuais', totalQuantity: 3, totalValue: 150 },
            { category: 'Jardinagem', totalQuantity: 0, totalValue: 0 },
        ]);
    });

    it('devolve lista vazia sem categorias', () => {
        expect(salesByCategory(SALES, PRODUCTS, [])).toEqual([]);
    });
});
