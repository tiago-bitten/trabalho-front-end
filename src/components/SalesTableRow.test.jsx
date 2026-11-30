import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SalesTableRow from './SalesTableRow';

const renderRow = (sale) =>
    render(
        <table>
            <tbody>
                <SalesTableRow
                    sale={sale}
                    getProductName={() => 'Furadeira'}
                    getUserName={() => 'Tiago'}
                />
            </tbody>
        </table>,
    );

describe('SalesTableRow', () => {
    it('mostra valor unitário e total distintos (B1)', () => {
        renderRow({ productId: 'p1', quantity: '2', price: 400, dateSale: '2026-11-15T12:00:00Z' });

        expect(screen.getByText('R$200.00')).toBeInTheDocument();
        expect(screen.getByText('R$400.00')).toBeInTheDocument();
    });
});
