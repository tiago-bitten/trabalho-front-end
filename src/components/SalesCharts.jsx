import CategoryPieChart from './CategoryPieChart';
import '../styles/SalesCharts.css';

const SalesCharts = ({ salesByCategory }) => (
    <div className="charts">
        <CategoryPieChart
            title="Quantidade Vendida por Categoria"
            data={salesByCategory}
            dataKey="totalQuantity"
            fill="#8884d8"
        />
        <CategoryPieChart
            title="Valor Vendido por Categoria"
            data={salesByCategory}
            dataKey="totalValue"
            fill="#82ca9d"
        />
    </div>
);

export default SalesCharts;
