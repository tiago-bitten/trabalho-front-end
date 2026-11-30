import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { callsTo, mockFetch } from '../test/mockFetch';
import ProductForm from './ProductForm';

const CATEGORIES = [{ id: 'c1', name: 'Ferramentas' }];
const DRILL = {
    id: 'p1',
    name: 'Furadeira',
    description: 'Furadeira elétrica',
    price: '200.00',
    categoryId: 'c1',
    stock: 20,
};

describe('ProductForm', () => {
    it('cria um produto novo com POST', async () => {
        const fetchMock = mockFetch();
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
        const onClose = vi.fn();
        render(<ProductForm onClose={onClose} productId={null} categories={CATEGORIES} />);

        await userEvent.type(screen.getByPlaceholderText('Nome do Produto'), 'Martelo');
        await userEvent.type(screen.getByPlaceholderText('Descrição'), 'Martelo de aço');
        await userEvent.type(screen.getByPlaceholderText('Preço'), '50');
        await userEvent.type(screen.getByPlaceholderText('Estoque'), '10');
        await userEvent.selectOptions(screen.getByRole('combobox'), 'c1');
        await userEvent.click(screen.getByRole('button', { name: 'Adicionar' }));

        const [post] = callsTo(fetchMock, 'POST /products');
        expect(post.body).toMatchObject({
            name: 'Martelo',
            description: 'Martelo de aço',
            price: '50',
            categoryId: 'c1',
            stock: '10',
        });
        expect(post.body.id).toEqual(expect.any(String));
        expect(alertSpy).toHaveBeenCalledWith('Produto salvo com sucesso');
        expect(onClose).toHaveBeenCalled();
    });

    it('carrega o produto e salva a edição com PUT', async () => {
        const fetchMock = mockFetch({ 'GET /products/p1': DRILL });
        vi.spyOn(window, 'alert').mockImplementation(() => {});
        render(<ProductForm onClose={vi.fn()} productId="p1" categories={CATEGORIES} />);

        const nameInput = await screen.findByDisplayValue('Furadeira');
        await userEvent.clear(nameInput);
        await userEvent.type(nameInput, 'Furadeira 2');
        await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

        const [put] = callsTo(fetchMock, 'PUT /products/p1');
        expect(put.body).toMatchObject({ ...DRILL, name: 'Furadeira 2' });
    });

    it('avisa quando a API recusa o produto', async () => {
        mockFetch({ 'POST /products': { ok: false } });
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
        const onClose = vi.fn();
        render(<ProductForm onClose={onClose} productId={null} categories={CATEGORIES} />);

        await userEvent.click(screen.getByRole('button', { name: 'Adicionar' }));

        expect(alertSpy).toHaveBeenCalledWith('Erro ao salvar produto');
        expect(onClose).not.toHaveBeenCalled();
    });
});
