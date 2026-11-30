import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SalesCharts from './SalesCharts';

describe('SalesCharts', () => {
    it('mostra um gráfico de quantidade e um de valor', () => {
        render(<SalesCharts salesByCategory={[]} />);

        expect(screen.getByText('Quantidade Vendida por Categoria')).toBeInTheDocument();
        expect(screen.getByText('Valor Vendido por Categoria')).toBeInTheDocument();
    });
});
