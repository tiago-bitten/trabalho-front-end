import Input from './Input';
import Button from './Button';
import { useEntityForm } from '../hooks/useEntityForm';
import { createCategory, getCategory, updateCategory } from '../services/categoryService';
import '../styles/CategoryForm.css';

const CATEGORY_API = { getById: getCategory, create: createCategory, update: updateCategory };

const EMPTY_CATEGORY = { name: '' };

const CategoryForm = ({ onClose, categoryId }) => {
    const { values, handleChange, save, isEditing } = useEntityForm(
        CATEGORY_API,
        categoryId,
        EMPTY_CATEGORY,
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await save();
        } catch {
            alert('Erro ao salvar categoria');
            return;
        }

        alert('Categoria salva');
        onClose();
    };

    return (
        <div className="category-form-container">
            <h1>{isEditing ? 'Editar Categoria' : 'Adicionar Categoria'}</h1>
            <form onSubmit={handleSubmit}>
                <Input
                    type="text"
                    name="name"
                    placeholder="Nome da Categoria"
                    value={values.name}
                    onChange={handleChange}
                />
                <Button htmlType="submit">Salvar</Button>
            </form>
        </div>
    );
};

export default CategoryForm;
