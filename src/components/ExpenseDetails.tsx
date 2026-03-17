import type { Expense } from "../models/Expense.ts";
import {
  Calendar,
  Tag,
  User,
  Building2,
  FileText,
  DollarSign,
  Briefcase
} from 'lucide-react';
import './ExpenseDetails.css';

export function ExpenseDetails(expense: Expense) {
    return (
        <div className="expense-details">
            <h2>Expense Details</h2>
            <div className="details-grid">
                <div className="detail-item">
                    <span className="detail-label">Description</span>
                    <span className="detail-value"><FileText size={16} /> {expense.description}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Amount</span>
                    <span className="detail-value amount"><DollarSign size={20} /> {expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Vendor</span>
                    <span className="detail-value"><Building2 size={16} /> {expense.Vendor}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Category</span>
                    <span className="detail-value"><Tag size={16} /> {expense.Category}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Claimant</span>
                    <span className="detail-value"><User size={16} /> {expense.Claimant}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Type</span>
                    <span className="detail-value"><Briefcase size={16} /> {expense.ExpenseType}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Date Incurred</span>
                    <span className="detail-value"><Calendar size={16} /> {new Date(expense.dateIncurred).toLocaleDateString()}</span>
                </div>
                {expense.datePaid && (
                  <div className="detail-item">
                      <span className="detail-label">Date Paid</span>
                      <span className="detail-value"><Calendar size={16} /> {new Date(expense.datePaid).toLocaleDateString()}</span>
                  </div>
                )}
            </div>
        </div>
    );
}

export default ExpenseDetails;
