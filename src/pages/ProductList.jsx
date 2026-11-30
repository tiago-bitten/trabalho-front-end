import { useState, useEffect } from 'react';
import Button from '../components/Button';
import Modal from '../components/Modal';
import ProductForm from '../components/ProductForm';
import ProductTable from '../components/ProductTable';
import ConfirmationModal from '../components/ConfirmationModal';
import { useCrudModal } from '../hooks/useCrudModal';
import { listCategories } from '../services/categoryService';
import { deleteProduct, listProducts } from '../services/productService';
import '../styles/ProductList.css';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const formModal = useCrudModal();
    const deleteModal = useCrudModal();

    useEffect(() => {
        const fetchProducts = async () => {
            setProducts(await listProducts());
        };

        const fetchCategories = async () => {
            setCategories(await listCategories());
        };

        fetchProducts();
        fetchCategories();
    }, []);

    const handleDeleteConfirm = async () => {
        const productId = deleteModal.selectedId;
        await deleteProduct(productId);

        setProducts(products.filter((product) => product.id !== productId));
        deleteModal.close();
    };

    return (
        <div className="product-list-container">
            <h1>Produtos</h1>
            <Button onClick={() => formModal.open()}>Novo produto</Button>
            <ProductTable
                products={products}
                categories={categories}
                onEdit={formModal.open}
                onDelete={deleteModal.open}
            />
            <Modal show={formModal.isOpen} onClose={formModal.close}>
                <ProductForm
                    onClose={formModal.close}
                    productId={formModal.selectedId}
                    categories={categories}
                />
            </Modal>
            <ConfirmationModal
                show={deleteModal.isOpen}
                onClose={deleteModal.close}
                onConfirm={handleDeleteConfirm}
                message="Você tem certeza que deseja excluir?"
                subMessage=" Esta operação será irreversível."
            />
        </div>
    );
};

export default ProductList;
