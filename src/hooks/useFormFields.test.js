import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useFormFields } from './useFormFields';

describe('useFormFields', () => {
    it('começa com os valores iniciais', () => {
        const { result } = renderHook(() => useFormFields({ email: '', password: '' }));

        expect(result.current[0]).toEqual({ email: '', password: '' });
    });

    it('atualiza só o campo indicado pelo name do evento', () => {
        const { result } = renderHook(() => useFormFields({ email: '', password: '' }));

        act(() => result.current[1]({ target: { name: 'email', value: 'a@b.com' } }));

        expect(result.current[0]).toEqual({ email: 'a@b.com', password: '' });
    });
});
