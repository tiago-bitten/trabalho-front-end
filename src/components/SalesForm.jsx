import { useState, useEffect, useContext } from 'react';
import Input from './Input';
import Button from './Button';
import { AuthContext } from '../contexts/AuthContext';
import { listProducts, updateProduct } from '../services/productService';
import { createSale } from '../services/saleService';
import '../styles/SalesForm.css';

const SalesForm = ({ onClose }) => {
    const [products, setProducts] = useState([]);
    const [productId, setProductId] = useState('');
    const [quantity, setQuantity] = useState('');
    const { userId } = useContext(AuthContext);

    useEffect(() => {
        const fetchProducts = async () => {
            setProducts(await listProducts());
        };

        fetchProducts();
    }, []);

    const handleProductChange = (e) => {
        setProductId(e.target.value);
    };

    const handleQuantityChange = (e) => {
        setQuantity(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const product = products.find((p) => p.id === productId);

        if (product && Number(product.stock) >= Number(quantity)) {
            try {
                await createSale({
                    productId,
                    quantity,
                    price: product.price * quantity,
                    dateSale: new Date().toISOString(),
                    userId,
                });

                product.stock -= quantity;
                await updateProduct(productId, product);

                alert('Venda registrada e estoque atualizado');
                onClose();
            } catch {
                alert('Erro ao registrar a venda');
            }
        } else {
            alert(
                `Quantidade indisponível em estoque. Estoque atual: ${product.stock}, quantidade solicitada: ${quantity}`,
            );
        }
    };

    return (
        <div className="sales-form-container">
            <h1>Registrar Venda</h1>
            <form onSubmit={handleSubmit}>
                <select onChange={handleProductChange} value={productId}>
                    <option value="">Escolha um produto</option>
                    {products.map((product) => (
                        <option key={product.id} value={product.id}>
                            {product.name} - Estoque: {product.stock}
                        </option>
                    ))}
                </select>
                <Input
                    type="number"
                    name="quantity"
                    placeholder="Quantidade"
                    onChange={handleQuantityChange}
                />
                <Button type="submit">Registrar Venda</Button>
            </form>
        </div>
    );
};

export default SalesForm;
