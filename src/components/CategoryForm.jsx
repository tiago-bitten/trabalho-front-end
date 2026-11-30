import { useState, useEffect } from 'react';
import Input from './Input';
import Button from './Button';
import { createCategory, getCategory, updateCategory } from '../services/categoryService';
import '../styles/CategoryForm.css';

const CategoryForm = ({ onClose, categoryId }) => {
    const [name, setName] = useState('');

    useEffect(() => {
        if (categoryId) {
            fetchCategory();
        }
    }, [categoryId]);

    const fetchCategory = async () => {
        const data = await getCategory(categoryId);
        setName(data.name);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (categoryId) {
                await updateCategory(categoryId, { name });
            } else {
                await createCategory({ name });
            }
            alert('Categoria salva');
            onClose();
        } catch {
            alert('Erro ao salvar categoria');
        }
    };

    return (
        <div className="category-form-container">
            <h1>{categoryId ? 'Editar Categoria' : 'Adicionar Categoria'}</h1>
            <form onSubmit={handleSubmit}>
                <Input
                    type="text"
                    name="name"
                    placeholder="Nome da Categoria"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <Button type="submit">Salvar</Button>
            </form>
        </div>
    );
};

export default CategoryForm;
