import type {Expense} from "../models/Expense.ts";

export function ExpenseDetails(expense: Expense) {
    return (
        <div>
            <h1>Expense Details</h1>
            <p><strong>Description:</strong> {expense.description}</p>
            <p><strong>Amount:</strong> ${expense.amount}</p>
            <p><strong>Vendor:</strong> {expense.Vendor}</p>
            <p><strong>Category:</strong> {expense.Category}</p>
            <p><strong>Claimant:</strong> {expense.Claimant}</p>
            <p><strong>Type:</strong> {expense.ExpenseType}</p>
            <p><strong>Date Incurred:</strong> {expense.dateIncurred.toLocaleDateString()}</p>
        </div>
    );
};

export default ExpenseDetails;