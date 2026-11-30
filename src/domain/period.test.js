import { describe, expect, it } from 'vitest';
import { currentMonthPeriod, isWithinPeriod } from './period';

describe('currentMonthPeriod', () => {
    it('vai do primeiro ao último dia do mês', () => {
        expect(currentMonthPeriod(new Date(2026, 10, 15, 12))).toEqual({
            startDate: '2026-11-01',
            endDate: '2026-11-30',
        });
    });
});

describe('isWithinPeriod', () => {
    const period = { startDate: '2026-11-01', endDate: '2026-11-30' };

    it('aceita datas dentro do período', () => {
        expect(isWithinPeriod(new Date(2026, 10, 15, 12).toISOString(), period)).toBe(true);
        expect(isWithinPeriod(new Date(2026, 10, 1, 12).toISOString(), period)).toBe(true);
    });

    it('rejeita datas fora do período', () => {
        expect(isWithinPeriod(new Date(2025, 10, 15, 12).toISOString(), period)).toBe(false);
    });
});
