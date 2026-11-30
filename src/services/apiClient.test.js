import { describe, expect, it, vi } from 'vitest';
import { ApiError, apiClient } from './apiClient';

const stubFetch = (response) => {
    const fetchMock = vi.fn(async () => response);
    vi.stubGlobal('fetch', fetchMock);
    return fetchMock;
};

const okResponse = (body) => ({ ok: true, status: 200, json: async () => body });

describe('apiClient', () => {
    it('get monta a URL a partir da base e devolve o JSON', async () => {
        const fetchMock = stubFetch(okResponse([{ id: 'p1' }]));

        const data = await apiClient.get('/products');

        expect(data).toEqual([{ id: 'p1' }]);
        expect(fetchMock).toHaveBeenCalledWith('http://localhost:5000/products', {
            method: 'GET',
            headers: undefined,
            body: undefined,
        });
    });

    it.each([
        ['post', 'POST'],
        ['put', 'PUT'],
    ])('%s envia o corpo em JSON', async (fn, method) => {
        const fetchMock = stubFetch(okResponse({}));

        await apiClient[fn]('/categories/c1', { name: 'Elétricas' });

        expect(fetchMock).toHaveBeenCalledWith('http://localhost:5000/categories/c1', {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: '{"name":"Elétricas"}',
        });
    });

    it('remove usa DELETE', async () => {
        const fetchMock = stubFetch(okResponse({}));

        await apiClient.remove('/products/p1');

        expect(fetchMock.mock.calls[0][1].method).toBe('DELETE');
    });

    it('lança ApiError com o status quando a resposta não é ok', async () => {
        stubFetch({ ok: false, status: 404, json: async () => null });

        const error = await apiClient.get('/products/x').catch((e) => e);

        expect(error).toBeInstanceOf(ApiError);
        expect(error.status).toBe(404);
        expect(error.message).toBe('Falha em GET /products/x (HTTP 404)');
    });
});
