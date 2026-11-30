import { useState, useEffect } from 'react';
import Button from '../components/Button';
import Modal from '../components/Modal';
import CategoryForm from '../components/CategoryForm';
import { useCrudModal } from '../hooks/useCrudModal';
import { useReload } from '../hooks/useReload';
import { deleteCategory, listCategories } from '../services/categoryService';
import '../styles/CategoryList.css';

const CategoryList = () => {
    const [categories, setCategories] = useState([]);
    const formModal = useCrudModal();
    const [version, reload] = useReload();

    useEffect(() => {
        const fetchCategories = async () => {
            setCategories(await listCategories());
        };

        fetchCategories();
    }, [version]);

    const closeForm = () => {
        formModal.close();
        reload();
    };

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
            <Modal show={formModal.isOpen} onClose={closeForm}>
                <CategoryForm onClose={closeForm} categoryId={formModal.recordId} />
            </Modal>
        </div>
    );
};

export default CategoryList;
