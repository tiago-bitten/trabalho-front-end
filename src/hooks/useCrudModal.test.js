import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useCrudModal } from './useCrudModal';

describe('useCrudModal', () => {
    it('começa fechado e sem registro', () => {
        const { result } = renderHook(() => useCrudModal());

        expect(result.current.isOpen).toBe(false);
        expect(result.current.selectedId).toBeNull();
    });

    it('open(id) abre para o registro e open() abre para um novo', () => {
        const { result } = renderHook(() => useCrudModal());

        act(() => result.current.open('p1'));
        expect(result.current).toMatchObject({ isOpen: true, selectedId: 'p1' });

        act(() => result.current.close());
        act(() => result.current.open());
        expect(result.current).toMatchObject({ isOpen: true, selectedId: null });
    });

    it('close fecha e esquece o registro', () => {
        const { result } = renderHook(() => useCrudModal());

        act(() => result.current.open('p1'));
        act(() => result.current.close());

        expect(result.current).toMatchObject({ isOpen: false, selectedId: null });
    });
});
