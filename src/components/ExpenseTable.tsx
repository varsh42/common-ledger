import type { Expense } from '../models/Expense';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Tag, 
  User, 
  Building2, 
  FileText,
  CreditCard,
  Receipt,
  FileSpreadsheet,
  PieChart,
  Wallet
} from 'lucide-react';
import './ExpenseTable.css';
import { ExpenseType } from '../types/ExpenseType';

interface ExpenseTableProps {
  expenses: Expense[];
}

export function ExpenseTable({ expenses }: ExpenseTableProps) {
  const navigate = useNavigate();

  const getTypeBadgeClass = (type: string) => {
    switch (type) {
      case ExpenseType.REIMBURSEMENT:
        return 'status-badge type-reimbursement';
      case ExpenseType.DIRECT_PAYMENT:
        return 'status-badge type-direct-payment';
      case ExpenseType.INVOICE:
        return 'status-badge type-invoice';
      default:
        return 'status-badge';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case ExpenseType.REIMBURSEMENT:
        return <Receipt size={14} />;
      case ExpenseType.DIRECT_PAYMENT:
        return <CreditCard size={14} />;
      case ExpenseType.INVOICE:
        return <FileSpreadsheet size={14} />;
      default:
        return null;
    }
  };

  return (
    <div className="expense-table-container">
      <table className="expense-table">
        <thead>
          <tr>
            <th><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={16} /> Date</div></th>
            <th><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FileText size={16} /> Description</div></th>
            <th><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Building2 size={16} /> Vendor</div></th>
            <th><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><PieChart size={16} /> Budget Item</div></th>
            <th><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Wallet size={16} /> Funding</div></th>
            <th><div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Tag size={16} /> Category</div></th>
            <th>Type</th>
            <th style={{ textAlign: 'right' }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} onClick={() => navigate(`/expenses/${expense.id}`)}>
              <td>{new Date(expense.dateIncurred).toLocaleDateString()}</td>
              <td style={{ fontWeight: 500 }}>{expense.description}</td>
              <td>{expense.Vendor}</td>
              <td>{expense.budgetItem}</td>
              <td>{expense.fundingSource}</td>
              <td>{expense.Category}</td>
              <td>
                <span className={getTypeBadgeClass(expense.ExpenseType)}>
                  {getTypeIcon(expense.ExpenseType)}
                  {expense.ExpenseType}
                </span>
              </td>
              <td className="amount-cell">
                ${expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseTable;
