import { describe, expect, it } from 'vitest';
import { decreaseStock, hasEnoughStock, saleTotal } from './stock';

const DRILL = { id: 'p1', price: '200.00', stock: 20 };

describe('stock', () => {
    it('aceita quantidade igual ou menor que o estoque', () => {
        expect(hasEnoughStock(DRILL, '20')).toBe(true);
        expect(hasEnoughStock(DRILL, 3)).toBe(true);
    });

    it('recusa quantidade maior que o estoque', () => {
        expect(hasEnoughStock(DRILL, '21')).toBe(false);
    });

    it('baixa o estoque numa cópia, sem mutar o produto', () => {
        const updated = decreaseStock(DRILL, '2');

        expect(updated).toEqual({ id: 'p1', price: '200.00', stock: 18 });
        expect(DRILL.stock).toBe(20);
    });

    it('calcula o total da venda a partir de texto', () => {
        expect(saleTotal(DRILL, '3')).toBe(600);
    });
});
