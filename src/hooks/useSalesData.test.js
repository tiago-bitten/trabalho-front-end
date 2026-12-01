import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useSalesData } from './useSalesData';

const PERIOD = { startDate: '2026-11-01', endDate: '2026-11-30' };

const makeApi = () => ({
    listSales: vi.fn().mockResolvedValue([
        { id: 's1', dateSale: '2026-11-10T12:00:00.000Z' },
        { id: 's2', dateSale: '2025-11-10T12:00:00.000Z' },
    ]),
    listProducts: vi.fn().mockResolvedValue([{ id: 'p1' }]),
    listCategories: vi.fn().mockResolvedValue([{ id: 'c1' }]),
    listUsers: vi.fn().mockResolvedValue([{ id: 'u1' }]),
});

describe('useSalesData', () => {
    it('carrega os cadastros e só as vendas do período', async () => {
        const api = makeApi();
        const { result } = renderHook(() => useSalesData(api, PERIOD, 0));

        await waitFor(() => expect(result.current.sales).toHaveLength(1));
        expect(result.current).toEqual({
            sales: [{ id: 's1', dateSale: '2026-11-10T12:00:00.000Z' }],
            products: [{ id: 'p1' }],
            categories: [{ id: 'c1' }],
            users: [{ id: 'u1' }],
        });
    });

    it('carrega de novo quando a versão muda', async () => {
        const api = makeApi();
        const { result, rerender } = renderHook(
            ({ version }) => useSalesData(api, PERIOD, version),
            {
                initialProps: { version: 0 },
            },
        );
        await waitFor(() => expect(result.current.sales).toHaveLength(1));

        rerender({ version: 1 });

        await waitFor(() => expect(api.listSales).toHaveBeenCalledTimes(2));
    });
});
