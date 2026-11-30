import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useCrudModal } from './useCrudModal';

describe('useCrudModal', () => {
    it('começa fechado e sem registro', () => {
        const { result } = renderHook(() => useCrudModal());

        expect(result.current.isOpen).toBe(false);
        expect(result.current.recordId).toBeNull();
    });

    it('open(id) abre com o registro e close fecha', () => {
        const { result } = renderHook(() => useCrudModal());

        act(() => result.current.open('p1'));
        expect(result.current).toMatchObject({ isOpen: true, recordId: 'p1' });

        act(() => result.current.close());
        expect(result.current.isOpen).toBe(false);
    });

    it('open() sem id limpa o registro anterior', () => {
        const { result } = renderHook(() => useCrudModal());

        act(() => result.current.open('p1'));
        act(() => result.current.close());
        act(() => result.current.open());

        expect(result.current).toMatchObject({ isOpen: true, recordId: null });
    });
});
