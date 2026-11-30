import CategoryPieChart from './CategoryPieChart';
import '../styles/SalesCharts.css';

const CHARTS = [
    { title: 'Quantidade Vendida por Categoria', dataKey: 'totalQuantity', fill: '#8884d8' },
    { title: 'Valor Vendido por Categoria', dataKey: 'totalValue', fill: '#82ca9d' },
];

const SalesCharts = ({ salesByCategory }) => (
    <div className="charts">
        {CHARTS.map((chart) => (
            <CategoryPieChart key={chart.dataKey} data={salesByCategory} {...chart} />
        ))}
    </div>
);

export default SalesCharts;
