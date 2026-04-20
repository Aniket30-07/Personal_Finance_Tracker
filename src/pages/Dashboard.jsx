import { useFinance } from '../context/FinanceContext';
import { useBudget } from '../hooks/useBudget';
import { formatCurrency } from '../utils/currencyFormatter';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function Dashboard() {
  const { transactions } = useFinance();
  const { totalExpenses, totalIncome } = useBudget();

  const netBalance = totalIncome - totalExpenses;

  // Calculate top spending category
  const expenseByCategory = {};
  transactions.filter(tx => tx.type === 'expense').forEach(tx => {
    expenseByCategory[tx.category] = (expenseByCategory[tx.category] || 0) + Number(tx.amount);
  });
  
  const topCategory = Object.keys(expenseByCategory).reduce((a, b) => expenseByCategory[a] > expenseByCategory[b] ? a : b, 'No Data');
  
  // Data for Chart
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658'];
  const pieData = Object.keys(expenseByCategory).map((key) => ({
    name: key,
    value: expenseByCategory[key]
  }));

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Net Balance</h3>
          <h2 style={{ color: netBalance >= 0 ? 'var(--success)' : 'var(--danger)', fontSize: '2rem' }}>
            {formatCurrency(netBalance)}
          </h2>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Total Income</h3>
          <h2 style={{ color: 'var(--info)', fontSize: '2rem' }}>
            {formatCurrency(totalIncome)}
          </h2>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Total Expenses</h3>
          <h2 style={{ color: 'var(--warning)', fontSize: '2rem' }}>
            {formatCurrency(totalExpenses)}
          </h2>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Top Category</h3>
          <h2 style={{ color: 'var(--text-primary)', fontSize: '1.5rem', marginTop: '0.5rem' }}>
            {topCategory}
          </h2>
        </div>
      </div>

      <div className="card" style={{ height: '400px' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Expenses by Category</h3>
        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
            No expenses recorded yet.
          </div>
        )}
      </div>
    </div>
  );
}
