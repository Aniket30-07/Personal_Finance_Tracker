import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useFinance } from '../context/FinanceContext';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';

const schema = yup.object().shape({
  title: yup.string().required('Title is required'),
  amount: yup.number().positive('Amount must be positive').required('Amount is required'),
  category: yup.string().required('Category is required'),
  date: yup.date().required('Date is required'),
  type: yup.string().oneOf(['income', 'expense']).required('Type is required'),
  notes: yup.string(),
  recurring: yup.boolean()
});

export default function AddTransaction() {
  const { addTransaction } = useFinance();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      recurring: false
    }
  });

  const categories = [
    'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Income', 'Other'
  ];

  const onSubmit = (data) => {
    const newTx = {
      ...data,
      id: uuidv4(),
      date: new Date(data.date).toISOString()
    };
    addTransaction(newTx);
    toast.success('Transaction added successfully!');
    navigate('/transactions');
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="page-title">Add Transaction</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        
        <div className="input-group">
          <label>Type</label>
          <select className="input-control" {...register('type')}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <span className="error-text">{errors.type?.message}</span>
        </div>

        <div className="input-group">
          <label>Title</label>
          <input type="text" className="input-control" placeholder="Grocery, Salary, etc." {...register('title')} />
          <span className="error-text">{errors.title?.message}</span>
        </div>

        <div className="input-group">
          <label>Amount</label>
          <input type="number" step="0.01" className="input-control" placeholder="0.00" {...register('amount')} />
          <span className="error-text">{errors.amount?.message}</span>
        </div>

        <div className="input-group">
          <label>Category</label>
          <select className="input-control" {...register('category')}>
            <option value="">Select Category</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <span className="error-text">{errors.category?.message}</span>
        </div>

        <div className="input-group">
          <label>Date</label>
          <input type="date" className="input-control" {...register('date')} />
          <span className="error-text">{errors.date?.message}</span>
        </div>

        <div className="input-group">
          <label>Notes</label>
          <textarea className="input-control" rows="3" {...register('notes')}></textarea>
        </div>

        <div className="input-group" style={{ flexDirection: 'row', alignItems: 'center' }}>
          <input type="checkbox" id="recurring" {...register('recurring')} />
          <label htmlFor="recurring" style={{ marginBottom: 0 }}>Recurring Transaction</label>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <button type="submit" className="btn" style={{ width: '100%' }}>Save Transaction</button>
        </div>
      </form>
    </div>
  );
}
