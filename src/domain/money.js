/** Formata um valor em reais no padrão das telas: R$ seguido de 2 casas decimais. */
export const formatCurrency = (value) => `R$${Number(value || 0).toFixed(2)}`;
