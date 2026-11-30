import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SalesFilters from './SalesFilters';

const PERIOD = { startDate: '2026-11-01', endDate: '2026-11-30' };

describe('SalesFilters', () => {
    it('mostra as datas do período', () => {
        render(<SalesFilters period={PERIOD} onPeriodChange={vi.fn()} onAddSale={vi.fn()} />);

        expect(screen.getByLabelText(/Data de Início/)).toHaveValue('2026-11-01');
        expect(screen.getByLabelText(/Data de Fim/)).toHaveValue('2026-11-30');
    });

    it('devolve o período inteiro com a data alterada', () => {
        const onPeriodChange = vi.fn();
        render(
            <SalesFilters period={PERIOD} onPeriodChange={onPeriodChange} onAddSale={vi.fn()} />,
        );

        fireEvent.change(screen.getByLabelText(/Data de Fim/), { target: { value: '2026-12-15' } });

        expect(onPeriodChange).toHaveBeenCalledWith({
            startDate: '2026-11-01',
            endDate: '2026-12-15',
        });
    });

    it('chama onAddSale em "Nova venda"', () => {
        const onAddSale = vi.fn();
        render(<SalesFilters period={PERIOD} onPeriodChange={vi.fn()} onAddSale={onAddSale} />);

        fireEvent.click(screen.getByRole('button', { name: 'Nova venda' }));

        expect(onAddSale).toHaveBeenCalled();
    });
});
