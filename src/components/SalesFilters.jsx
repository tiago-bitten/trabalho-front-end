import Button from './Button';
import '../styles/SalesFilters.css';

const SalesFilters = ({ period, onPeriodChange, onAddSale }) => {
    const changeField = (field) => (event) =>
        onPeriodChange({ ...period, [field]: event.target.value });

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
                        value={period.startDate}
                        onChange={changeField('startDate')}
                    />
                </label>
                <label>
                    Data de Fim:
                    <input type="date" value={period.endDate} onChange={changeField('endDate')} />
                </label>
            </div>
        </div>
    );
};

export default SalesFilters;
