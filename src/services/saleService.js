import { v4 as uuidv4 } from 'uuid';
import { apiClient } from './apiClient';

const SALES = '/sales';

export const listSales = () => apiClient.get(SALES);

export const createSale = (sale) => apiClient.post(SALES, { id: uuidv4(), ...sale });
