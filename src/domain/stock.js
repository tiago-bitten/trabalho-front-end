export const hasEnoughStock = (product, quantity) => Number(product.stock) >= Number(quantity);

/** Devolve uma cópia do produto com o estoque baixado, sem alterar o original. */
export const decreaseStock = (product, quantity) => ({
    ...product,
    stock: Number(product.stock) - Number(quantity),
});

export const saleTotal = (product, quantity) => Number(product.price) * Number(quantity);
