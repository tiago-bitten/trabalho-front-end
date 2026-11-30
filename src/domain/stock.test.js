import { describe, expect, it } from 'vitest';
import { decreaseStock, hasEnoughStock, saleTotal } from './stock';

const drill = { id: 'p1', price: '200.00', stock: 20 };

describe('hasEnoughStock', () => {
    it('aceita quantidade menor ou igual ao estoque', () => {
        expect(hasEnoughStock(drill, '20')).toBe(true);
        expect(hasEnoughStock(drill, 1)).toBe(true);
    });

    it('recusa quantidade maior que o estoque', () => {
        expect(hasEnoughStock(drill, '21')).toBe(false);
    });
});

describe('decreaseStock', () => {
    it('devolve uma cópia com o estoque baixado', () => {
        expect(decreaseStock(drill, '2')).toEqual({ ...drill, stock: 18 });
    });

    it('não altera o produto original', () => {
        decreaseStock(drill, '5');
        expect(drill.stock).toBe(20);
    });
});

describe('saleTotal', () => {
    it('multiplica o preço pela quantidade', () => {
        expect(saleTotal(drill, '3')).toBe(600);
    });
});
