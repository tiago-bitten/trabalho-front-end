import { v4 as uuidv4 } from 'uuid';
import { apiClient } from './apiClient';

const USERS = '/users';

export const listUsers = () => apiClient.get(USERS);

export const findUserByCredentials = async (email, password) => {
    const query = new URLSearchParams({ email, password });

    try {
        const users = await apiClient.get(`${USERS}?${query}`);
        return users[0] ?? null;
    } catch {
        throw new Error('Não foi possível validar as credenciais.');
    }
};

export const createUser = async (userData) => {
    try {
        await apiClient.post(USERS, { id: uuidv4(), ...userData });
    } catch {
        throw new Error('Não foi possível criar a conta.');
    }
};
