const toDateInputValue = (date) => date.toISOString().substring(0, 10);

export const currentMonthPeriod = (now = new Date()) => ({
    startDate: toDateInputValue(new Date(now.getFullYear(), now.getMonth(), 1)),
    endDate: toDateInputValue(new Date(now.getFullYear(), now.getMonth() + 1, 0)),
});

export const isWithinPeriod = (date, { startDate, endDate }) => {
    const start = new Date(new Date(startDate).setHours(0, 0, 0, 0));
    const end = new Date(new Date(endDate).setHours(23, 59, 59, 999));
    const value = new Date(date);
    return value >= start && value <= end;
};
