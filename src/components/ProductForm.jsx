import Input from './Input';
import Button from './Button';
import { useEntityForm } from '../hooks/useEntityForm';
import { createProduct, getProduct, updateProduct } from '../services/productService';
import '../styles/ProductForm.css';

const PRODUCT_API = { getById: getProduct, create: createProduct, update: updateProduct };

const EMPTY_PRODUCT = { name: '', description: '', price: '', categoryId: '', stock: '' };

const ProductForm = ({ onClose, productId, categories }) => {
    const { values, handleChange, save, reset, isEditing } = useEntityForm(
        PRODUCT_API,
        productId,
        EMPTY_PRODUCT,
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await save();
        } catch {
            alert('Erro ao salvar produto');
            return;
        }

        alert('Produto salvo com sucesso');
        reset();
        onClose();
    };

    return (
        <div className="product-form-container">
            <h1>{isEditing ? 'Editar Produto' : 'Adicionar Produto'}</h1>
            <form onSubmit={handleSubmit}>
                <Input
                    type="text"
                    name="name"
                    placeholder="Nome do Produto"
                    value={values.name}
                    onChange={handleChange}
                />
                <Input
                    type="text"
                    name="description"
                    placeholder="Descrição"
                    value={values.description}
                    onChange={handleChange}
                />
                <Input
                    type="number"
                    name="price"
                    placeholder="Preço"
                    value={values.price}
                    onChange={handleChange}
                />
                <Input
                    type="number"
                    name="stock"
                    placeholder="Estoque"
                    value={values.stock}
                    onChange={handleChange}
                />
                <select name="categoryId" onChange={handleChange} value={values.categoryId}>
                    <option value="">Escolha uma categoria</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
                <Button htmlType="submit">{isEditing ? 'Salvar' : 'Adicionar'}</Button>
            </form>
        </div>
    );
};

export default ProductForm;
