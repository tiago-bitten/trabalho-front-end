import { useState, useEffect } from 'react';
import Button from '../components/Button';
import Modal from '../components/Modal';
import CategoryForm from '../components/CategoryForm';
import { useCrudModal } from '../hooks/useCrudModal';
import { deleteCategory, listCategories } from '../services/categoryService';
import '../styles/CategoryList.css';

const CategoryList = () => {
    const [categories, setCategories] = useState([]);
    const formModal = useCrudModal();

    useEffect(() => {
        const fetchCategories = async () => {
            setCategories(await listCategories());
        };

        fetchCategories();
    }, []);

    const handleDelete = async (id) => {
        await deleteCategory(id);
        setCategories(categories.filter((category) => category.id !== id));
    };

    return (
        <div className="category-list-container">
            <h1>Categorias</h1>
            <Button onClick={() => formModal.open()}>Nova categoria</Button>
            <div className="category-cards">
                {categories.map((category) => (
                    <div key={category.id} className="category-card">
                        <div className="category-info">
                            <h2>{category.name}</h2>
                        </div>
                        <div className="category-actions">
                            <Button onClick={() => formModal.open(category.id)}>Editar</Button>
                            <Button onClick={() => handleDelete(category.id)}>Excluir</Button>
                        </div>
                    </div>
                ))}
            </div>
            <Modal show={formModal.isOpen} onClose={formModal.close}>
                <CategoryForm onClose={formModal.close} categoryId={formModal.selectedId} />
            </Modal>
        </div>
    );
};

export default CategoryList;
