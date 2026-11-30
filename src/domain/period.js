const pad = (value) => String(value).padStart(2, '0');

/** Formata uma data local no padrão do <input type="date"> (AAAA-MM-DD). */
export const toInputDate = (date) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** Primeiro e último dia do mês da data informada. */
export const currentMonthRange = (today = new Date()) => ({
    startDate: toInputDate(new Date(today.getFullYear(), today.getMonth(), 1)),
    endDate: toInputDate(new Date(today.getFullYear(), today.getMonth() + 1, 0)),
});

/** Verifica se a data está entre o início do primeiro dia e o fim do último dia do período. */
export const isWithinPeriod = (date, { startDate, endDate }) => {
    const moment = new Date(date);
    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T23:59:59.999`);
    return moment >= start && moment <= end;
};
