import { useEffect, useMemo, useState } from 'react';
import Modal from '../components/Modal';
import SalesForm from '../components/SalesForm';
import SalesTable from '../components/SalesTable';
import SalesFilters from '../components/SalesFilters';
import SalesCharts from '../components/SalesCharts';
import { currentMonthRange } from '../domain/period';
import { filterSalesByPeriod, salesByCategory, totalSold } from '../domain/salesMetrics';
import { listCategories } from '../services/categoryService';
import { listProducts } from '../services/productService';
import { listSales } from '../services/saleService';
import { listUsers } from '../services/userService';
import '../styles/SalesList.css';

const SalesList = () => {
    const [allSales, setAllSales] = useState([]);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [users, setUsers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [startDate, setStartDate] = useState(() => currentMonthRange().startDate);
    const [endDate, setEndDate] = useState(() => currentMonthRange().endDate);

    useEffect(() => {
        const loadData = async () => {
            const [salesData, productsData, categoriesData, usersData] = await Promise.all([
                listSales(),
                listProducts(),
                listCategories(),
                listUsers(),
            ]);
            setAllSales(salesData);
            setProducts(productsData);
            setCategories(categoriesData);
            setUsers(usersData);
        };

        loadData();
    }, []);

    const sales = useMemo(
        () => filterSalesByPeriod(allSales, { startDate, endDate }),
        [allSales, startDate, endDate],
    );
    const total = useMemo(() => totalSold(sales), [sales]);
    const categoryMetrics = useMemo(
        () => salesByCategory(sales, products, categories),
        [sales, products, categories],
    );

    return (
        <div className="sales-list-container">
            <h1>Vendas</h1>
            <SalesFilters
                startDate={startDate}
                endDate={endDate}
                setStartDate={setStartDate}
                setEndDate={setEndDate}
                onAddSale={() => setShowModal(true)}
            />
            <SalesTable sales={sales} products={products} users={users} />
            <div className="total-sales">
                <h2>Total Vendido: R${total.toFixed(2)}</h2>
            </div>
            <SalesCharts salesByCategory={categoryMetrics} />
            <Modal show={showModal} onClose={() => setShowModal(false)}>
                <SalesForm onClose={() => setShowModal(false)} />
            </Modal>
        </div>
    );
};

export default SalesList;
