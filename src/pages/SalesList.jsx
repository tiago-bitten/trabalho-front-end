import { useState, useEffect, useMemo } from 'react';
import Modal from '../components/Modal';
import SalesForm from '../components/SalesForm';
import SalesTable from '../components/SalesTable';
import SalesFilters from '../components/SalesFilters';
import SalesCharts from '../components/SalesCharts';
import { listCategories } from '../services/categoryService';
import { listProducts } from '../services/productService';
import { listSales } from '../services/saleService';
import { listUsers } from '../services/userService';
import { useReload } from '../hooks/useReload';
import { currentMonthPeriod, isWithinPeriod } from '../domain/period';
import { calculateSalesByCategory, calculateTotalSales } from '../domain/salesMetrics';
import { formatCurrency } from '../domain/money';
import '../styles/SalesList.css';

const SalesList = () => {
    const [sales, setSales] = useState([]);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [users, setUsers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [period, setPeriod] = useState(currentMonthPeriod);
    const [version, reload] = useReload();

    useEffect(() => {
        fetchData();
    }, [period, version]);

    const closeSaleForm = () => {
        setShowModal(false);
        reload();
    };

    const fetchData = async () => {
        await fetchProducts();
        await fetchCategories();
        await fetchUsers();
        await fetchSales();
    };

    const fetchSales = async () => {
        const data = await listSales();
        const filteredData = data.filter((sale) => isWithinPeriod(sale.dateSale, period));
        setSales(filteredData);
    };

    const fetchProducts = async () => {
        setProducts(await listProducts());
    };

    const fetchCategories = async () => {
        setCategories(await listCategories());
    };

    const fetchUsers = async () => {
        setUsers(await listUsers());
    };

    const totalSales = useMemo(() => calculateTotalSales(sales), [sales]);
    const salesByCategory = useMemo(
        () => calculateSalesByCategory(sales, products, categories),
        [sales, products, categories],
    );

    return (
        <div className="sales-list-container">
            <h1>Vendas</h1>
            <SalesFilters
                period={period}
                onPeriodChange={setPeriod}
                onAddSale={() => setShowModal(true)}
            />
            <SalesTable sales={sales} products={products} users={users} />
            <div className="total-sales">
                <h2>Total Vendido: {formatCurrency(totalSales)}</h2>
            </div>
            <SalesCharts salesByCategory={salesByCategory} />
            <Modal show={showModal} onClose={closeSaleForm}>
                <SalesForm onClose={closeSaleForm} />
            </Modal>
        </div>
    );
};

export default SalesList;
