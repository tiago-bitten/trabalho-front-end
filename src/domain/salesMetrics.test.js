import { describe, expect, it } from 'vitest';
import { calculateSalesByCategory, calculateTotalSales, calculateUnitPrice } from './salesMetrics';

const products = [
    { id: 'p1', categoryId: 'c1' },
    { id: 'p2', categoryId: 'c2' },
];
const categories = [
    { id: 'c1', name: 'Elétricas' },
    { id: 'c2', name: 'Manuais' },
    { id: 'c3', name: 'Sem vendas' },
];
const sales = [
    { productId: 'p1', quantity: '2', price: 400 },
    { productId: 'p1', quantity: '1', price: 200 },
    { productId: 'p2', quantity: '1', price: 50 },
];

describe('calculateTotalSales', () => {
    it('soma o valor das vendas', () => {
        expect(calculateTotalSales(sales)).toBe(650);
    });

    it('retorna 0 sem vendas e ignora venda sem valor', () => {
        expect(calculateTotalSales([])).toBe(0);
        expect(calculateTotalSales([{ quantity: '1' }])).toBe(0);
    });
});

describe('calculateSalesByCategory', () => {
    it('agrupa quantidade e valor por categoria', () => {
        expect(calculateSalesByCategory(sales, products, categories)).toEqual([
            { category: 'Elétricas', totalQuantity: 3, totalValue: 600 },
            { category: 'Manuais', totalQuantity: 1, totalValue: 50 },
            { category: 'Sem vendas', totalQuantity: 0, totalValue: 0 },
        ]);
    });

    it('retorna lista vazia sem categorias', () => {
        expect(calculateSalesByCategory(sales, products, [])).toEqual([]);
    });
});

describe('calculateUnitPrice', () => {
    it('divide o total da venda pela quantidade', () => {
        expect(calculateUnitPrice({ quantity: '2', price: 400 })).toBe(200);
    });

    it('retorna 0 quando a quantidade é zero ou inválida', () => {
        expect(calculateUnitPrice({ quantity: '0', price: 400 })).toBe(0);
        expect(calculateUnitPrice({ quantity: 'x', price: 400 })).toBe(0);
    });
});
