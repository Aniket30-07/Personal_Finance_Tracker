import { useState } from 'react';
import { useBudget } from '../hooks/useBudget';
import { formatCurrency } from '../utils/currencyFormatter';

export default function Budget() {
  const { budget, updateBudget, totalExpenses, remainingBudget, percentageUsed } = useBudget();
  const [newBudget, setNewBudget] = useState(budget.monthlyBudget);

  const handleUpdate = (e) => {
    e.preventDefault();
    if (newBudget >= 0) {
      updateBudget(Number(newBudget));
    }
  };

  return (
    <div>
      <h1 className="page-title">Budget Tracking</h1>
      
      <div className="card" style={{ maxWidth: '600px', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Set Monthly Budget</h3>
        <form onSubmit={handleUpdate} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
          <div className="input-group" style={{ flex: 1, marginBottom: 0 }}>
            <label>Amount</label>
            <input 
              type="number" 
              className="input-control" 
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
              min="0"
            />
          </div>
          <button type="submit" className="btn">Update</button>
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Total Budget</h3>
          <h2 style={{ color: 'var(--info)', fontSize: '2rem' }}>
            {formatCurrency(budget.monthlyBudget)}
          </h2>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Total Expenses</h3>
          <h2 style={{ color: 'var(--danger)', fontSize: '2rem' }}>
            {formatCurrency(totalExpenses)}
          </h2>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Remaining</h3>
          <h2 style={{ color: remainingBudget >= 0 ? 'var(--success)' : 'var(--danger)', fontSize: '2rem' }}>
            {formatCurrency(remainingBudget)}
          </h2>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Budget Usage</h3>
        <div style={{ width: '100%', height: '20px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', overflow: 'hidden' }}>
          <div style={{ 
            height: '100%', 
            width: `${Math.min(percentageUsed, 100)}%`, 
            background: percentageUsed > 100 ? 'var(--danger)' : percentageUsed > 80 ? 'var(--warning)' : 'var(--success)',
            transition: 'width 0.5s ease'
          }}></div>
        </div>
        <p style={{ marginTop: '0.5rem', textAlign: 'right', color: 'var(--text-secondary)' }}>
          {percentageUsed.toFixed(1)}% Used
        </p>
      </div>
    </div>
  );
}
