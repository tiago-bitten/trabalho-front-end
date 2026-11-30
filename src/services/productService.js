import { v4 as uuidv4 } from 'uuid';
import { apiClient } from './apiClient';

const PRODUCTS = '/products';

export const listProducts = () => apiClient.get(PRODUCTS);

export const getProduct = (id) => apiClient.get(`${PRODUCTS}/${id}`);

export const createProduct = (product) => apiClient.post(PRODUCTS, { id: uuidv4(), ...product });

export const updateProduct = (id, product) =>
    apiClient.put(`${PRODUCTS}/${id}`, { ...product, id });

export const deleteProduct = (id) => apiClient.remove(`${PRODUCTS}/${id}`);
