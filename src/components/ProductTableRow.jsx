import Button from './Button';
import { formatCurrency } from '../domain/money';
import '../styles/ProductTableRow.css';

const ProductTableRow = ({ product, getCategoryName, onEdit, onDelete }) => {
    return (
        <tr>
            <td>{product.name}</td>
            <td>{product.description}</td>
            <td>{formatCurrency(product.price)}</td>
            <td>{getCategoryName(product.categoryId)}</td>
            <td>{product.stock}</td>
            <td>
                <Button variant="edit-button" onClick={() => onEdit(product.id)}>
                    Editar
                </Button>
                <Button variant="delete-button" onClick={() => onDelete(product.id)}>
                    Excluir
                </Button>
            </td>
        </tr>
    );
};

export default ProductTableRow;
