import { useEffect, useState } from 'react';
import { isWithinPeriod } from '../domain/period';

const EMPTY_DATA = { sales: [], products: [], categories: [], users: [] };

/**
 * Carrega as vendas do período e os cadastros que a tela de vendas mostra.
 * `api` precisa ter listSales, listProducts, listCategories e listUsers; use uma constante de módulo.
 * `version` vem do useReload: mudar o valor força uma nova carga.
 */
export const useSalesData = (api, period, version) => {
    const [data, setData] = useState(EMPTY_DATA);

    useEffect(() => {
        let active = true;

        const load = async () => {
            const [sales, products, categories, users] = await Promise.all([
                api.listSales(),
                api.listProducts(),
                api.listCategories(),
                api.listUsers(),
            ]);

            if (active) {
                const salesInPeriod = sales.filter((sale) => isWithinPeriod(sale.dateSale, period));
                setData({ sales: salesInPeriod, products, categories, users });
            }
        };

        load();

        return () => {
            active = false;
        };
    }, [api, period, version]);

    return data;
};
