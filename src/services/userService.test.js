import { describe, expect, it } from 'vitest';
import { callsTo, mockFetch } from '../test/mockFetch';
import { createUser, findUserByCredentials } from './userService';

describe('userService', () => {
    it('retorna o primeiro usuário com as credenciais informadas', async () => {
        const fetchMock = mockFetch({ 'GET /users': [{ id: 'u1', email: 'a@b.com' }] });

        const user = await findUserByCredentials('a@b.com', '123');

        expect(user).toEqual({ id: 'u1', email: 'a@b.com' });
        expect(fetchMock.mock.calls[0][0]).toContain('email=a%40b.com&password=123');
    });

    it('retorna null quando nenhum usuário confere', async () => {
        mockFetch({ 'GET /users': [] });

        await expect(findUserByCredentials('x@y.com', '0')).resolves.toBeNull();
    });

    it('lança erro quando a API falha', async () => {
        mockFetch({ 'GET /users': { ok: false } });

        await expect(findUserByCredentials('a@b.com', '123')).rejects.toThrow(
            'Não foi possível validar as credenciais.',
        );
    });

    it('cria o usuário com um id gerado', async () => {
        const fetchMock = mockFetch();

        await createUser({ name: 'Ana', email: 'ana@b.com' });

        const [post] = callsTo(fetchMock, 'POST /users');
        expect(post.body).toMatchObject({ name: 'Ana', email: 'ana@b.com' });
        expect(post.body.id).toEqual(expect.any(String));
    });

    it('lança erro quando não consegue criar o usuário', async () => {
        mockFetch({ 'POST /users': { ok: false } });

        await expect(createUser({ name: 'Ana' })).rejects.toThrow(
            'Não foi possível criar a conta.',
        );
    });
});
