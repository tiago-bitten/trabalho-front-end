import Button from './Button';
import '../styles/SalesFilters.css';

const SalesFilters = ({ period, onPeriodChange, onAddSale }) => {
    const handleDateChange = (e) => onPeriodChange({ ...period, [e.target.name]: e.target.value });

    return (
        <div className="filters">
            <Button type="button" onClick={onAddSale}>
                Nova venda
            </Button>
            <div className="date-filters">
                <label>
                    Data de Início:
                    <input
                        type="date"
                        name="startDate"
                        value={period.startDate}
                        onChange={handleDateChange}
                    />
                </label>
                <label>
                    Data de Fim:
                    <input
                        type="date"
                        name="endDate"
                        value={period.endDate}
                        onChange={handleDateChange}
                    />
                </label>
            </div>
        </div>
    );
};

export default SalesFilters;
