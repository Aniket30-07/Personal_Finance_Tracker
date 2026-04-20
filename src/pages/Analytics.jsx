import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatCurrency } from '../utils/currencyFormatter';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line
} from 'recharts';

export default function Analytics() {
  const { transactions } = useFinance();

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#ff7300'];

  const categoryData = useMemo(() => {
    const expenses = transactions.filter(tx => tx.type === 'expense');
    const grouped = expenses.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + Number(tx.amount);
      return acc;
    }, {});
    return Object.keys(grouped).map(key => ({ name: key, value: grouped[key] })).sort((a,b) => b.value - a.value);
  }, [transactions]);

  const monthlyTrendData = useMemo(() => {
    const grouped = transactions.reduce((acc, tx) => {
      const date = new Date(tx.date);
      const monthYear = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
      if (!acc[monthYear]) acc[monthYear] = { month: monthYear, income: 0, expense: 0 };
      acc[monthYear][tx.type] += Number(tx.amount);
      return acc;
    }, {});
    
    return Object.values(grouped);
  }, [transactions]);

  return (
    <div>
      <h1 className="page-title">Analytics</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
        
        {/* Income vs Expense Bar Chart */}
        <div className="card" style={{ height: '400px' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Income vs Expenses (Monthly)</h3>
          {monthlyTrendData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <RechartsTooltip formatter={(val) => formatCurrency(val)} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: 'none', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="income" fill="var(--success)" name="Income" />
                <Bar dataKey="expense" fill="var(--danger)" name="Expense" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>No data available.</div>
          )}
        </div>

        {/* Expense Category Pie Chart */}
        <div className="card" style={{ height: '400px' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Spending by Category</h3>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" outerRadius={120} dataKey="value">
                  {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <RechartsTooltip formatter={(val) => formatCurrency(val)} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: 'none', borderRadius: '8px' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
             <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>No expense data available.</div>
          )}
        </div>

        {/* Expense Trend Line Chart */}
        <div className="card" style={{ height: '400px', gridColumn: '1 / -1' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Monthly Spending Trend</h3>
          {monthlyTrendData.length > 0 ? (
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={monthlyTrendData}>
                 <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                 <XAxis dataKey="month" stroke="var(--text-secondary)" />
                 <YAxis stroke="var(--text-secondary)" />
                 <RechartsTooltip formatter={(val) => formatCurrency(val)} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: 'none', borderRadius: '8px' }} />
                 <Legend />
                 <Line type="monotone" dataKey="expense" stroke="var(--accent-color)" strokeWidth={3} name="Total Expenses" activeDot={{ r: 8 }} />
               </LineChart>
             </ResponsiveContainer>
          ) : (
             <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>No data available.</div>
          )}
        </div>

      </div>
    </div>
  );
}
