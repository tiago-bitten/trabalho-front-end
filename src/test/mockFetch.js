import { vi } from 'vitest';

const API_BASE_URL = 'http://localhost:5000';

const toRouteKey = (url, options = {}) => {
    const method = options.method ?? 'GET';
    const path = url.replace(API_BASE_URL, '').split('?')[0];
    return `${method} ${path}`;
};

const jsonResponse = (body, ok = true) => ({
    ok,
    status: ok ? 200 : 500,
    json: async () => structuredClone(body),
});

/**
 * Substitui o fetch global por um mock que responde por rota.
 * Ex.: mockFetch({ 'GET /products': [...], 'POST /sales': { ok: false } })
 */
export const mockFetch = (routes = {}) => {
    const fetchMock = vi.fn(async (url, options) => {
        const route = routes[toRouteKey(url, options)];

        if (route && route.ok === false) {
            return jsonResponse(null, false);
        }

        return jsonResponse(route ?? {});
    });

    vi.stubGlobal('fetch', fetchMock);
    return fetchMock;
};

/** Retorna as chamadas feitas para uma rota, com o corpo já convertido de JSON. */
export const callsTo = (fetchMock, routeKey) =>
    fetchMock.mock.calls
        .filter(([url, options]) => toRouteKey(url, options) === routeKey)
        .map(([url, options]) => ({
            url,
            body: options?.body ? JSON.parse(options.body) : undefined,
        }));
