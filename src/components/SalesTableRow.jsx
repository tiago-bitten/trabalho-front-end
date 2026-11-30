import { calculateUnitPrice } from '../domain/salesMetrics';

const formatCurrency = (value) => `R$${Number(value || 0).toFixed(2)}`;

const SalesTableRow = ({ sale, getProductName, getUserName }) => {
    return (
        <tr>
            <td>{getProductName(sale.productId)}</td>
            <td>{sale.quantity}</td>
            <td>{formatCurrency(calculateUnitPrice(sale))}</td>
            <td>{formatCurrency(sale.price)}</td>
            <td>{new Date(sale.dateSale).toLocaleString()}</td>
            <td>{getUserName(sale.userId)}</td>
        </tr>
    );
};

export default SalesTableRow;
