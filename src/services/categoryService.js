import { v4 as uuidv4 } from 'uuid';
import { apiClient } from './apiClient';

const CATEGORIES = '/categories';

export const listCategories = () => apiClient.get(CATEGORIES);

export const getCategory = (id) => apiClient.get(`${CATEGORIES}/${id}`);

export const createCategory = (category) =>
    apiClient.post(CATEGORIES, { id: uuidv4(), ...category });

export const updateCategory = (id, category) =>
    apiClient.put(`${CATEGORIES}/${id}`, { ...category, id });

export const deleteCategory = (id) => apiClient.remove(`${CATEGORIES}/${id}`);
