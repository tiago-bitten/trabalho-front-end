import { API_BASE_URL } from '../config/api';

const JSON_HEADERS = { 'Content-Type': 'application/json' };

export class ApiError extends Error {
    constructor(method, path, status) {
        super(`Falha em ${method} ${path} (HTTP ${status})`);
        this.name = 'ApiError';
        this.status = status;
    }
}

const request = async (method, path, body) => {
    const hasBody = body !== undefined;
    const response = await fetch(`${API_BASE_URL}${path}`, {
        method,
        headers: hasBody ? JSON_HEADERS : undefined,
        body: hasBody ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
        throw new ApiError(method, path, response.status);
    }

    return response.json();
};

export const apiClient = {
    get: (path) => request('GET', path),
    post: (path, body) => request('POST', path, body),
    put: (path, body) => request('PUT', path, body),
    remove: (path) => request('DELETE', path),
};
