import { describe, expect, it } from 'vitest';
import { currentMonthRange, isWithinPeriod, toInputDate } from './period';

describe('period', () => {
    it('formata a data local como AAAA-MM-DD', () => {
        expect(toInputDate(new Date(2026, 0, 5))).toBe('2026-01-05');
    });

    it('devolve o primeiro e o último dia do mês', () => {
        expect(currentMonthRange(new Date(2026, 10, 30))).toEqual({
            startDate: '2026-11-01',
            endDate: '2026-11-30',
        });
    });

    it('considera fevereiro de ano bissexto', () => {
        expect(currentMonthRange(new Date(2028, 1, 10)).endDate).toBe('2028-02-29');
    });

    describe('isWithinPeriod', () => {
        const period = { startDate: '2026-11-01', endDate: '2026-11-30' };

        it('inclui o primeiro instante do primeiro dia', () => {
            expect(isWithinPeriod(new Date(2026, 10, 1, 0, 0, 0), period)).toBe(true);
        });

        it('inclui o último instante do último dia', () => {
            expect(isWithinPeriod(new Date(2026, 10, 30, 23, 59, 59, 999), period)).toBe(true);
        });

        it('exclui o dia anterior e o dia seguinte', () => {
            expect(isWithinPeriod(new Date(2026, 9, 31, 23, 59), period)).toBe(false);
            expect(isWithinPeriod(new Date(2026, 11, 1, 0, 0), period)).toBe(false);
        });
    });
});
