import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useEntityForm } from './useEntityForm';

const EMPTY = { name: '' };

const fakeApi = () => ({
    getById: vi.fn(async (id) => ({ id, name: 'Elétricas' })),
    create: vi.fn(async () => ({})),
    update: vi.fn(async () => ({})),
});

describe('useEntityForm', () => {
    it('sem id, começa vazio e salva com create', async () => {
        const api = fakeApi();
        const { result } = renderHook(() => useEntityForm(api, null, EMPTY));

        act(() => result.current.handleChange({ target: { name: 'name', value: 'Nova' } }));
        await act(() => result.current.save());

        expect(result.current.isEditing).toBe(false);
        expect(api.getById).not.toHaveBeenCalled();
        expect(api.create).toHaveBeenCalledWith({ name: 'Nova' });
    });

    it('com id, carrega a entidade e salva com update', async () => {
        const api = fakeApi();
        const { result } = renderHook(() => useEntityForm(api, 'c1', EMPTY));

        await waitFor(() => expect(result.current.values.name).toBe('Elétricas'));
        await act(() => result.current.save());

        expect(result.current.isEditing).toBe(true);
        expect(api.update).toHaveBeenCalledWith('c1', { id: 'c1', name: 'Elétricas' });
    });

    it('reset volta para os valores vazios', async () => {
        const api = fakeApi();
        const { result } = renderHook(() => useEntityForm(api, 'c1', EMPTY));
        await waitFor(() => expect(result.current.values.name).toBe('Elétricas'));

        act(() => result.current.reset());

        expect(result.current.values).toEqual(EMPTY);
    });
});
