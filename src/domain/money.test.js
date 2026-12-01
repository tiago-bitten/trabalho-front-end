import { describe, expect, it } from 'vitest';
import { formatCurrency } from './money';

describe('formatCurrency', () => {
    it('formata número com 2 casas decimais', () => {
        expect(formatCurrency(450)).toBe('R$450.00');
    });

    it('aceita texto vindo da API', () => {
        expect(formatCurrency('19.9')).toBe('R$19.90');
    });

    it('trata valor ausente como zero', () => {
        expect(formatCurrency(undefined)).toBe('R$0.00');
    });
});
