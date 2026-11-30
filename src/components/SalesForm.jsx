import { useState, useEffect, useContext } from 'react';
import Input from './Input';
import Button from './Button';
import { AuthContext } from '../contexts/AuthContext';
import { listProducts, updateProduct } from '../services/productService';
import { createSale } from '../services/saleService';
import { decreaseStock, hasEnoughStock, saleTotal } from '../domain/stock';
import '../styles/SalesForm.css';

const NO_PRODUCT_MESSAGE = 'Escolha um produto antes de registrar a venda';

const outOfStockMessage = (product, quantity) =>
    `Quantidade indisponível em estoque. Estoque atual: ${product.stock}, quantidade solicitada: ${quantity}`;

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

    const registerSale = async (product) => {
        try {
            await createSale({
                productId,
                quantity,
                price: saleTotal(product, quantity),
                dateSale: new Date().toISOString(),
                userId,
            });
            await updateProduct(productId, decreaseStock(product, quantity));

            alert('Venda registrada e estoque atualizado');
            onClose();
        } catch {
            alert('Erro ao registrar a venda');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const product = products.find((p) => p.id === productId);

        if (!product) {
            alert(NO_PRODUCT_MESSAGE);
            return;
        }

        if (!hasEnoughStock(product, quantity)) {
            alert(outOfStockMessage(product, quantity));
            return;
        }

        await registerSale(product);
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
                <Button htmlType="submit">Registrar Venda</Button>
            </form>
        </div>
    );
};

export default SalesForm;
