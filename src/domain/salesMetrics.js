import { isWithinPeriod } from './period';

const saleValue = (sale) => sale.price || 0;

export const filterSalesByPeriod = (sales, period) =>
    sales.filter((sale) => isWithinPeriod(sale.dateSale, period));

export const totalSold = (sales) => sales.reduce((sum, sale) => sum + saleValue(sale), 0);

const salesOfCategory = (sales, products, categoryId) => {
    const productIds = new Set(
        products.filter((product) => product.categoryId === categoryId).map((p) => p.id),
    );
    return sales.filter((sale) => productIds.has(sale.productId));
};

/** Quantidade e valor vendidos em cada categoria, na ordem das categorias. */
export const salesByCategory = (sales, products, categories) =>
    categories.map((category) => {
        const categorySales = salesOfCategory(sales, products, category.id);
        return {
            category: category.name,
            totalQuantity: categorySales.reduce((sum, sale) => sum + Number(sale.quantity), 0),
            totalValue: totalSold(categorySales),
        };
    });
