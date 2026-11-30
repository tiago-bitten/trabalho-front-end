import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { callsTo, mockFetch } from '../test/mockFetch';
import CategoryForm from './CategoryForm';

describe('CategoryForm', () => {
    it('cria uma categoria nova com POST', async () => {
        const fetchMock = mockFetch();
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
        const onClose = vi.fn();
        render(<CategoryForm onClose={onClose} categoryId={null} />);

        await userEvent.type(screen.getByPlaceholderText('Nome da Categoria'), 'Jardinagem');
        await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

        const [post] = callsTo(fetchMock, 'POST /categories');
        expect(post.body).toMatchObject({ name: 'Jardinagem', id: expect.any(String) });
        expect(alertSpy).toHaveBeenCalledWith('Categoria salva');
        expect(onClose).toHaveBeenCalled();
    });

    it('carrega a categoria e salva a edição com PUT', async () => {
        const fetchMock = mockFetch({ 'GET /categories/c1': { id: 'c1', name: 'Ferramentas' } });
        vi.spyOn(window, 'alert').mockImplementation(() => {});
        render(<CategoryForm onClose={vi.fn()} categoryId="c1" />);

        await screen.findByDisplayValue('Ferramentas');
        await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

        const [put] = callsTo(fetchMock, 'PUT /categories/c1');
        expect(put.body).toEqual({ id: 'c1', name: 'Ferramentas' });
    });

    it('avisa quando a API recusa a categoria', async () => {
        mockFetch({ 'POST /categories': { ok: false } });
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
        render(<CategoryForm onClose={vi.fn()} categoryId={null} />);

        await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

        expect(alertSpy).toHaveBeenCalledWith('Erro ao salvar categoria');
    });
});
