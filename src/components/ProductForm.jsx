import { useState, useEffect } from 'react';
import Input from './Input';
import Button from './Button';
import { createProduct, getProduct, updateProduct } from '../services/productService';
import '../styles/ProductForm.css';

const ProductForm = ({ onClose, productId, categories }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [stock, setStock] = useState('');

    useEffect(() => {
        if (productId) {
            const fetchProduct = async () => {
                const data = await getProduct(productId);
                setName(data.name);
                setDescription(data.description);
                setPrice(data.price);
                setCategoryId(data.categoryId);
                setStock(data.stock);
            };

            fetchProduct();
        }
    }, [productId]);

    const handleNameChange = (e) => {
        setName(e.target.value);
    };

    const handleDescriptionChange = (e) => {
        setDescription(e.target.value);
    };

    const handlePriceChange = (e) => {
        setPrice(e.target.value);
    };

    const handleCategoryChange = (e) => {
        setCategoryId(e.target.value);
    };

    const handleStockChange = (e) => {
        setStock(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const product = { name, description, price, categoryId, stock };

        try {
            if (productId) {
                await updateProduct(productId, product);
            } else {
                await createProduct(product);
            }
            alert('Produto salvo com sucesso');
            handleCancel();
        } catch {
            alert('Erro ao salvar produto');
        }
    };

    const handleCancel = () => {
        setName('');
        setDescription('');
        setPrice('');
        setCategoryId('');
        setStock('');
        onClose();
    };

    return (
        <div className="product-form-container">
            <h1>{productId ? 'Editar Produto' : 'Adicionar Produto'}</h1>
            <form onSubmit={handleSubmit}>
                <Input
                    type="text"
                    name="name"
                    placeholder="Nome do Produto"
                    value={name}
                    onChange={handleNameChange}
                />
                <Input
                    type="text"
                    name="description"
                    placeholder="Descrição"
                    value={description}
                    onChange={handleDescriptionChange}
                />
                <Input
                    type="number"
                    name="price"
                    placeholder="Preço"
                    value={price}
                    onChange={handlePriceChange}
                />
                <Input
                    type="number"
                    name="stock"
                    placeholder="Estoque"
                    value={stock}
                    onChange={handleStockChange}
                />
                <select onChange={handleCategoryChange} value={categoryId}>
                    <option value="">Escolha uma categoria</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
                <Button type="submit">{productId ? 'Salvar' : 'Adicionar'}</Button>
            </form>
        </div>
    );
};

export default ProductForm;
