const saleValue = (sale) => sale.price || 0;

export const calculateTotalSales = (sales) => sales.reduce((sum, sale) => sum + saleValue(sale), 0);

const salesOfCategory = (sales, products, category) => {
    const productIds = new Set(
        products.filter((product) => product.categoryId === category.id).map((p) => p.id),
    );
    return sales.filter((sale) => productIds.has(sale.productId));
};

export const calculateSalesByCategory = (sales, products, categories) =>
    categories.map((category) => {
        const categorySales = salesOfCategory(sales, products, category);
        return {
            category: category.name,
            totalQuantity: categorySales.reduce((sum, sale) => sum + Number(sale.quantity), 0),
            totalValue: calculateTotalSales(categorySales),
        };
    });

/** `price` guarda o total da venda; o valor unitário é derivado dele. */
export const calculateUnitPrice = (sale) => {
    const quantity = Number(sale.quantity);
    return quantity > 0 ? saleValue(sale) / quantity : 0;
};
