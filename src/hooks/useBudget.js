import { useFinance } from '../context/FinanceContext';

export const useBudget = () => {
  const { transactions, budget, updateBudget } = useFinance();

  const currentMonthTransactions = transactions.filter(tx => {
    const txDate = new Date(tx.date);
    const now = new Date();
    return txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear();
  });

  const totalExpenses = currentMonthTransactions
    .filter(tx => tx.type === 'expense')
    .reduce((sum, tx) => sum + Number(tx.amount), 0);
  
  const totalIncome = currentMonthTransactions
    .filter(tx => tx.type === 'income')
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const remainingBudget = budget.monthlyBudget - totalExpenses;
  const percentageUsed = budget.monthlyBudget > 0 ? (totalExpenses / budget.monthlyBudget) * 100 : 0;

  return { 
    budget, 
    updateBudget, 
    totalExpenses, 
    totalIncome,
    remainingBudget, 
    percentageUsed 
  };
};
