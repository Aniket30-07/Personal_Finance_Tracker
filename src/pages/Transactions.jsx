import { useState, useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { useDebounce } from '../hooks/useDebounce';
import { formatCurrency } from '../utils/currencyFormatter';
import { MdDelete } from 'react-icons/md';

export default function Transactions() {
  const { transactions, deleteTransaction } = useTransactions();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  const debouncedSearch = useDebounce(searchTerm, 300);

  const categories = useMemo(() => {
    const cats = new Set(transactions.map(t => t.category));
    return Array.from(cats);
  }, [transactions]);

  const filteredAndSortedTransactions = useMemo(() => {
    let result = [...transactions];

    if (debouncedSearch) {
      result = result.filter(tx => 
        tx.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
        (tx.notes && tx.notes.toLowerCase().includes(debouncedSearch.toLowerCase()))
      );
    }

    if (filterType !== 'all') {
      result = result.filter(tx => tx.type === filterType);
    }

    if (filterCategory !== 'all') {
      result = result.filter(tx => tx.category === filterCategory);
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc': return new Date(b.date) - new Date(a.date);
        case 'date-asc': return new Date(a.date) - new Date(b.date);
        case 'amount-desc': return b.amount - a.amount;
        case 'amount-asc': return a.amount - b.amount;
        default: return 0;
      }
    });

    return result;
  }, [transactions, debouncedSearch, filterType, filterCategory, sortBy]);

  return (
    <div>
      <h1 className="page-title">Transactions</h1>
      
      <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <input 
          type="text" 
          className="input-control" 
          placeholder="Search by title or notes..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: '1', minWidth: '200px' }}
        />
        
        <select className="input-control" value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select className="input-control" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select className="input-control" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>

      <div className="card" style={{ padding: '0' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '1rem' }}>Title</th>
                <th style={{ padding: '1rem' }}>Category</th>
                <th style={{ padding: '1rem' }}>Date</th>
                <th style={{ padding: '1rem' }}>Amount</th>
                <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedTransactions.length > 0 ? filteredAndSortedTransactions.map(tx => (
                <tr key={tx.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ fontWeight: 600 }}>{tx.title}</div>
                    {tx.recurring && <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)' }}>Recurring</span>}
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{tx.category}</td>
                  <td style={{ padding: '1rem' }}>{new Date(tx.date).toLocaleDateString()}</td>
                  <td style={{ padding: '1rem', color: tx.type === 'income' ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <button onClick={() => deleteTransaction(tx.id)} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '1rem' }}>
                      <MdDelete />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
