import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#00C49F', '#FFBB28', '#FF8042'];

const CategoryPieChart = ({ title, data, dataKey, fill }) => (
    <>
        <h2>{title}</h2>
        <ResponsiveContainer width="100%" height={300}>
            <PieChart>
                <Pie
                    data={data}
                    dataKey={dataKey}
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill={fill}
                    label
                >
                    {data.map((entry, index) => (
                        <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
    </>
);

export default CategoryPieChart;
