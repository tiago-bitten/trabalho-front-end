import { useState, useMemo } from 'react';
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
import { useSalesData } from '../hooks/useSalesData';
import { currentMonthPeriod } from '../domain/period';
import { calculateSalesByCategory, calculateTotalSales } from '../domain/salesMetrics';
import { formatCurrency } from '../domain/money';
import '../styles/SalesList.css';

const SALES_DATA_API = { listSales, listProducts, listCategories, listUsers };

const SalesList = () => {
    const [showModal, setShowModal] = useState(false);
    const [period, setPeriod] = useState(currentMonthPeriod);
    const [version, reload] = useReload();
    const { sales, products, categories, users } = useSalesData(SALES_DATA_API, period, version);

    const closeSaleForm = () => {
        setShowModal(false);
        reload();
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
